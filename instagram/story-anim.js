/* 스토리 목록 + 옆으로 넘기는 애니메이션(MP4) */
(function () {
  var $ = function (i) { return document.getElementById(i); }, FPS = 30, list = [];
  var MUXER = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js";

  // ----- 저장소(사진이 커서 IndexedDB 사용, 안 되면 새로고침 전까지만 유지) -----
  function db(mode, run) {
    return new Promise(function (ok, no) {
      var o = indexedDB.open("ig_story_list", 1);
      o.onupgradeneeded = function () { o.result.createObjectStore("s"); };
      o.onerror = function () { no(o.error); };
      o.onsuccess = function () {
        var tx = o.result.transaction("s", mode), req = run(tx.objectStore("s"));
        tx.oncomplete = function () { o.result.close(); ok(req.result); }; tx.onerror = function () { no(tx.error); };
      };
    });
  }
  function persist() { db("readwrite", function (s) { return s.put(list, "list"); }).catch(function () { $("stMsg").textContent = "브라우저에 보관하지 못했어요. 새로고침하면 목록이 사라져요."; }); }

  function full(src) { return typeof src === "string" ? src : src.full; }
  // 한 번 담을 때 3장 저장: full(큐브·전체), slide(사진만, 위·아래 고정 영역 제외), chrome(위 상단바·아래 입력창만 투명 배경)
  function capLayers(el) {
    var fr = $("frame"), frBg = fr.style.background, s = 1080 / el.offsetWidth, sets = [], out = {};
    function hide(list) { list.forEach(function (n) { if (n) { sets.push([n, n.style.visibility]); n.style.visibility = "hidden"; } }); }
    function restore() { sets.forEach(function (p) { p[0].style.visibility = p[1]; }); sets = []; fr.style.background = frBg; }
    var cap = function (bg) { return IGImg.capture(el, { scale: s, backgroundColor: bg, logging: false }); };
    return cap("#000").then(function (c) {
      out.full = c.toDataURL("image/jpeg", 0.95);
      hide([el.querySelector(".head"), el.querySelector(".foot"), $("bars")]);
      return cap("#000");
    }).then(function (c) {
      out.slide = c.toDataURL("image/jpeg", 0.95); restore();
      hide([$("photo"), $("empty"), el.querySelector(".scrim")]); fr.style.background = "none";
      return cap(null);
    }).then(function (c) { out.chrome = c.toDataURL("image/png"); return out; }).finally(restore);
  }

  function render() {
    $("stList").innerHTML = list.map(function (src, i) {
      return '<div class="st-item" data-i="' + i + '"><img src="' + full(src) + '" alt="스토리 ' + (i + 1) + '"><b>' + (i + 1) + '</b><div><button type="button" data-a="l">←</button><button type="button" data-a="r">→</button><button type="button" data-a="x">✕</button></div></div>';
    }).join("") || '<p class="hint">아직 담은 스토리가 없어요.</p>';
    $("stPlay").disabled = list.length < 2;
  }
  $("stAdd").onclick = function () {
    var b = this, el = $("story"); b.disabled = true; $("stMsg").textContent = "담는 중...";
    document.fonts.ready.then(function () { return capLayers(el); })
      .then(function (o) { list.push(o); persist(); render(); $("stMsg").textContent = list.length + "번 스토리로 담았어요."; })
      .catch(function (e) { console.error(e); $("stMsg").textContent = "담지 못했어요."; })
      .then(function () { b.disabled = false; });
  };
  $("stNew").onclick = function () { window.storyNew(); $("stMsg").textContent = "사진을 비웠어요. '이미지' 탭에서 새 사진을 올려 주세요."; };
  $("stList").onclick = function (e) {
    var b = e.target.closest("[data-a]"); if (!b) return;
    var i = +b.closest(".st-item").dataset.i, a = b.dataset.a, j = a === "l" ? i - 1 : i + 1;
    if (a === "x") list.splice(i, 1);
    else if (j >= 0 && j < list.length) list.splice(j, 0, list.splice(i, 1)[0]);
    persist(); render();
  };

  // ----- 그리기 -----
  // 큐브의 한 면: angle 0 = 정면, +90° = 왼쪽으로 넘어감. 세로 띠로 나눠 원근을 표현
  function face(g, img, angle, push) {
    var W = g.canvas.width, H = g.canvas.height, R = W / 2, D = W * 2.2, N = 240, c = Math.cos(angle), s = Math.sin(angle);
    function pt(u) { var x = u * c - R * s, z = -R * c - u * s + push, k = D / (D + z + R); return { x: R + x * k, k: k }; }
    for (var i = 0; i < N; i++) {
      var u0 = -R + W * i / N, u1 = -R + W * (i + 1) / N, a = pt(u0), b = pt(u1), k = (a.k + b.k) / 2;
      if (b.x <= a.x) continue;   // 뒤를 향한 면
      var x = Math.round(a.x), w = Math.round(b.x) - x, y = (H - H * k) / 2;   // 정수 칸에 그려야 세로 줄이 안 생김
      if (w < 1) continue;
      g.drawImage(img, img.width * i / N, 0, img.width / N, img.height, x, y, w, H * k);
      g.fillStyle = "rgba(0,0,0," + (Math.abs(s) * 0.45).toFixed(3) + ")"; g.fillRect(x, y, w, H * k);
    }
  }
  function draw(g, imgs, o, t) {
    var W = g.canvas.width, H = g.canvas.height, MOVE = o.move, step = o.hold + MOVE;
    var i = Math.min(imgs.length - 1, Math.floor(t / step)), p = i < imgs.length - 1 ? Math.max(0, (t - i * step - o.hold) / MOVE) : 0;
    p = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    var A = imgs[i], B = imgs[i + 1];
    g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
    if (p <= 0) return g.drawImage(A.full, 0, 0, W, H);
    if (o.cube) {
      var a = p * Math.PI / 2, push = W / 2 * (Math.cos(a) + Math.sin(a) - 1);
      face(g, A.full, a, push); face(g, B.full, a - Math.PI / 2, push);
    } else if (A.slide && B.slide && A.chrome && B.chrome) {
      // 사진만 밀려 나가고, 상단바·입력창은 제자리에서 바뀜
      g.drawImage(A.slide, -p * W, 0, W, H); g.drawImage(B.slide, (1 - p) * W, 0, W, H);
      g.globalAlpha = 1 - p; g.drawImage(A.chrome, 0, 0, W, H);
      g.globalAlpha = p; g.drawImage(B.chrome, 0, 0, W, H); g.globalAlpha = 1;
    } else { g.drawImage(A.full, -p * W, 0, W, H); g.drawImage(B.full, (1 - p) * W, 0, W, H); }
  }

  // ----- MP4 저장 -----
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error("load")); }; document.head.appendChild(s); }); }
  function encode(cv, frame, total, onP, alive) {
    if (!window.VideoEncoder) return Promise.reject(new Error("unsupported"));
    var cfg = { codec: "avc1.640033", width: cv.width, height: cv.height, bitrate: 16000000, framerate: FPS, avc: { format: "avc" } };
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
              frame(i / FPS);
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

  function open(imgs) {
    var box = document.createElement("div"); box.className = "st-an";
    var opt = function (k, items) { return '<div class="st-row" data-k="' + k + '">' + items.map(function (v, i) { return '<button type="button" data-v="' + v[1] + '"' + (v[2] ? ' class="on"' : "") + ">" + v[0] + "</button>"; }).join("") + "</div>"; };
    box.innerHTML = '<div class="st-box"><canvas></canvas>' + opt("cube", [["큐브", 1, 1], ["슬라이드", 0]]) + opt("move", [["0.5초", 0.5], ["1초", 1], ["2초", 2, 1]]) + opt("hold", [["1초", 1], ["2초", 2, 1], ["3초", 3]]) +
      '<p class="st-info"></p><div class="st-row"><button type="button" class="st-close">닫기</button><button type="button" class="st-re">다시 보기</button><button type="button" class="st-save">영상 저장</button></div></div>';
    document.body.appendChild(box);
    var q = function (s) { return box.querySelector(s); }, cv = q("canvas"), g = cv.getContext("2d"), o = { cube: 1, hold: 2, move: 2 }, raf, alive = true, total;
    cv.width = 1080; cv.height = Math.round(1080 * imgs[0].full.height / imgs[0].full.width / 2) * 2;
    var frame = function (t) { draw(g, imgs, o, t); };
    function lock(on) { [].forEach.call(box.querySelectorAll("button:not(.st-close)"), function (b) { b.disabled = on; }); }
    function play() {
      cancelAnimationFrame(raf); total = imgs.length * o.hold + (imgs.length - 1) * o.move;
      q(".st-info").textContent = "영상 길이 " + total.toFixed(1) + "초";
      var t0; raf = requestAnimationFrame(function step(now) { t0 = t0 || now; var t = (now - t0) / 1000; frame(Math.min(t, total)); if (t < total) raf = requestAnimationFrame(step); });
    }
    box.onclick = function (e) { var b = e.target.closest("[data-v]"); if (!b) return; o[b.parentNode.dataset.k] = +b.dataset.v; [].forEach.call(b.parentNode.children, function (c) { c.classList.toggle("on", c === b); }); play(); };
    q(".st-close").onclick = function () { alive = false; cancelAnimationFrame(raf); box.remove(); };
    q(".st-re").onclick = play;
    q(".st-save").onclick = function () {
      cancelAnimationFrame(raf); lock(true);
      encode(cv, frame, total, function (p) { q(".st-info").textContent = "영상 만드는 중... " + Math.floor(p * 100) + "%"; }, function () { return alive; })
        .then(function (bl) { var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "instagram-story-anim-" + Date.now() + ".mp4"; document.body.appendChild(a); a.click(); a.remove(); q(".st-info").textContent = "저장 완료!"; })
        .catch(function (e) { console.error(e); q(".st-info").textContent = "저장에 실패했어요. 최신 크롬이나 사파리에서 시도해 주세요."; })
        .then(function () { lock(false); });
    };
    play();
  }
  $("stPlay").onclick = function () {
    var load = function (src) { var im = new Image(); im.src = src; return im.decode().then(function () { return im; }); };
    Promise.all(list.map(function (src) {
      var o = typeof src === "string" ? { full: src } : src, keys = Object.keys(o);
      return Promise.all(keys.map(function (k) { return load(o[k]); })).then(function (arr) { var r = {}; keys.forEach(function (k, j) { r[k] = arr[j]; }); return r; });
    })).then(open);
  };

  render();
  db("readonly", function (s) { return s.get("list"); }).then(function (v) { if (v) { list = v.concat(list); render(); } }).catch(function () {});
})();
