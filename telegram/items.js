/* 텔레그램 대화방·PC 가 같이 쓰는 것: 채팅 카드 편집(카카오톡 채팅방과 같은 기능), 영상 시간표, 사진·영상 저장. */
(function () {
'use strict';
var T = window.TGI = {};
var $ = function (i) { return document.getElementById(i); };
var str = T.str = function (v) { return String(v == null ? '' : v); };
var esc = T.esc = function (t) { return str(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
T.M = function (me, t, tm, x) { return Object.assign({ k: 'm', me: me, t: t, tm: tm }, x || {}); };
var IMG = {}, onload = function () {}, timer;
T.later = function (fn) { onload = function () { clearTimeout(timer); timer = setTimeout(fn, 60); }; return onload; };
var img = T.img = function (src) {
  if (!src) return null;
  var i = IMG[src];
  if (!i) { i = IMG[src] = new Image(); i.onload = function () { onload(); }; i.src = src; }
  return i.complete && i.naturalWidth ? i : null;
};
T.dur = function (d) { var p = str(d || '03:27').split(':').map(Number); return (p[0] ? p[0] + '분 ' : '') + (p[1] || 0) + '초'; };
T.call = function (m) {
  var kind = m.v === 'f' ? '영상 통화' : '음성 통화';
  return {
    bad: m.st === 'no' || m.st === 'miss',
    title: m.st === 'miss' ? '부재중 ' + kind : m.st === 'no' ? '취소된 ' + kind : (m.me ? '발신 ' : '수신 ') + kind,
    sub: (m.me ? '↗ ' : '↙ ') + m.time + (m.st === 'end' ? ', ' + T.dur(m.d) : ''),
    icon: m.v === 'f' ? 'video-camera' : 'phone'
  };
};
/* 영상 시간표: 위에서부터 하나씩. 키보드를 켜면 내 글은 입력칸에 치고 보낸 뒤 올라감 (카카오톡 채팅방과 같음) */
T.rate = function (s, sp) { return Math.min(15, Math.max(9, KY.strokes(s).length / 3.2)) * ({ slow: .55, fast: 1.8 }[sp] || 1); };
T.plan = function (items, o) {
  var t = .6, last = 0, L = items.map(function (m) {
    var e = {};
    if (m.k === 'd') { e.at = t; t += .5; }
    else if (m.k === 't') { e.at = t; e.end = t + Math.max(.5, +m.sec || 1.5); t = e.end; }
    else if (m.k === 'c') { e.at = t; t += 1.1; }
    else if (m.k === 'p') { e.at = t; t += 2; }
    else if (m.me && o.type && !m.img && str(m.t).trim()) { e.ty = t; e.rt = T.rate(m.t, o.sp); e.send = KY.ty(0, t, KY.strokes(m.t), e.rt).end + .35; e.at = e.send + .03; t = e.at + .8; }
    else { e.at = t; t += m.me ? 1 : Math.min(2, .9 + str(m.t).length * .03); }
    if (m.k !== 'd' && m.k !== 't') last = e.at;
    return e;
  });
  var sec = t + 1; if (o.del) sec = Math.max(sec, last + o.del + 1.2);
  return { L: L, sec: Math.round(sec * 30) / 30 };
};
// ===== 편집칸 =====
var OPS = '<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div>';
var op = function (v, l, cur) { return '<option value="' + v + '"' + (String(v) === String(cur) ? ' selected' : '') + '>' + l + '</option>'; };
var field = T.field = function (n, f, v, extra) { return '<label>' + n + '<input data-f="' + f + '" value="' + esc(v) + '"' + (extra || '') + '></label>'; };
var area = function (v) { return '<label>내용<textarea rows="2" data-f="t">' + esc(v) + '</textarea></label>'; };
function card(m) {
  if (m.k === 'd') return field('날짜 구분선', 't', m.t);
  if (m.k === 'p') return '<b>채널 게시글</b>' + area(m.t) + '<label>게시글 사진<input type="file" accept="image/*" data-f="img"></label>' + field('시간', 'tm', m.tm) + field('조회수', 'views', m.views) + field('공감', 'rx', m.rx) + field('댓글 수', 'cm', m.cm);
  var who = '<label>보낸 사람<select data-f="me">' + op(0, '상대', +m.me) + op(1, '나', +m.me) + '</select></label>';
  if (m.k === 't') return who + field('입력중 시간(초)', 'sec', m.sec || 1.5, ' type="number" min="0.5" max="10" step="0.1"');
  if (m.k === 'c') return who + field('시간', 'tm', m.tm) + '<label>통화 종류<select data-f="v">' + op('v', '음성 통화', m.v) + op('f', '영상 통화', m.v) + '</select></label><label>내용<select data-f="st">' + op('on', '통화 시작', m.st) + op('end', '통화 시간', m.st) + op('no', '취소', m.st) + op('miss', '부재중', m.st) + '</select></label>' + (m.st === 'end' ? field('통화 시간', 'd', m.d || '03:27') : '');
  return who + field('시간', 'tm', m.tm) + '<label class="chk"><input type="checkbox" data-f="rd"' + (m.rd ? ' checked' : '') + '> 안읽음</label>' + area(m.t) + '<label>사진 보내기<input type="file" accept="image/*" data-f="img"></label>';
}
T.thumb = function (input, src) {
  var c = input && input.closest('.upl'); if (!c || !src) return;
  c.querySelector('.upl-th img').src = src; c.querySelector('.upl-th span').hidden = true; c.querySelector('.upl-name').textContent = '넣은 사진';
};
T.readImg = function (file, max, square, cb) {
  var url = URL.createObjectURL(file), i = new Image();
  i.onload = function () {
    var c = document.createElement('canvas'), s = Math.min(i.width, i.height), sw = square ? s : i.width, sh = square ? s : i.height, k = Math.min(1, max / Math.max(sw, sh));
    c.width = Math.round(sw * k); c.height = Math.round(sh * k);
    var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(i, (i.width - sw) / 2, (i.height - sh) / 2, sw, sh, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url); cb(c.toDataURL('image/jpeg', .9));
  };
  i.onerror = function () { URL.revokeObjectURL(url); $('msg').textContent = '사진을 열 수 없어요.'; };
  i.src = url;
};
/* #items 의 채팅 카드와 [data-add] 단추. items() 는 지금 배열, changed() 는 저장·다시 그리기 */
T.editor = function (items, changed) {
  var box = $('items');
  function list() {
    box.innerHTML = items().map(function (m, i) { return '<div class="pe" data-i="' + i + '">' + card(m) + OPS + '</div>'; }).join('');
    setTimeout(function () { [].forEach.call(box.querySelectorAll('[data-f=img]'), function (i) { var m = items()[+i.closest('.pe').dataset.i]; T.thumb(i, m && m.img); }); }, 80);
  }
  box.addEventListener('input', function (e) {
    var pe = e.target.closest('.pe'), f = e.target.dataset.f; if (!pe || !f || f === 'img') return;
    var m = items()[+pe.dataset.i];
    m[f] = f === 'me' ? +e.target.value : f === 'rd' ? +e.target.checked : e.target.value;
    if (f === 'st') list();
    changed();
  });
  box.addEventListener('change', function (e) {
    var pe = e.target.closest('.pe'); if (!pe || e.target.dataset.f !== 'img') return;
    var m = items()[+pe.dataset.i], f = e.target.files[0];
    if (!f) { delete m.img; changed(); return; }
    T.readImg(f, 900, false, function (u) { m.img = u; changed(); });
  });
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'), pe = e.target.closest('.pe'); if (!b || !pe) return;
    var L = items(), i = +pe.dataset.i, a = b.dataset.a;
    if (a === 'x') L.splice(i, 1);
    else { var j = a === 'u' ? i - 1 : i + 1; if (j < 0 || j >= L.length) return; var t = L[i]; L[i] = L[j]; L[j] = t; }
    list(); changed();
  });
  [].forEach.call(document.querySelectorAll('[data-add]'), function (b) {
    b.onclick = function () {
      var k = b.dataset.add;
      items().push(k === 'd' ? { k: 'd', t: '12월 29일' } : k === 't' ? { k: 't', me: 0, sec: 1.5 } : k === 'c' ? { k: 'c', me: 1, v: 'v', st: 'on', tm: '' } : k === 'p' ? { k: 'p', t: '', tm: '', views: '1.2K', rx: '❤️ 320  🔥 87', cm: '12' } : T.M(0, '', ''));
      list(); changed();
    };
  });
  return list;
};
// ===== 저장 =====
var down = T.down = function (blob, name) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); };
T.png = function (btn, fonts, paint, name) {
  btn.disabled = true;
  fonts().then(function () {
    var c = document.createElement('canvas'); paint(c);
    c.toBlob(function (bl) { btn.disabled = false; if (bl) down(bl, name); else $('msg').textContent = '저장하지 못했어요. 다시 눌러 주세요.'; }, 'image/png');
  });
};
/* 영상: 만든 뒤 공통 저장 미리보기 창(save-preview.js)에서 '저장' */
T.video = async function (btn, o) {
  var msg = $('msg');
  if (!window.VideoEncoder) { msg.textContent = '이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어 주세요.'; return; }
  btn.disabled = true;
  var enc, bad;
  try {
    await o.fonts();
    var t0 = Date.now(), pics = (o.pics || []).filter(Boolean);
    while (!pics.every(img) && Date.now() - t0 < 6000) await new Promise(function (r) { setTimeout(r, 60); });
    var fps = 30, n = Math.ceil(o.sec * fps), c = document.createElement('canvas');
    o.paint(c, 0);
    var cfg = { codec: 'avc1.640033', width: c.width, height: c.height, bitrate: 14e6, framerate: fps };
    if (!(await VideoEncoder.isConfigSupported(cfg)).supported) throw 0;
    var mux = new Mp4Muxer.Muxer({ target: new Mp4Muxer.ArrayBufferTarget(), video: { codec: 'avc', width: c.width, height: c.height, frameRate: fps }, fastStart: 'in-memory' });
    enc = new VideoEncoder({ output: function (a, m) { mux.addVideoChunk(a, m); }, error: function (e) { bad = e; } }); enc.configure(cfg);
    for (var i = 0; i < n; i++) {
      if (bad) throw bad;
      o.paint(c, i / fps);
      var f = new VideoFrame(c, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) });
      enc.encode(f, { keyFrame: i % (fps * 2) === 0 }); f.close();
      if (i % 6 === 0) msg.textContent = '영상 만드는 중... ' + Math.round(i / n * 100) + '%';
      do { await new Promise(function (r) { setTimeout(r, 0); }); } while (enc.encodeQueueSize > 6 && !bad);
    }
    await enc.flush(); if (bad) throw bad; mux.finalize(); msg.textContent = '';
    down(new Blob([mux.target.buffer], { type: 'video/mp4' }), o.name);
  } catch (e) { console.error(e); msg.textContent = '영상을 만들지 못했어요. 다시 눌러 주세요.'; }
  if (enc && enc.state !== 'closed') enc.close();
  btn.disabled = false;
};
T.store = function (key, def, ok) {
  return {
    load: function () { try { var d = JSON.parse(localStorage.getItem(key)); if (!d || !ok(d)) throw 0; return Object.assign(JSON.parse(JSON.stringify(def)), d); } catch (e) { return JSON.parse(JSON.stringify(def)); } },
    save: function (d) { try { localStorage.setItem(key, JSON.stringify(d)); $('msg').textContent = ''; } catch (e) { $('msg').textContent = '저장 공간이 부족해 새로고침하면 사진이 사라질 수 있어요.'; } },
    clear: function () { try { localStorage.removeItem(key); } catch (e) {} }
  };
};
T.fonts = function (all) {
  return Promise.race([Promise.all([document.fonts.load('17px Emj', all || '가'), document.fonts.load('400 17px Pretendard', '가A'), document.fonts.load('600 17px Pretendard', '가A')]).catch(function () {}), new Promise(function (r) { setTimeout(r, 8000); })]);
};
})();
