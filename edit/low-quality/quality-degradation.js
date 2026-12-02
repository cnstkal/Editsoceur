(() => {
'use strict';
const $ = s => document.querySelector(s);
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const clamp = v => v < 0 ? 0 : v > 255 ? 255 : v;
const rngOf = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* ---------- 컨트롤 정의 ---------- */
const GROUPS = [
  { title: '해상도 저하', c: [['pixel','픽셀화'],['down','다운스케일'],['blur','블러'],['jpeg','JPEG 압축']] },
  { title: '노란 빛바램', c: [['yellow','노랑 톤'],['fade','색 바램']] },
  { title: '사이버 붕괴', c: [['cyber','녹황 캐스트'],['noise','디지털 노이즈'],['glitch','글리치'],['rgb','RGB 분리']] },
  { title: 'VHS 손상', c: [['scan','스캔라인'],['chroma','색수차'],['static','스태틱'],['interf','신호 간섭']] },
  { title: '더러운 이미지', c: [['grain','그레인'],['scratch','스크래치'],['dust','먼지'],['expo','불균일 노출'],['wash','탁한 그림자']] },
  { title: '보정', adj: true, c: [['bri','밝기'],['con','대비'],['sat','채도'],['sharp','선명도']] },
  { title: '전체', master: true, c: [['master','효과 강도']] }
];
const DEF = {}; GROUPS.forEach(g => g.c.forEach(([k]) => DEF[k] = k === 'master' ? 100 : 0));

const PRESETS = {
  '노란 빛바램': { yellow: 70, fade: 55, grain: 30, wash: 40, expo: 30, con: -10, sat: -15 },
  '사이버 붕괴': { cyber: 75, noise: 40, glitch: 45, rgb: 50, con: 20, sat: -10, pixel: 10 },
  'VHS 테이프':  { scan: 60, chroma: 60, static: 40, interf: 45, blur: 20, sat: 15, rgb: 20 },
  '더러운 스캔': { grain: 65, scratch: 60, dust: 60, expo: 55, wash: 60, yellow: 25, con: -5 },
  '저화질 픽셀': { pixel: 45, down: 50, jpeg: 70, blur: 15, sat: -10 },
  '완전 파손':   { pixel: 25, down: 35, jpeg: 60, yellow: 45, cyber: 55, noise: 50, glitch: 60, rgb: 55, scan: 50, chroma: 40, static: 40, grain: 55, scratch: 50, dust: 50, expo: 40, wash: 40, con: 15 }
};

/* ---------- 상태 ---------- */
let P = { ...DEF }, seed = 1234, original = null, work = null, showOrig = false, raf = 0;
const view = $('#view'), vctx = view.getContext('2d');

/* ---------- UI 생성 ---------- */
const inputs = {};
const gwrap = $('#groups');
GROUPS.forEach(g => {
  const box = document.createElement('div'); box.className = 'pd-group';
  box.innerHTML = `<h3>${g.title}</h3>`;
  g.c.forEach(([k, label]) => {
    const row = document.createElement('div'); row.className = 'pd-row';
    const lo = g.adj ? -100 : 0;
    row.innerHTML = `<label for="r_${k}">${label}</label><input id="r_${k}" type="range" min="${lo}" max="100" value="${DEF[k]}"><output>${DEF[k]}</output>`;
    const inp = row.querySelector('input'), out = row.querySelector('output');
    inp.addEventListener('input', () => { P[k] = +inp.value; out.textContent = inp.value; clearActive(); schedule(); });
    inputs[k] = [inp, out]; box.appendChild(row);
  });
  gwrap.appendChild(box);
});
function syncUI() { for (const k in inputs) { inputs[k][0].value = P[k]; inputs[k][1].textContent = P[k]; } }
function clearActive() { document.querySelectorAll('.pd-chip').forEach(c => c.classList.remove('is-on')); }

const pbox = $('#presets');
Object.keys(PRESETS).forEach(name => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'pd-chip'; b.textContent = name;
  b.addEventListener('click', () => {
    if ($('#stack').checked) { for (const k in PRESETS[name]) P[k] = (k === 'bri' || k === 'con' || k === 'sat' || k === 'sharp') ? PRESETS[name][k] : Math.max(P[k], PRESETS[name][k]); }
    else { P = { ...DEF, ...PRESETS[name] }; }
    syncUI(); clearActive(); b.classList.add('is-on'); schedule();
  });
  pbox.appendChild(b);
});

/* ---------- 이미지 로드 ---------- */
function loadFile(f) {
  if (!f || !f.type.startsWith('image/')) return;
  const url = URL.createObjectURL(f), img = new Image();
  img.onload = () => {
    original = img; // 원본은 수정하지 않음
    const m = Math.max(img.naturalWidth, img.naturalHeight), sc = Math.min(1, 1280 / m);
    work = mk(Math.round(img.naturalWidth * sc), Math.round(img.naturalHeight * sc));
    work.getContext('2d').drawImage(img, 0, 0, work.width, work.height);
    view.hidden = false; $('#empty').hidden = true; $('#btnExport').disabled = false;
    URL.revokeObjectURL(url); schedule();
  };
  img.src = url;
}
const file = $('#file');
$('#btnPick').onclick = $('#btnChange').onclick = () => file.click();
file.onchange = () => { loadFile(file.files[0]); file.value = ''; };
const drop = $('#drop');
['dragenter', 'dragover'].forEach(e => drop.addEventListener(e, ev => { ev.preventDefault(); drop.classList.add('is-drag'); }));
['dragleave', 'drop'].forEach(e => drop.addEventListener(e, ev => { ev.preventDefault(); drop.classList.remove('is-drag'); }));
drop.addEventListener('drop', ev => loadFile(ev.dataTransfer.files[0]));
window.addEventListener('dragover', e => e.preventDefault());
window.addEventListener('drop', e => e.preventDefault());

/* ---------- 비교 / 리셋 / 내보내기 ---------- */
function setOrig(v) { showOrig = v; $('#segOrig').classList.toggle('is-on', v); $('#segEdit').classList.toggle('is-on', !v); $('#badge').hidden = !(v && work); schedule(); }
$('#segEdit').onclick = () => setOrig(false);
$('#segOrig').onclick = () => setOrig(true);
['mousedown', 'touchstart'].forEach(e => $('#segOrig').addEventListener(e, () => { $('#segOrig')._h = setTimeout(() => {}, 0); }));
$('#btnReset').onclick = () => { P = { ...DEF }; syncUI(); clearActive(); setOrig(false); };
$('#btnReroll').onclick = () => { seed = (Math.random() * 1e9) | 0; schedule(); };
$('#btnExport').onclick = () => {
  if (!original) return;
  const m = Math.max(original.naturalWidth, original.naturalHeight), sc = Math.min(1, 4096 / m);
  const src = mk(Math.round(original.naturalWidth * sc), Math.round(original.naturalHeight * sc));
  src.getContext('2d').drawImage(original, 0, 0, src.width, src.height);
  let out = process(src, P, seed);
  const jpg = $('#fmt').value === 'jpg';
  if (jpg) { const f = mk(out.width, out.height), c = f.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, f.width, f.height); c.drawImage(out, 0, 0); out = f; }
  out.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'quality-degradation.' + (jpg ? 'jpg' : 'png'); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }, jpg ? 'image/jpeg' : 'image/png', 0.92);
};

