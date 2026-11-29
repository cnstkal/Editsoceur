/* 알림 애니메이션: 아이폰처럼 위에서 내려오는 미리보기 + 투명 배경 MOV(PNG 코덱) 저장 */
(function () {
  var $ = function (i) { return document.getElementById(i); };
  var FPS = 30, OUT = 0.3;   // 초
  // 등장 속도(30fps 프레임 수). 퇴장 속도는 고정
  var SPEEDS = [["느리게", 30], ["보통", 22], ["빠르게", 15]], IN = 22 / FPS;
  // w,h: 출력 해상도 / card: 알림 가로폭 / top: 위 여백
  var SIZES = [
    { name: "가로 16:9", w: 3840, h: 2160, card: 1920, top: 96 },
    { name: "세로 9:16", w: 2160, h: 3840, card: 2000, top: 200 },
    { name: "알림만", w: 2160, h: 0, card: 2000, top: 200 }   // h는 카드 높이에 맞춤
  ];
  // lead: 시작 전 빈 화면, rest: 제자리에 있는 시간, tail: 끝난 뒤
  var MODES = [
    { name: "등장+퇴장", lead: 0, enter: true, rest: 2.66 - IN, exit: true, tail: 0.04 },
    { name: "등장만", lead: 0, enter: true, rest: 2 - IN, exit: false, tail: 0 },
    { name: "퇴장만", lead: 0, enter: false, rest: 1.66, exit: true, tail: 0.04 }
  ];
  function length(m) { return m.lead + (m.enter ? IN : 0) + m.rest + (m.exit ? OUT : 0) + m.tail; }

  // 알림 카드를 한 번만 캡처(그림자는 빼고, 아래에서 직접 그림)
  function snapshot(width) {
    var el = $("banner");
    var imgs = [].map.call(el.querySelectorAll("img"), function (i) { return i.decode().catch(function () {}); });
    return Promise.all([document.fonts ? document.fonts.ready : 0].concat(imgs)).then(function () {
      var radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, scale = width / $("stage").clientWidth;
      var icons = sharpIcons(el, scale);
      return html2canvas(el, {
        scale: scale, useCORS: true, backgroundColor: null, logging: false,
        onclone: function (d) { d.getElementById("banner").style.boxShadow = "none"; return icons(d); }
      }).then(function (c) { return { img: c, radius: radius * scale }; });
    });
  }

  // 카드 + 그림자를 합친 그림 한 장
  function sprite(card, shadow) {
    var w = card.img.width, h = card.img.height, pad = Math.round(w * 0.06);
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
      g.beginPath(); g.rect(0, 0, c.width, c.height); path(); g.clip("evenodd");   // 반투명 카드 안쪽은 어두워지지 않게
      g.shadowColor = "rgba(0,0,0,.22)"; g.shadowBlur = w * 0.04; g.shadowOffsetY = w * 0.012;
      g.beginPath(); path(); g.fillStyle = "#000"; g.fill();
      g.restore();
    }
    g.drawImage(card.img, pad, pad);
    return { img: c, pad: pad, w: w, h: h };
  }

  // 0 = 숨김, 1 = 제자리. u는 진행률(0~1)
  // 등장: 처음에 가장 빠르고 길게 감속(프리미어 속도 그래프 모양), 퇴장: 튕김 없는 response 0.24 스프링으로 위로
  function ease(u) { return 1 - Math.pow(1 - u, 3); }
  function leave(t) { var w = 2 * Math.PI / 0.24; return 1 - (1 + w * t) * Math.exp(-w * t); }
  function position(t, m) {
    t -= m.lead;
    if (m.enter) {
      if (t <= 0) return 0;
      if (t < IN) return ease(t / IN);
      t -= IN;
    }
    t -= m.rest;
    if (!m.exit || t <= 0) return 1;
    return t >= OUT ? 0 : 1 - leave(t) / leave(OUT);
  }

  // 지금이 퇴장 구간인지
  function leaving(t, m) { return m.exit && t > m.lead + (m.enter ? IN : 0) + m.rest; }

  function draw(g, size, sp, p, out) {
    var W = g.canvas.width, H = g.canvas.height;
    g.clearRect(0, 0, W, H);
    if (p <= 0) return;
    // 등장: 크기·불투명도 0 → 100%로 커지며 위에서 내려옴. 퇴장: 살짝 올라가며 작아지고 사라짐. 둘 다 화면 가장자리에 잘리지 않음
    var k = out ? 0.85 + 0.15 * p : p;
    // y: 그려지는 카드의 윗변
    var y = out ? size.top - Math.min(size.top, sp.h * 0.5) * (1 - p) + sp.h * (1 - k) / 2 : size.top * p;
    g.save();
    g.globalAlpha = Math.min(1, out ? p * 1.6 : p);   // 등장: 불투명도 0 → 100%
    g.imageSmoothingQuality = "high";
    g.drawImage(sp.img, W / 2 - (sp.w / 2 + sp.pad) * k, y - sp.pad * k, sp.img.width * k, sp.img.height * k);
    g.restore();
  }

  // ----- MOV 파일 만들기 (PNG 코덱, 투명 유지) -----
  function bytes(list) {   // [바이트수, 값] 목록을 빅엔디언으로
    var out = [];
    list.forEach(function (f) { for (var i = f[0] - 1; i >= 0; i--) out.push(Math.floor(f[1] / Math.pow(256, i)) % 256); });
    return new Uint8Array(out);
  }
  function str(s) { return new Uint8Array(s.split("").map(function (c) { return c.charCodeAt(0); })); }
  function u32(v) { return v.map(function (x) { return [4, x]; }); }
  function atom(type) {
    var parts = [].slice.call(arguments, 1), len = parts.reduce(function (n, p) { return n + (p.size !== undefined ? p.size : p.length); }, 8);
    var out = new Uint8Array(len), at = 8;
    out.set(bytes([[4, len]]), 0); out.set(str(type), 4);
    parts.forEach(function (p) { out.set(p, at); at += p.length; });
    return out;
  }
  // frames: 프레임 순서대로의 그림 번호, blobs: 서로 다른 PNG. 같은 그림은 한 번만 저장하고 다시 가리킴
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

  // 움직임이 없는 구간은 PNG를 한 번만 만들어서 빠름
  function encode(cv, size, sp, mode, onP, alive) {
    var g = cv.getContext("2d"), n = Math.ceil(length(mode) * FPS);
    var blobs = [], frames = [], seen = {}, i = 0;
    return new Promise(function (ok, no) {
      (function step() {
        if (!alive()) return no(new Error("cancel"));
        if (i >= n) return ok(mov(blobs, frames, cv.width, cv.height));
        var p = position(i / FPS, mode), out = leaving(i / FPS, mode), key = p.toFixed(5) + (out && p < 1 ? "o" : "");
        onP(i / n); i++;
        if (key in seen) { frames.push(seen[key]); return step(); }
        draw(g, size, sp, p, out);
        cv.toBlob(function (b) {
          if (!b) return no(new Error("png"));
          frames.push(seen[key] = blobs.push(b) - 1); step();
        }, "image/png");
      })();
    });
  }

  function download(blob) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    var d = new Date(), p2 = function (n) { return String(n).padStart(2, "0"); };
    a.download = "notification-anim-" + d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + "-" + p2(d.getHours()) + p2(d.getMinutes()) + p2(d.getSeconds()) + ".mov";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
  }

  // ----- 미리보기 창 -----
  function open() {
    var box = document.createElement("div"); box.className = "an";
    var group = function (key, names, on) {
      return '<div class="an-opt" data-k="' + key + '">' + names.map(function (v, i) { return '<button type="button" data-i="' + i + '"' + (i === on ? ' class="on"' : "") + ">" + v + "</button>"; }).join("") + "</div>";
    };
    box.innerHTML = '<div class="an-box" role="dialog" aria-modal="true" aria-label="애니메이션 미리보기"><canvas></canvas>' +
      group("size", SIZES.map(function (s) { return s.name; }), 0) +
      group("mode", MODES.map(function (m) { return m.name; }), 0) +
      group("speed", SPEEDS.map(function (v) { return v[0]; }), SPEEDS.findIndex(function (v) { return v[1] / FPS === IN; })) +
      '<div class="an-info" aria-live="polite"></div><div class="an-acts"><button type="button" class="an-close">닫기</button><button type="button" class="an-replay">다시 보기</button><button type="button" class="an-save">투명 영상 저장</button></div></div>';
    document.body.appendChild(box);
    var q = function (c) { return box.querySelector(c); }, cv = q("canvas"), g = cv.getContext("2d");
    var size, sp, mode = MODES[0], pick = 0, raf = 0, alive = true;
    function info(t) { q(".an-info").textContent = t; }
    function lock(on) { [].forEach.call(box.querySelectorAll("button:not(.an-close)"), function (b) { b.disabled = on; }); }
    function play() {
      cancelAnimationFrame(raf);
      var total = length(mode), t0 = null;
      info(total.toFixed(1) + "초 · " + cv.width + "×" + cv.height + " · 투명 MOV");
      raf = requestAnimationFrame(function step(now) {
        if (t0 === null) t0 = now;
        var t = (now - t0) / 1000;
        draw(g, size, sp, position(t, mode), leaving(t, mode));
        if (t < total) raf = requestAnimationFrame(step); else draw(g, size, sp, position(total, mode), leaving(total, mode));
      });
    }
    function prepare() {
      cancelAnimationFrame(raf); lock(true); info("준비 중...");
      var s = SIZES[pick];
      snapshot(s.card).then(function (card) {
        if (!alive) return;
        size = s; sp = sprite(card, $("shadowToggle").checked);
        cv.width = s.w; cv.height = s.h || Math.ceil((sp.h + s.top * 2) / 2) * 2;
        lock(false); play();
      }).catch(function (e) { console.error(e); info("애니메이션을 준비하지 못했어요."); lock(false); q(".an-save").disabled = true; });
    }
    function close() { alive = false; cancelAnimationFrame(raf); document.removeEventListener("keydown", key); box.remove(); }
    function key(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", key);
    q(".an-close").onclick = close;
    q(".an-replay").onclick = play;
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".an-opt button"); if (!b) return;
      [].forEach.call(b.parentNode.children, function (c) { c.classList.toggle("on", c === b); });
      if (b.parentNode.dataset.k === "size") { pick = +b.dataset.i; prepare(); }
      else {
        if (b.parentNode.dataset.k === "speed") { IN = SPEEDS[+b.dataset.i][1] / FPS; MODES[0].rest = 2.66 - IN; MODES[1].rest = 2 - IN; }   // 등장+퇴장은 3초, 등장만은 2초
        else mode = MODES[+b.dataset.i];
        play();
      }
    });
    q(".an-save").onclick = function () {
      cancelAnimationFrame(raf); lock(true);
      encode(cv, size, sp, mode, function (p) { info("영상 만드는 중... " + Math.floor(p * 100) + "% (창을 닫지 마세요)"); }, function () { return alive; })
        .then(function (bl) { if (alive) { download(bl); info("저장 완료!"); } })
        .catch(function (e) { if (alive) { console.error(e); info("영상 저장에 실패했어요."); } })
        .then(function () { if (alive) { lock(false); draw(g, size, sp, 1); } });
    };
    prepare();
  }

  $("anim").onclick = open;
})();
