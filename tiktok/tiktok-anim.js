/* 틱톡 피드: 화면을 위로 넘기면 다음 영상으로 바뀌는 MP4 애니메이션. 상단 탭·검색·하단 메뉴는 고정 */
(function () {
  var $ = function (i) { return document.getElementById(i); }, FPS = 60, W = 1080, H = 1920;
  var MUXER = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js";
  var SPEEDS = [["느리게", 1.35], ["보통", 1], ["빠르게", 0.75]];
  var SWIPE = 0.6;                                 // 넘어가는 시간(초). 영상마다 체류 시간은 따로 설정
  var HOLD = 2;
  var MOVING = ".vid,.rail,.info";                 // 스와이프 때 함께 움직이는 부분
  var FIXED = ".live,.tabs,.srch,.sbar,.nav";      // 고정되는 부분
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error("load")); }; document.head.appendChild(s); }); }
  function ease(x) { var k = 7.5, f = function (v) { return 1 - (1 + k * v) * Math.exp(-k * v); }; return f(x) / f(1); }
  function rd(f, cb) { if (!f) return; var r = new FileReader(); r.onload = function () { cb(r.result); }; r.readAsDataURL(f); }

  // ----- 애니메이션 모드 탭: 현재 화면을 담아 여러 개 만들고 저장 -----
  var items = [];                                  // {img:캔버스, th:썸네일 URL, hold}
  var pn = document.createElement("div");
  pn.className = "ps-pn tk-pn"; pn.setAttribute("data-t", "애니메이션 모드"); pn.hidden = true;
  pn.innerHTML = '<p class="tk-note">화면을 편집해서 담고, 다시 편집해서 담으면 위로 넘어가는 영상으로 저장돼요.</p>' +
    '<button class="tk-add" id="tkAdd" type="button">+ 현재 화면 담기</button>' +
    '<div id="tkList"></div>' +
    '<button class="tk-open" id="tkAnim" type="button" disabled>애니메이션 미리보기·저장</button>';
  document.querySelector(".ps-side .editor").appendChild(pn);
  var openBtn = $("tkAnim");
  function drawList() {
    var list = $("tkList"); list.innerHTML = "";
    items.forEach(function (it, i) {
      var c = document.createElement("div"); c.className = "tk-card";
      c.innerHTML = '<img src="' + it.th + '" alt=""><div class="tk-mid"><b>' + (i + 1) + '번째 화면</b><label>머무는 시간(초)<input type="number" min="0.5" max="30" step="0.1" value="' + it.hold + '"></label></div><button type="button" class="tk-del">삭제</button>';
      c.querySelector("input").oninput = function () { it.hold = +this.value || HOLD; };
      c.querySelector(".tk-del").onclick = function () { items.splice(i, 1); drawList(); };
      list.appendChild(c);
    });
    openBtn.disabled = !items.length;
  }
  $("reset").addEventListener("click", function () { items = []; drawList(); });

  // ----- 캡처 -----
  // html2canvas는 object-fit:cover 이미지를 제대로 못 그려서(프로필 사진이 깨짐) 캡처 직전에 잘라낸 PNG로 바꿔 끼움
  function flatten(el, scale) {
    var imgs = [].slice.call(el.querySelectorAll("img")), undo = [];
    return Promise.all(imgs.map(function (im) { return im.decode ? im.decode().catch(function () {}) : 0; })).then(function () {
      imgs.forEach(function (im) {
        try {
          var w = im.offsetWidth, h = im.offsetHeight, nw = im.naturalWidth, nh = im.naturalHeight;
          if (!w || !h || !nw || !nh) return;
          var c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * scale)); c.height = Math.max(1, Math.round(h * scale));
          var x = c.getContext("2d"); x.imageSmoothingQuality = "high";
          var r = Math.max(c.width / nw, c.height / nh), dw = nw * r, dh = nh * r;
          x.drawImage(im, (c.width - dw) / 2, (c.height - dh) / 2, dw, dh);
          var old = im.src; im.style.objectFit = "fill"; im.src = c.toDataURL("image/png"); undo.push([im, old]);
        } catch (e) {}
      });
      return Promise.all(undo.map(function (u) { return u[0].decode ? u[0].decode().catch(function () {}) : 0; }));
    }).then(function () { return function () { undo.forEach(function (u) { u[0].src = u[1]; u[0].style.objectFit = ""; }); }; });
  }
  function capture(fixedOnly) {                    // fixedOnly: 움직이는 부분을 숨기고 투명 배경으로 캡처
    var el = $("snap"), tr = el.style.transform, bg = el.style.background, sc = W / el.offsetWidth;
    var hide = [].slice.call(el.querySelectorAll(fixedOnly ? MOVING : FIXED));
    el.style.transform = "none";
    if (fixedOnly) el.style.background = "transparent";
    hide.forEach(function (e) { e.style.visibility = "hidden"; });
    var undo = function () {};
    var back = function () { undo(); el.style.transform = tr; el.style.background = bg; hide.forEach(function (e) { e.style.visibility = ""; }); };
    return flatten(el, sc).then(function (u) { undo = u; return html2canvas(el, { scale: sc, backgroundColor: null, useCORS: true, logging: false }); })
      .then(function (c) { back(); return c; }, function (e) { back(); throw e; });
  }
  $("tkAdd").onclick = function () {
    var b = this; b.disabled = true; b.textContent = "담는 중...";
    capture(false).then(function (c) {
      var t = document.createElement("canvas"); t.width = 90; t.height = 160; t.getContext("2d").drawImage(c, 0, 0, 90, 160);
      items.push({ img: c, th: t.toDataURL("image/jpeg", .8), hold: HOLD }); drawList();
    }).catch(function (e) { console.error(e); alert("화면을 담지 못했어요."); })
      .then(function () { b.disabled = false; b.textContent = "+ 현재 화면 담기"; });
  };
  function snap() {
    return capture(true).then(function (fixed) {
      return { pages: items.map(function (it) { return { img: it.img, hold: it.hold }; }), fixed: fixed, H: H };
    });
  }

  function encode(cv, draw, total, onP, alive) {
    if (!window.VideoEncoder) return Promise.reject(new Error("unsupported"));
    var cfg = { codec: "avc1.640033", width: cv.width, height: cv.height, bitrate: 12000000, framerate: FPS, avc: { format: "avc" } };
    return VideoEncoder.isConfigSupported(cfg).then(function (r) {
      if (!r.supported) throw new Error("unsupported");
      return window.Mp4Muxer ? 0 : load(MUXER);
    }).then(function () {
      var mux = new Mp4Muxer.Muxer({ target: new Mp4Muxer.ArrayBufferTarget(), video: { codec: "avc", width: cfg.width, height: cfg.height, frameRate: FPS }, fastStart: "in-memory" });
      var err, enc = new VideoEncoder({ output: function (c, m) { mux.addVideoChunk(c, m); }, error: function (e) { err = e; } });
      enc.configure(cfg);
      var n = Math.ceil(total * FPS), i = 0;
      return new Promise(function (ok, no) {
        (function step() {
          try {
            if (err) throw err;
            if (!alive()) { enc.close(); return; }
            while (i < n && enc.encodeQueueSize < 8) {
              draw(i / FPS);
              var f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
              enc.encode(f, { keyFrame: i % 60 === 0 }); f.close(); i++;
            }
            onP(i / n);
            if (i < n) return setTimeout(step, 0);
            enc.flush().then(function () { enc.close(); mux.finalize(); ok(new Blob([mux.target.buffer], { type: "video/mp4" })); }).catch(no);
          } catch (e) { no(e); }
        })();
      });
    });
  }

  function open(s) {
    var dlg = document.createElement("div"); dlg.className = "an an-phone an-tiktok";
    dlg.innerHTML = '<div class="an-box" role="dialog" aria-modal="true" aria-label="애니메이션 미리보기"><canvas width="' + W + '" height="' + H + '"></canvas>' +
      '<div class="an-speed">' + SPEEDS.map(function (v, i) { return '<button type="button" data-s="' + i + '"' + (v[1] === 1 ? ' class="on"' : "") + ">" + v[0] + "</button>"; }).join("") + "</div>" +
      '<div class="an-info" aria-live="polite"></div><div class="an-acts"><button type="button" class="an-close">닫기</button><button type="button" class="an-replay">다시 보기</button><button type="button" class="an-save">영상 저장</button></div></div>';
    document.body.appendChild(dlg);
    var q = function (c) { return dlg.querySelector(c); }, cv = q("canvas"), g = cv.getContext("2d");
    var raf = 0, alive = true, speed = 1, n = s.pages.length, base = 0, total;
    var starts = s.pages.map(function (p) { var st = base; base += p.hold + SWIPE; return st; }); base -= SWIPE;
    var info = function (t) { q(".an-info").textContent = t; };
    // 여러 영상이 한 줄로 이어진 필름처럼 붙어 있고, 전환 중에는 현재 영상과 다음 영상이 같은 속도로 함께 올라감
    function draw(t) {
      t /= speed;
      var i = 0; while (i < n - 1 && t >= starts[i + 1]) i++;
      var into = t - starts[i] - s.pages[i].hold;
      var p = i < n - 1 && into > 0 ? ease(Math.min(1, into / SWIPE)) : 0, y = -p * H;
      g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
      g.drawImage(s.pages[i].img, 0, y, W, H);
      if (p) g.drawImage(s.pages[i + 1].img, 0, y + H, W, H);
      g.drawImage(s.fixed, 0, 0, W, H);
    }
    function play() {
      cancelAnimationFrame(raf); total = base * speed; info("영상 " + n + "개 · " + total.toFixed(1) + "초 · " + W + "×" + H);
      var t0 = null;
      raf = requestAnimationFrame(function step(now) { if (t0 === null) t0 = now; var t = Math.min((now - t0) / 1000, total); draw(t); if (t < total) raf = requestAnimationFrame(step); });
    }
    function lock(on) { [].forEach.call(dlg.querySelectorAll("button:not(.an-close)"), function (b) { b.disabled = on; }); }
    function close() { alive = false; cancelAnimationFrame(raf); document.removeEventListener("keydown", key); dlg.remove(); }
    function key(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", key);
    q(".an-close").onclick = close;
    q(".an-replay").onclick = play;
    q(".an-speed").onclick = function (e) {
      var b = e.target.closest("[data-s]"); if (!b) return;
      speed = SPEEDS[+b.dataset.s][1];
      [].forEach.call(this.children, function (c) { c.classList.toggle("on", c === b); }); play();
    };
    q(".an-save").onclick = function () {
      cancelAnimationFrame(raf); lock(true);
      encode(cv, draw, total, function (v) { info("영상 만드는 중... " + Math.floor(v * 100) + "% (창을 닫지 마세요)"); }, function () { return alive; })
        .then(function (bl) {
          if (!alive) return;
          var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "tiktok-" + Date.now() + ".mp4";
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000); info("저장 완료!");
        })
        .catch(function (e) { console.error(e); info("저장에 실패했어요. 최신 크롬이나 사파리에서 시도해 주세요."); })
        .then(function () { if (alive) lock(false); });
    };
    play();
  }

  var css = document.createElement("link"); css.rel = "stylesheet"; css.href = "../kakao/anim.css?v=1"; document.head.appendChild(css);
  var st = document.createElement("style");
  st.textContent = ".tk-note{margin:0 0 12px;font-size:13px;color:#858b94}" +
    ".tk-open{display:block;width:100%;height:52px;margin:16px 0 0;border:0;border-radius:14px;background:var(--pk,#e8457a);color:#fff;font:inherit;font-size:15px;font-weight:700;cursor:pointer}" +
    ".tk-open:disabled{opacity:.45}" +
    ".tk-add{width:100%;height:44px;border:1px solid #e9eaee;border-radius:12px;background:#f5f5f7;color:#333;font:inherit;font-size:14px;font-weight:600;margin:0 0 12px;cursor:pointer}" +
    ".tk-card{display:flex;align-items:center;gap:12px;border:1px solid #e9eaee;border-radius:14px;padding:10px;margin-bottom:10px}" +
    ".tk-card img{width:45px;height:80px;border-radius:8px;object-fit:cover;background:#000;flex:none}" +
    ".tk-mid{flex:1;min-width:0}.tk-mid b{display:block;font-size:14px;margin-bottom:6px}" +
    ".tk-mid label{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;font-weight:500;margin:0}" +
    ".tk-mid input{flex:0 0 70px;width:70px;height:38px;padding:0 10px;font-size:16px;border:1px solid #e9eaee;border-radius:10px}" +
    ".tk-del{border:0;border-radius:10px;background:#f2f3f5;padding:8px 12px;font:inherit;font-size:13px;font-weight:600;cursor:pointer}" +
    ".an-tiktok.an-phone .an-box canvas{max-height:56vh}.an-tiktok .an-speed{margin-top:12px}";
  document.head.appendChild(st);

  openBtn.onclick = function () {
    openBtn.disabled = true; openBtn.textContent = "준비 중...";
    snap().then(open).catch(function (e) { console.error(e); alert("애니메이션을 준비하지 못했어요."); })
      .then(function () { openBtn.disabled = !items.length; openBtn.textContent = "애니메이션 미리보기·저장"; });
  };
  drawList();
})();
