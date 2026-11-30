/* Gmail 카드 애니메이션 로직
   - 작게→크게 / 크게→작게, 4개 모서리 기준점(실제 transform-origin 역할)
   - 그린스크린 / 투명 배경, 투명 MOV(PNG 코덱) 저장 (notifications/anim.js 의 MOV 방식 재사용)
   DOM에 의존하지 않는 순수 로직이라 gmail.js 가 window.GmailAnim 으로 가져다 씀 */
(function () {
  var FPS = 30;
  var GREEN = "#00ff00";                 // 크로마키 그린 (모든 프레임 동일)
  var LEAD = 0.25, TAIL = 0.8, S0 = 0.2; // 시작 전 정지, 끝난 뒤 정지, '작은' 상태의 크기(전체 대비)

  // 출력 크기. card = 가장 큰 상태(100%)일 때 카드의 가로(fit:"w") 또는 세로(fit:"h") 픽셀
  var SIZES = [
    { name: "세로 9:16", w: 1080, h: 1920, fit: "w", card: 900 },
    { name: "가로 16:9", w: 1920, h: 1080, fit: "h", card: 900 },
    { name: "카드만",    w: 0,    h: 0,    fit: "w", card: 900, margin: 90 }   // 크기는 카드에 맞춤
  ];
  var SPEEDS = [["느리게", 1.4], ["보통", 0.9], ["빠르게", 0.55]];             // 움직이는 시간(초)
  // fx, fy: 카드 안에서 기준 모서리의 위치(0 = 왼쪽/위, 1 = 오른쪽/아래)
  var ORIGINS = [
    { id: "tl", name: "왼쪽 위",   css: "top left",     fx: 0, fy: 0 },
    { id: "tr", name: "오른쪽 위", css: "top right",    fx: 1, fy: 0 },
    { id: "bl", name: "왼쪽 아래", css: "bottom left",  fx: 0, fy: 1 },
    { id: "br", name: "오른쪽 아래", css: "bottom right", fx: 1, fy: 1 }
  ];
  var DIRS = [{ id: "grow", name: "작게 → 크게" }, { id: "shrink", name: "크게 → 작게" }];

  function even(n) { return Math.ceil(n / 2) * 2; }

  // ----- 크기 계산 -----
  // 카드(CSS 가로/세로 비율 ratio)가 출력에서 차지할 픽셀 크기
  function cardPx(size, ratio) {
    return size.fit === "h"
      ? { w: Math.round(size.card * ratio), h: size.card }
      : { w: size.card, h: Math.round(size.card / ratio) };
  }
  // 출력 프레임 크기 (카드만 모드는 카드 + 여백)
  function frameSize(size, cw, ch) {
    return size.w ? { W: size.w, H: size.h } : { W: even(cw + size.margin * 2), H: even(ch + size.margin * 2) };
  }

  // ----- 카드 + 그림자를 합친 그림 한 장 -----
  // card: { img: 캡처 canvas, radius: 모서리 반경(px) }
  function sprite(card, shadow) {
    var w = card.img.width, h = card.img.height, pad = shadow ? Math.round(w * 0.06) : 0;
    var c = document.createElement("canvas"); c.width = w + pad * 2; c.height = h + pad * 2;
    var g = c.getContext("2d");
    function path() {
      var r = Math.min(card.radius, h / 2);
      g.moveTo(pad + r, pad);
      g.arcTo(pad + w, pad, pad + w, pad + h, r); g.arcTo(pad + w, pad + h, pad, pad + h, r);
      g.arcTo(pad, pad + h, pad, pad, r); g.arcTo(pad, pad, pad + w, pad, r); g.closePath();
    }
    if (shadow) {
      g.save();
      g.beginPath(); g.rect(0, 0, c.width, c.height); path(); g.clip("evenodd");   // 카드 안쪽은 어두워지지 않게
      g.shadowColor = "rgba(0,0,0,.28)"; g.shadowBlur = w * 0.05; g.shadowOffsetY = w * 0.018;
      g.beginPath(); path(); g.fillStyle = "#000"; g.fill();
      g.restore();
    }
    g.drawImage(card.img, pad, pad);
    return { img: c, pad: pad, w: w, h: h };
  }

  // 프레임 안에서 '가장 큰 상태'의 카드 위치(가운데)
  function layout(frame, sp) {
    return { x0: Math.round((frame.W - sp.w) / 2), y0: Math.round((frame.H - sp.h) / 2) };
  }
  // 기준 모서리의 프레임 좌표 (이 점은 애니메이션 내내 움직이지 않음)
  function anchor(frame, sp, originIdx) {
    var L = layout(frame, sp), O = ORIGINS[originIdx];
    return { x: L.x0 + O.fx * sp.w, y: L.y0 + O.fy * sp.h };
  }

  // ----- 시간 → 크기 -----
  // 임계 감쇠 스프링(튕김 없음), 끝에서 정확히 1이 되도록 정규화
  function spring(u) { var w = 8; function f(x) { return 1 - (1 + w * x) * Math.exp(-w * x); } return f(u) / f(1); }
  // o: { dir:"grow"|"shrink", dur:초 }
  function scaleAt(t, o) {
    var u = Math.min(1, Math.max(0, (t - LEAD) / o.dur)), s = u >= 1 ? 1 : spring(u);
    return o.dir === "grow" ? S0 + (1 - S0) * s : 1 - (1 - S0) * s;
  }
  function length(o) { return LEAD + o.dur + TAIL; }

  // ----- 한 프레임 그리기 -----
  // o: { dir, dur, origin(인덱스), bg:"green"|"transparent" }, z: 미리보기 축소 배율(저장은 1)
  function draw(g, frame, sp, o, t, z) {
    var cv = g.canvas, L = layout(frame, sp), A = anchor(frame, sp, o.origin), k = scaleAt(t, o);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, cv.width, cv.height);
    if (o.bg === "green") { g.fillStyle = GREEN; g.fillRect(0, 0, cv.width, cv.height); }   // 배경은 항상 같은 단색
    g.setTransform(z || 1, 0, 0, z || 1, 0, 0);
    // transform-origin 과 같은 동작: 기준 모서리로 이동 → 확대/축소 → 되돌리기
    g.translate(A.x, A.y); g.scale(k, k); g.translate(-A.x, -A.y);
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
    g.drawImage(sp.img, L.x0 - sp.pad, L.y0 - sp.pad);
    g.setTransform(1, 0, 0, 1, 0, 0);
    return { k: k, ax: A.x, ay: A.y };
  }

  // ----- MOV 파일 만들기 (PNG 코덱, 알파 유지) — notifications/anim.js 와 같은 방식 -----
  function bytes(list) {
    var out = [];
    list.forEach(function (f) { for (var i = f[0] - 1; i >= 0; i--) out.push(Math.floor(f[1] / Math.pow(256, i)) % 256); });
    return new Uint8Array(out);
  }
  function str(s) { return new Uint8Array(s.split("").map(function (c) { return c.charCodeAt(0); })); }
  function u32(v) { return v.map(function (x) { return [4, x]; }); }
  function atom(type) {
    var parts = [].slice.call(arguments, 1), len = parts.reduce(function (n, p) { return n + p.length; }, 8);
    var out = new Uint8Array(len), at = 8;
    out.set(bytes([[4, len]]), 0); out.set(str(type), 4);
    parts.forEach(function (p) { out.set(p, at); at += p.length; });
    return out;
  }
  // frames: 프레임 순서대로의 그림 번호, blobs: 서로 다른 PNG (같은 그림은 한 번만 저장)
  function mov(blobs, frames, W, H) {
    var n = frames.length, offs = [], at = 0;
    var ftyp = atom("ftyp", str("qt  "), bytes(u32([512])), str("qt  "));
    at = ftyp.length + 8;
    blobs.forEach(function (b) { offs.push(at); at += b.size; });
    var mdatSize = at - ftyp.length;
    var matrix = u32([0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000]);
    var entry = atom("png ", bytes([[6, 0], [2, 1], [2, 0], [2, 0], [4, 0], [4, 0], [4, 1023], [2, W], [2, H], [4, 0x480000], [4, 0x480000], [4, 0], [2, 1]]),
      new Uint8Array(32), bytes([[2, 32], [2, 0xffff]]));
    var stbl = atom("stbl",
      atom("stsd", bytes(u32([0, 1])), entry),
      atom("stts", bytes(u32([0, 1, n, 1]))),
      atom("stsc", bytes(u32([0, 1, 1, 1, 1]))),
      atom("stsz", bytes(u32([0, 0, n].concat(frames.map(function (f) { return blobs[f].size; }))))),
      atom("stco", bytes(u32([0, n].concat(frames.map(function (f) { return offs[f]; }))))));
    var dinf = atom("dinf", atom("dref", bytes(u32([0, 1])), atom("url ", bytes(u32([1])))));
    var moov = atom("moov",
      atom("mvhd", bytes(u32([0, 0, 0, FPS, n, 0x10000]).concat([[2, 0x100], [10, 0]], matrix, u32([0, 0, 0, 0, 0, 0, 2])))),
      atom("trak",
        atom("tkhd", bytes(u32([7, 0, 0, 1, 0, n, 0, 0, 0, 0]).concat(matrix, u32([W * 65536, H * 65536])))),
        atom("mdia",
          atom("mdhd", bytes(u32([0, 0, 0, FPS, n]).concat([[2, 0], [2, 0]]))),
          atom("hdlr", bytes(u32([0])), str("mhlrvide"), new Uint8Array(13)),
          atom("minf", atom("vmhd", bytes([[4, 1], [8, 0]])), atom("hdlr", bytes(u32([0])), str("dhlralis"), new Uint8Array(13)), dinf, stbl))));
    return new Blob([ftyp, bytes([[4, mdatSize]]), str("mdat")].concat(blobs, [moov]), { type: "video/quicktime" });
  }

  // 움직이지 않는 구간은 PNG를 한 번만 만들어서 빠름
  function encode(cv, frame, sp, o, onP, alive) {
    var g = cv.getContext("2d"), n = Math.ceil(length(o) * FPS), blobs = [], frames = [], seen = {}, i = 0;
    cv.width = frame.W; cv.height = frame.H;
    return new Promise(function (ok, no) {
      (function step() {
        if (alive && !alive()) return no(new Error("cancel"));
        if (i >= n) return ok(mov(blobs, frames, cv.width, cv.height));
        var t = i / FPS, key = scaleAt(t, o).toFixed(5);
        if (onP) onP(i / n); i++;
        if (key in seen) { frames.push(seen[key]); return step(); }
        draw(g, frame, sp, o, t, 1);
        cv.toBlob(function (b) {
          if (!b) return no(new Error("png"));
          frames.push(seen[key] = blobs.push(b) - 1); step();
        }, "image/png");
      })();
    });
  }

  function download(blob, tag) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    var d = new Date(), p2 = function (n) { return String(n).padStart(2, "0"); };
    a.download = "gmail-anim-" + tag + "-" + d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + "-" + p2(d.getHours()) + p2(d.getMinutes()) + p2(d.getSeconds()) + ".mov";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
  }

  // ----- 미리보기 재생기 -----
  // get() 이 { frame, sp, o, z } 를 돌려주면 그걸로 반복 재생. 설정이 바뀌면 restart() 로 처음부터 다시
  function player(cv, get) {
    var raf = 0, t0 = null, HOLD = 0.6;
    function paint(t) {
      var s = get(); if (!s || !s.sp) return null;
      return draw(cv.getContext("2d"), s.frame, s.sp, s.o, Math.min(t, length(s.o)), s.z);
    }
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    function restart() {
      stop(); t0 = null;
      raf = requestAnimationFrame(function step(now) {
        var s = get(); if (!s || !s.sp) { raf = 0; return; }
        if (t0 === null) t0 = now;
        var t = (now - t0) / 1000;
        if (t >= length(s.o) + HOLD) { t0 = now; t = 0; }
        paint(t);
        raf = requestAnimationFrame(step);
      });
    }
    return { restart: restart, stop: stop, seek: function (t) { stop(); return paint(t); } };
  }

  window.GmailAnim = {
    FPS: FPS, GREEN: GREEN, LEAD: LEAD, TAIL: TAIL, S0: S0,
    SIZES: SIZES, SPEEDS: SPEEDS, ORIGINS: ORIGINS, DIRS: DIRS,
    cardPx: cardPx, frameSize: frameSize, sprite: sprite, layout: layout, anchor: anchor,
    scaleAt: scaleAt, length: length, draw: draw, encode: encode, download: download, player: player
  };
})();