/* ---------- 렌더 ---------- */
function schedule() { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; render(); }); }
function render() {
  if (!work) return;
  const out = showOrig ? work : process(work, P, seed);
  if (view.width !== out.width || view.height !== out.height) { view.width = out.width; view.height = out.height; }
  vctx.drawImage(out, 0, 0);
}

/* ---------- 이미지 처리 (Canvas / ImageData) ---------- */
function pass(a, b, lines, len, es, ls, r) {
  const win = 2 * r + 1;
  for (let l = 0; l < lines; l++) { const base = l * ls;
    for (let c = 0; c < 3; c++) {
      let sum = 0; for (let i = -r; i <= r; i++) sum += a[base + Math.min(len - 1, Math.max(0, i)) * es + c];
      for (let i = 0; i < len; i++) { b[base + i * es + c] = sum / win; sum += a[base + Math.min(len - 1, i + r + 1) * es + c] - a[base + Math.max(0, i - r) * es + c]; }
    } }
}
function boxBlur(d, w, h, r) {
  const t = new Uint8ClampedArray(d.length);
  for (let n = 0; n < 2; n++) { pass(d, t, h, w, 4, w * 4, r); pass(t, d, w, h, w * 4, 4, r); }
}
function sharpen(d, w, h, a) {
  const o = new Uint8ClampedArray(d), c = 1 + 4 * a;
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = (y * w + x) * 4;
    for (let k = 0; k < 3; k++) d[i + k] = c * o[i + k] - a * (o[i - 4 + k] + o[i + 4 + k] + o[i - w * 4 + k] + o[i + w * 4 + k]); }
}

