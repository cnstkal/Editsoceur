/* 텔레그램 통화(사용자 요청): 전화 화면(call/sushin)처럼 탭은 기본·영상, 영상은 장면 타임라인. 그림은 lib/telegram/m/m1.js 의 통화 화면 */
(function () {
'use strict';
var $ = function (i) { return document.getElementById(i); }, W = 393, D, str = TGI.str, img = TGI.img, c01 = IG.c01;
var WH = '#fff', lu = IG.lu, tm = IG.tm, cir = K.cir, G = K.G;
var NAMES = { ring: '걸려 온 전화', out: '거는 중', key: '키 교환 중', talk: '통화 중', end: '통화 종료' };
var DEF = { v: '', st: 'ring', name: '민지', tm: '00:12', av: '', me: '', tl: [['ring', 2.5], ['key', 1.2], ['talk', 5], ['end', 1.5]] };
var secs = function (s) { var p = str(s).split(':').map(Number); return p.reduce(function (a, b) { return a * 60 + (b || 0); }, 0); };
var mm = function (s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
var dur = function (r) { return Math.max(.5, Math.min(120, +r[1] || 0)); };
var total = function () { return D.tl.reduce(function (a, r) { return a + dur(r); }, 0); };
/* 장면 하나. o: {t 전체 시간, u 장면 안 시간, d 장면 길이, talk 앞선 통화 시간, prev, next, vid 영상이면 true} */
function screen(st, o) {
  var vid = D.v === 'v', t = o.t, u = o.u, q0 = K.c(), green = st === 'talk' ? (o.vid && o.prev !== 'talk' ? c01(u / .8) : 1) : st === 'end' ? 1 : 0;
  var g = q0.createLinearGradient(0, 0, W, 852);
  g.addColorStop(0, green > .5 ? '#2f9e8f' : '#5b63c9'); g.addColorStop(.5, green > .5 ? '#3fae70' : '#8a4fb5'); g.addColorStop(1, '#2f7fc4');
  q0.fillStyle = g; q0.fillRect(-2, -2, 397, 856);
  var peer = img(D.av), my = img(D.me);
  if (peer) MM.IM.tgpeer = peer; if (my) MM.IM.tgmine = my;
  var pk = peer ? 'tgpeer' : 'tg1', vw = vid && st === 'talk';
  if (vw) { MM.pic(pk, 1, 0, 0, W, 852, 0); IG.lp(function () { K.clip(265, 500, 112, 160, 18, function () { MM.pic(my ? 'tgmine' : 'tgme', 1, 265, 500, 112, 160, 0); }); }); }
  lu(function () {
    K.rr(132, 60, 129, 26, 13, 'rgba(255,255,255,.16)'); TGMO.ico('lock', 148, 73, 13, WH, 1); IG.tl('종단간 암호화', 159, 78, 12, 600, WH); TGMO.ico('caret-left', 30, 73, 22, WH);
    if (st === 'talk') ['🌵', '🔑', '🐝', '⚓'].forEach(function (s, i) { TGMO.emo(s, 300 + i * 22, 73, 17); });
  });
  if (!vw) {
    if (st !== 'end') lu(function () { for (var i = 0; i < 3; i++) { var q = (t * .6 + i / 3) % 1, c = K.c(); c.strokeStyle = 'rgba(255,255,255,' + .3 * (1 - q) + ')'; c.lineWidth = 2; c.beginPath(); c.arc(196.5, 250, 70 + q * 55, 0, 7); c.stroke(); } });
    TGMO.av(pk, 196.5, 250, 66);
  }
  var time = mm(secs(D.tm) + o.talk + (st === 'talk' && o.vid ? u : 0));
  var line = { ring: vid ? '영상통화 수신 중...' : '텔레그램 음성통화...', out: '연결 중...', key: '키 교환 중...', talk: time, end: '통화 종료 ' + time }[st];
  lu(function () { tm(D.name, 196.5, vw ? 128 : 368, 28, 700, WH); tm(line, 196.5, vw ? 152 : 397, 15, 400, 'rgba(255,255,255,.85)'); });
  // 다음 장면으로 넘어가기 직전에 단추를 누름
  var near = o.vid && u > o.d - .35, ps = function (on) { return on && near ? K.press(u, o.d - .3) : 0; };
  var b = function (x, n, l, col, p, on) { G({ s: 1 - .12 * (p || 0), x: x, y: 750 }, function () { lu(function () { cir(x, 750, 32, col || 'rgba(255,255,255,.2)'); TGMO.ico(n, x, 750, 28, on ? '#222' : WH, 1); tm(l, x, 802, 12, 400, WH); }); }); };
  var pick = o.next === 'key' || o.next === 'talk';
  if (st === 'ring') {
    b(92, 'phone-disconnect', '거절', '#ff3b30', ps(o.next === 'end')); b(196.5, 'chat-circle', '메시지');
    G({ s: 1 - .12 * ps(pick), x: 301, y: 750 }, function () { lu(function () { var c = K.c(); c.save(); c.translate(301, 750); c.rotate(Math.sin(t * 14) * .2 * (t % 1 < .5 ? 1 : 0)); c.translate(-301, -750); cir(301, 750, 32, '#34c759'); TGMO.ico('phone', 301, 750, 28, WH, 1); c.restore(); tm('받기', 301, 802, 12, 400, WH); }); });
  } else {
    b(58, 'speaker-high', '스피커'); b(150, 'video-camera', '카메라', vid ? WH : null, 0, vid); b(243, 'microphone', '음소거'); b(335, 'phone-disconnect', '종료', '#ff3b30', ps(o.next === 'end'));
  }
  // 터치 표시(기본 꺼짐)
  if (window.TOUCH && o.vid && (o.next === 'end' || st === 'ring' && pick)) TOUCH.hit(K.c(), u, o.d - .25, o.next === 'end' ? st === 'ring' ? 92 : 335 : 301, 750);
}
function paint(cv, px, at) {
  var x = cv.getContext('2d'), w = Math.round(W * px) & ~1, h = Math.round(852 * px) & ~1;
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  x.setTransform(w / W, 0, 0, h / 852, 0, 0);
  K.on(x, function () {
    if (at == null) return screen(D.st, { t: .2, u: 0, d: 1, talk: 0 });
    var a = 0, talk = 0, i = 0;
    for (; i < D.tl.length - 1 && at >= a + dur(D.tl[i]); i++) { if (D.tl[i][0] === 'talk') talk += dur(D.tl[i]); a += dur(D.tl[i]); }
    screen(D.tl[i][0], { t: at, u: at - a, d: dur(D.tl[i]), talk: talk, vid: true, prev: i ? D.tl[i - 1][0] : null, next: D.tl[i + 1] ? D.tl[i + 1][0] : null });
  });
}
var cv = $('cv'), store = TGI.store('editsoceur-tg-call-v1', DEF, function (d) { return Array.isArray(d.tl) && d.tl.length; });
function render() { paint(cv, 2.4); }
var later = TGI.later(render);
function fonts() { return TGI.fonts(D.name + '🌵🔑🐝⚓'); }
function changed() {
  var has = function (k) { return D.st === k || D.tl.some(function (r) { return r[0] === k; }); };
  $('timeBox').hidden = !(has('talk') || has('end')); $('meBox').hidden = D.v !== 'v';
  $('tlSum').textContent = '전체 ' + Math.round(total() * 10) / 10 + '초';
  store.save(D); render(); fonts().then(later);
}
function timeline() {
  var box = $('tl'); box.innerHTML = '';
  D.tl.forEach(function (r, i) {
    var row = document.createElement('div'); row.className = 'tl-row';
    row.innerHTML = '<b>' + (i + 1) + '</b><select aria-label="장면" data-nokeep></select><input type="number" aria-label="초" min="0.5" max="120" step="0.5" inputmode="decimal" data-nokeep><span>초</span><button type="button" aria-label="장면 삭제">✕</button>';
    var q = row.querySelector('select'), n = row.querySelector('input'), x = row.querySelector('button');
    Object.keys(NAMES).forEach(function (k) { q.add(new Option(NAMES[k], k)); }); q.value = r[0]; n.value = r[1]; x.disabled = D.tl.length < 2;
    q.onchange = function () { r[0] = q.value; changed(); }; n.oninput = function () { r[1] = +n.value; changed(); };
    x.onclick = function () { D.tl.splice(i, 1); timeline(); changed(); };
    box.appendChild(row);
  });
}
$('addStep').onclick = function () { if (D.tl.length >= 12) return; var last = D.tl[D.tl.length - 1][0]; D.tl.push(last === 'ring' || last === 'out' ? ['key', 1.2] : last === 'key' ? ['talk', 5] : last === 'talk' ? ['end', 1.5] : ['ring', 2.5]); timeline(); changed(); };
var IDS = { iKind: 'v', iSt: 'st', iName: 'name', iTm: 'tm' };
Object.keys(IDS).forEach(function (id) { $(id).oninput = $(id).onchange = function () { D[IDS[id]] = this.value; changed(); }; });
[['iAv', 'av', 600], ['iMe', 'me', 600]].forEach(function (p) { $(p[0]).onchange = function () { var f = this.files[0]; if (!f) { D[p[1]] = ''; changed(); return; } TGI.readImg(f, p[2], false, function (u) { D[p[1]] = u; changed(); }); }; });
function load() {
  D = store.load(); Object.keys(IDS).forEach(function (id) { $(id).value = D[IDS[id]]; }); timeline(); changed();
  setTimeout(function () { TGI.thumb($('iAv'), D.av); TGI.thumb($('iMe'), D.me); }, 80);
}
$('reset').onclick = function () { if (!confirm('바꾼 내용을 모두 처음으로 되돌릴까요?')) return; store.clear(); $('iAv').value = $('iMe').value = ''; load(); };
$('savePng').onclick = function () { TGI.png(this, fonts, function (c) { paint(c, 3); }, 'telegram-call.png'); };
/* 이어붙인 영상(pagefilm.js)에서 부름 */
window.PF = async function () {
  await fonts(); await new Promise(function (r) { setTimeout(r, 600); });
  var N = total(), c = document.createElement('canvas');
  return { sec: N, frame: function (t) { paint(c, 886 / W, Math.min(N - .001, t)); return c; } };
};
$('anim').onclick = function () { var N = total(); TGI.video(this, { fonts: fonts, sec: N, pics: [D.av, D.me], name: 'telegram-call.mp4', paint: function (c, u) { paint(c, 1080 / W, Math.min(N - .001, u)); } }); };
load();
[300, 1000, 2500].forEach(function (t) { setTimeout(render, t); });
})();