function process(src, p, seed) {
  const w = src.width, h = src.height, s = Math.max(.5, w / 1000), K = p.master / 100;
  const A = n => (p[n] || 0) / 100 * K;
  const R = n => rngOf(seed * 31 + n * 977);
  const out = mk(w, h), ctx = out.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(src, 0, 0);

  // 1) 다운스케일 / 픽셀화
  const b = Math.max(1 + A('down') * 7, 1 + A('pixel') * 24 * s);
  if (b > 1.05) {
    const tw = Math.max(1, Math.round(w / b)), th = Math.max(1, Math.round(h / b)), t = mk(tw, th), tc = t.getContext('2d');
    tc.imageSmoothingEnabled = true; tc.drawImage(out, 0, 0, tw, th);
    ctx.clearRect(0, 0, w, h); ctx.imageSmoothingEnabled = A('pixel') < .12; ctx.drawImage(t, 0, 0, w, h); ctx.imageSmoothingEnabled = true;
  }
  const img = ctx.getImageData(0, 0, w, h), d = img.data;

  // 2) 블러
  const br = Math.round(A('blur') * 6 * s); if (br >= 1) boxBlur(d, w, h, br);

  // 3) JPEG 블록 아티팩트
  const j = A('jpeg');
  if (j > 0.01) {
    const r = R(1), q = 1 + j * 40;
    for (let by = 0; by < h; by += 8) for (let bx = 0; bx < w; bx += 8) {
      const x1 = Math.min(w, bx + 8), y1 = Math.min(h, by + 8), m = [0, 0, 0]; let n = 0;
      for (let y = by; y < y1; y++) for (let x = bx; x < x1; x++) { const i = (y * w + x) * 4; m[0] += d[i]; m[1] += d[i + 1]; m[2] += d[i + 2]; n++; }
      const off = (r() - .5) * j * 14;
      for (let y = by; y < y1; y++) for (let x = bx; x < x1; x++) { const i = (y * w + x) * 4;
        for (let k = 0; k < 3; k++) { const v = d[i + k] + (m[k] / n - d[i + k]) * j * .55 + off; d[i + k] = Math.round(v / q) * q; } }
    }
  }

  // 4) 선명도
  if (p.sharp) sharpen(d, w, h, p.sharp > 0 ? p.sharp / 100 * 1.2 : p.sharp / 100 * .2);

  // 5) 색 보정 + 노랑 / 사이버 / 노출
  const con = 1 + p.con / 100, bri = p.bri * 1.5, sat = 1 + p.sat / 100;
  const ya = A('yellow'), fa = A('fade'), cy = A('cyber'), wa = A('wash'), ex = A('expo');
  const re = R(2), ph1 = re() * 6, ph2 = re() * 6;
  for (let y = 0; y < h; y++) {
    const fy = y / h, dy = fy - .5;
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4; let r = d[i], g = d[i + 1], bl = d[i + 2];
      r = (r - 128) * con + 128 + bri; g = (g - 128) * con + 128 + bri; bl = (bl - 128) * con + 128 + bri;
      const l = .299 * r + .587 * g + .114 * bl;
      r = l + (r - l) * sat; g = l + (g - l) * sat; bl = l + (bl - l) * sat;
      if (fa) { const f = fa * .4; r = r * (1 - f) + 190 * f; g = g * (1 - f) + 180 * f; bl = bl * (1 - f) + 160 * f; }
      if (ya) { r = r * (1 + .1 * ya) + 18 * ya; g = g * (1 + .02 * ya) + 10 * ya; bl = bl * (1 - .5 * ya); }
      if (cy) { r += 8 * cy; g += 28 * cy; bl -= 28 * cy; }
      if (wa) { r = r * (1 - wa * .16) + wa * 42; g = g * (1 - wa * .16) + wa * 42; bl = bl * (1 - wa * .16) + wa * 42; }
      if (ex) { const dx = x / w - .5, gr = Math.sin(x / w * 4 + ph1) * Math.cos(fy * 3 + ph2), m = 1 + ex * (.3 * gr - .6 * (dx * dx + dy * dy)); r *= m; g *= m; bl *= m; }
      d[i] = clamp(r); d[i + 1] = clamp(g); d[i + 2] = clamp(bl);
    }
  }

  // 6) RGB 채널 분리
  const rg = Math.round(A('rgb') * 14 * s);
  if (rg > 0) { const o = new Uint8ClampedArray(d);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4;
      d[i] = o[(y * w + Math.min(w - 1, x + rg)) * 4]; d[i + 2] = o[(y * w + Math.max(0, x - rg)) * 4 + 2]; } }

  // 7) 글리치 슬라이스
  const ga = A('glitch');
  if (ga > .01) { const o = new Uint8ClampedArray(d), r = R(3), n = Math.round(ga * 14) + 1;
    for (let k = 0; k < n; k++) {
      const y0 = (r() * h) | 0, hh = (2 + r() * 30 * s) | 0, sh = ((r() * 2 - 1) * ga * w * .15) | 0, t = k % 3;
      for (let y = y0; y < Math.min(h, y0 + hh); y++) for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4, j2 = (y * w + ((x - sh + w * 2) % w)) * 4;
        d[i] = o[j2]; d[i + 1] = o[j2 + 1]; d[i + 2] = o[j2 + 2]; d[i + t] = d[i + t] * .4 + 100 * ga; } }
  }

  // 8) VHS: 색수차 / 간섭 / 스캔라인
  const ch = A('chroma'), ia = A('interf'), sc = A('scan');
  if (ch > .01 || ia > .01) { const o = new Uint8ClampedArray(d), r = R(4), ph = r() * 6, bands = [];
    for (let k = 0, n = Math.round(ia * 4); k < n; k++) bands.push([(r() * h) | 0, (6 + r() * 34 * s) | 0, (r() - .5) * ia * 40 * s]);
    for (let y = 0; y < h; y++) {
      let sh = Math.round(Math.sin(y * .04 + ph) * ch * 8 * s), band = 0, add = 0;
      for (const [y0, bh, bs] of bands) if (y >= y0 && y < y0 + bh) { band = Math.round(bs); add = ia * 35; }
      for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, xb = (x - band + w * 2) % w, ib = (y * w + xb) * 4;
        d[i] = clamp(o[(y * w + Math.min(w - 1, Math.max(0, xb + sh))) * 4] + add);
        d[i + 1] = clamp(o[ib + 1] + add);
        d[i + 2] = clamp(o[(y * w + Math.min(w - 1, Math.max(0, xb - sh))) * 4 + 2] + add); }
    } }
  if (sc > .01) { const per = Math.max(2, Math.round(3 * s)), m = 1 - sc * .5;
    for (let y = 0; y < h; y++) if (Math.floor(y / (per / 2)) % 2 === 0) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; d[i] *= m; d[i + 1] *= m; d[i + 2] *= m; } }

  // 9) 그레인 / 디지털 노이즈 / 스태틱
  const gn = A('grain') * 90, nz = A('noise'), st = A('static'), rn = R(5);
  if (gn || nz || st) {
    const rowI = new Float32Array(h); for (let y = 0; y < h; y++) rowI[y] = rn() < .08 ? rn() : 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4;
      let v = gn ? (rn() - .5) * gn : 0;
      if (st) v += (rn() - .5) * st * 60 + rowI[y] * st * 90;
      d[i] += v; d[i + 1] += v; d[i + 2] += v;
      if (nz && rn() < nz * .04) { const c = (rn() * 3) | 0; d[i + c] = rn() < .5 ? 0 : 255; } }
    if (st) for (let k = 0, n = Math.round(st * 30); k < n; k++) { const y = (rn() * h) | 0, x0 = (rn() * w) | 0, len = (20 + rn() * 100 * s) | 0;
      for (let x = x0; x < Math.min(w, x0 + len); x++) { const i = (y * w + x) * 4; d[i] = d[i + 1] = d[i + 2] = 230; } }
  }
  ctx.putImageData(img, 0, 0);

  // 10) 스크래치 / 먼지
  const sa = A('scratch'), da = A('dust'), rs = R(6);
  if (sa > .01) for (let k = 0, n = Math.round(sa * 25); k < n; k++) {
    let x = rs() * w, y = rs() * h * .5; const len = h * (.2 + rs() * .6);
    ctx.strokeStyle = `rgba(${rs() < .7 ? '255,250,230' : '20,20,20'},${.15 + rs() * .35})`; ctx.lineWidth = s * (.5 + rs()); ctx.beginPath(); ctx.moveTo(x, y);
    for (let yy = y; yy < y + len; yy += 20 * s) { x += (rs() - .5) * 2 * s; ctx.lineTo(x, yy); } ctx.stroke(); }
  if (da > .01) for (let k = 0, n = Math.round(da * 400 * (w * h / 1e6)); k < n; k++) {
    ctx.fillStyle = rs() < .6 ? `rgba(240,235,215,${.3 + rs() * .5})` : `rgba(15,12,8,${.3 + rs() * .5})`;
    ctx.beginPath(); ctx.arc(rs() * w, rs() * h, (.6 + rs() * 1.8) * s, 0, 6.283); ctx.fill(); }
  return out;
}
})();
