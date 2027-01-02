/* 스토리 목록 + 넘기기 애니메이션(MP4): 스토리마다 머무는 시간, 다음 스토리까지 넘김 시간을 따로 정함 */
(function () {
  var $ = function (i) { return document.getElementById(i); }, FPS = 30, list = [];
  var MUXER = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js";

  // ----- 저장소(사진이 커서 IndexedDB 사용) -----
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
  // 예전 형식(문자열 한 장)도 새 형식으로 맞춤
  function normalize(x) { return typeof x === "string" ? { full: x, hold: 11, gap: 2 } : Object.assign({ hold: 11, gap: 1 }, x); }
  function full(x) { return typeof x === "string" ? x : x.full; }

  // 한 번 담을 때 저장: full(큐브·전체), slide(사진만), chrome(상단바·입력창, 막대 제외), bars(막대 위치·상태: 막대는 따로 그려서 차오르게 함)
  function capLayers(el) {
    var fr = $("frame"), frBg = fr.style.background, W = el.classList.contains("wide") ? 3840 : 2160, s = W / el.offsetWidth, sets = [], out = {};
    var R = el.getBoundingClientRect(), k = W / R.width;
    out.bars = {
      list: [].map.call($("bars").children, function (sp) {
        var b = sp.getBoundingClientRect(), i = sp.firstElementChild, cs = getComputedStyle(sp), fb = i ? parseFloat(i.style.width) / 100 : 0;
        return { x: (b.left - R.left) * k, y: (b.top - R.top) * k, w: b.width * k, h: b.height * k, r: parseFloat(cs.borderTopLeftRadius) * k,
          t: cs.backgroundColor, f: i ? getComputedStyle(i).backgroundColor : "#fff", fw: isNaN(fb) ? 0 : Math.max(0, Math.min(1, fb)) };
      })
    };
    out.bars.cur = out.bars.list.findIndex(function (b) { return b.fw < 1; });   // 지금 차오르는 막대
    function hide(list) { list.forEach(function (n) { if (n) { sets.push([n, n.style.visibility]); n.style.visibility = "hidden"; } }); }
    function restore() { sets.forEach(function (p) { p[0].style.visibility = p[1]; }); sets = []; fr.style.background = frBg; }
    var cap = function (bg) { return IGImg.capture(el, { scale: s, backgroundColor: bg, logging: false }); };
    hide([$("bars")]);
    return cap("#000").then(function (c) {
      out.full = c.toDataURL("image/jpeg", 0.95);
      hide([el.querySelector(".head"), el.querySelector(".foot")].concat([].slice.call(el.querySelectorAll(".scrim"))));
      return cap("#000");
    }).then(function (c) {
      out.slide = c.toDataURL("image/jpeg", 0.95); restore();
      hide([$("photo"), $("empty"), $("bars")]); fr.style.background = "none";   // 막대는 restore 뒤 다시 숨김
      return cap(null);
    }).then(function (c) { out.chrome = c.toDataURL("image/png"); return out; }).finally(restore);
  }

  function render() {
    $("stList").innerHTML = list.map(function (it, i) {
      // 머무름: 직접 입력(기본 11초). 이 시간 동안 막대가 0에서 끝까지 차오름
      return '<div class="st-item pf-card" data-i="' + i + '"><div class="pf-hd"><img src="' + full(it) + '" alt=""><b>스토리 ' + (i + 1) + '</b></div>' +
        '<div class="pf-ops"><button type="button" data-a="l">↑</button><button type="button" data-a="r">↓</button><button type="button" class="x" data-a="x">✕ 삭제</button></div>' +
        '<label>머무는 시간(초)<input type="text" inputmode="decimal" autocomplete="off" data-nokeep data-f="hold" value="' + it.hold + '"></label>' +
        (i < list.length - 1 ? '<label>넘기는 시간(초)<input type="text" inputmode="decimal" autocomplete="off" data-nokeep data-f="gap" value="' + it.gap + '"></label>' : "") + "</div>";
    }).join("") || '<p class="hint">아직 담은 스토리가 없어요.</p>';
    $("stPlay").disabled = list.length < 2;
  }
  $("stAdd").onclick = function () {
    var b = this, el = $("story"); b.disabled = true; $("stMsg").textContent = "담는 중...";
    document.fonts.ready.then(function () { return capLayers(el); })
      .then(function (o) { list.push(normalize(o)); persist(); render(); $("stMsg").textContent = list.length + "번 스토리로 담았어요."; })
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
  $("stList").onchange = function (e) {
    var f = e.target.dataset.f; if (!f) return;
    var v = parseFloat(e.target.value); v = f === "hold" ? Math.max(1, Math.min(30, v || 11)) : Math.max(0.1, Math.min(5, v || 1));
    list[+e.target.closest(".st-item").dataset.i][f] = v; persist(); render();
  };

  // ----- 그리기 -----
  // 큐브의 한 면: angle 0 = 정면, +90° = 왼쪽으로 넘어감. 세로 띠로 나눠 원근을 표현
  function proj(W, u, angle, push) {
    var R = W / 2, D = W * 2.2, c = Math.cos(angle), s = Math.sin(angle);
    var x = u * c - R * s, z = -R * c - u * s + push, k = D / (D + z + R);
    return { x: R + x * k, k: k };
  }
  // 큐브가 화면 밖으로 튀어나가 머리 아이콘이 잘리지 않도록 가로 기준으로 살짝 줄임
  function cubeFit(W, a, push) {
    var R = W / 2, ext = 0;
    [a, a - Math.PI / 2].forEach(function (ang) { [-R, R].forEach(function (u) { ext = Math.max(ext, Math.abs(proj(W, u, ang, push).x - R)); }); });
    return ext > W * 0.5 ? W * 0.5 / ext : 1;
  }
  function face(g, img, angle, push) {
    var W = g.canvas.width, H = g.canvas.height, R = W / 2, N = 240, s = Math.sin(angle);
    function pt(u) { var q = proj(W, u, angle, push); return { x: q.x, k: q.k }; }
    for (var i = 0; i < N; i++) {
      var u0 = -R + W * i / N, u1 = -R + W * (i + 1) / N, a = pt(u0), b = pt(u1), k = (a.k + b.k) / 2;
      if (b.x <= a.x) continue;
      var x = Math.round(a.x), w = Math.round(b.x) - x, y = (H - H * k) / 2;
      if (w < 1) continue;
      g.drawImage(img, img.width * i / N, 0, img.width / N, img.height, x, y, w, H * k);
      g.fillStyle = "rgba(0,0,0," + (Math.abs(s) * 0.45).toFixed(3) + ")"; g.fillRect(x, y, w, H * k);
    }
  }
  function rr(g, x, y, w, h, r) {
    if (w <= 0) return; g.beginPath();
    if (g.roundRect) g.roundRect(x, y, w, h, Math.min(r, h / 2)); else g.rect(x, y, w, h);
    g.fill();
  }
  // 막대: frac이 있으면 지금 차오르는 막대를 그 비율만큼 채움(null이면 저장된 모습 그대로)
  function drawBars(g, bars, frac) {
    bars.list.forEach(function (b, k) {
      var fw = k === bars.cur ? (frac != null ? frac : 0) : b.fw;   // 진행률과 상관없이 0%에서 시작
      g.fillStyle = b.t; rr(g, b.x, b.y, b.w, b.h, b.r);
      g.fillStyle = b.f; rr(g, b.x, b.y, b.w * fw, b.h, b.r);
    });
  }
  function drawChrome(g, X, frac) {
    g.drawImage(X.chrome, 0, 0, g.canvas.width, g.canvas.height);
    drawBars(g, X.bars, frac);
  }
  // 각 스토리가 시작하는 시각과 전체 길이
  function timeline(imgs, fx) {
    var starts = [], t = 0;
    imgs.forEach(function (m, i) { starts.push(t); t += m.hold + (fx && i < imgs.length - 1 ? m.gap : 0); });   // 슬라이드는 전환 시간 없이 바로 넘어감
    return { starts: starts, total: t };
  }
  function draw(g, imgs, o, t) {
    shot(g, imgs, o, t);
    /* 터치 표시(기본 꺼짐): 다음 스토리로 넘어갈 때 오른쪽을 누름. 큐브·밀기는 옆으로 밂 */
    if (window.TOUCH) { var z = g.canvas.width / 393, w = g.canvas.width, h = g.canvas.height; o.T.starts.forEach(function (at, i) { if (!i) return; var gap = imgs[i - 1].gap; if (o.fx === 1 || o.fx === 2) TOUCH.swipe(g, gap > 0 ? (t - at + gap) / gap : 0, w, h, 0, 1, z); else TOUCH.hit(g, t, o.fx === 3 ? at - gap : at, w * .84, h * .55, z); }); }
  }
  function shot(g, imgs, o, t) {
    var W = g.canvas.width, H = g.canvas.height, T = o.T, n = imgs.length, i = 0;
    while (i < n - 1 && t >= T.starts[i + 1]) i++;
    var A = imgs[i], B = imgs[i + 1], holdEnd = T.starts[i] + A.hold, p = 0;
    if (B && t > holdEnd && A.gap > 0) p = Math.min(1, (t - holdEnd) / A.gap);
    p = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    var local = Math.max(0, Math.min(1, (t - T.starts[i]) / A.hold));
    g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
    var slide = A.slide && A.chrome && A.bars && (!B || (B.slide && B.chrome && B.bars));
    if (o.fx === 2 || o.fx === 3) {   // 슬라이드(밀기) · 페이드: 막대는 화면 위에 고정
      if (p <= 0 || !B) { g.drawImage(A.full, 0, 0, W, H); return A.bars && drawBars(g, A.bars, local); }
      if (o.fx === 2) { var x = p * W; g.drawImage(A.full, -x, 0, W, H); g.drawImage(B.full, W - x, 0, W, H); }
      else { g.globalAlpha = 1 - p; g.drawImage(A.full, 0, 0, W, H); g.globalAlpha = p; g.drawImage(B.full, 0, 0, W, H); g.globalAlpha = 1; }
      if (A.bars && B.bars) { g.globalAlpha = 1 - p; drawBars(g, A.bars, 1); g.globalAlpha = p; drawBars(g, B.bars, null); g.globalAlpha = 1; }
      return;
    }
    if (o.fx === 1) {   // 큐브: 면은 입체로 돌고, 막대는 화면 위에 평면으로 고정
      if (p <= 0) { g.drawImage(A.full, 0, 0, W, H); return A.bars && drawBars(g, A.bars, local); }
      var a = p * Math.PI / 2, push = W / 2 * (Math.cos(a) + Math.sin(a) - 1), f = cubeFit(W, a, push);
      g.save(); g.translate(W / 2, 0); g.scale(f, f); g.translate(-W / 2, 0);
      face(g, A.full, a, push); face(g, B.full, a - Math.PI / 2, push);
      g.restore();
      if (A.bars && B.bars) { g.globalAlpha = 1 - p; drawBars(g, A.bars, 1); g.globalAlpha = p; drawBars(g, B.bars, null); g.globalAlpha = 1; }
      return;
    }
    // 슬라이드: 효과·페이드 없이 한 장씩 바로 전환
    if (!slide) return g.drawImage(A.full, 0, 0, W, H);   // 예전 저장본
    g.drawImage(A.slide, 0, 0, W, H); drawChrome(g, A, local);
  }

  // ----- MP4 저장 -----
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error("load")); }; document.head.appendChild(s); }); }
  function encode(cv, frame, total, onP, alive) {
    if (!window.VideoEncoder) return Promise.reject(new Error("unsupported"));
    var cfg = { codec: "avc1.640033", width: cv.width, height: cv.height, bitrate: 40000000, framerate: FPS, avc: { format: "avc" } };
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
    box.innerHTML = '<div class="st-box"><canvas></canvas>' +
      '<div class="st-row" data-k="fx"><button type="button" data-v="1" class="on">큐브</button><button type="button" data-v="2">슬라이드</button><button type="button" data-v="3">페이드</button><button type="button" data-v="0">없음</button></div>' +
      '<p class="st-info"></p><div class="st-row"><button type="button" class="st-close">닫기</button><button type="button" class="st-re">다시 보기</button><button type="button" class="st-save">영상 저장</button></div></div>';
    document.body.appendChild(box);
    var q = function (s) { return box.querySelector(s); }, cv = q("canvas"), g = cv.getContext("2d"), o = { fx: 1 }, raf, alive = true, total;
    cv.width = 2160; cv.height = Math.round(2160 * imgs[0].full.height / imgs[0].full.width / 2) * 2;
    var frame = function (t) { draw(g, imgs, o, t); };
    function lock(on) { [].forEach.call(box.querySelectorAll("button:not(.st-close)"), function (b) { b.disabled = on; }); }
    function play() {
      cancelAnimationFrame(raf); o.T = timeline(imgs, o.fx); total = o.T.total;
      q(".st-info").textContent = "영상 길이 " + total.toFixed(1) + "초";
      var t0; raf = requestAnimationFrame(function step(now) { t0 = t0 || now; var t = (now - t0) / 1000; frame(Math.min(t, total)); if (t < total) raf = requestAnimationFrame(step); });
    }
    box.onclick = function (e) { var b = e.target.closest("[data-v]"); if (!b) return; o.fx = +b.dataset.v; [].forEach.call(b.parentNode.children, function (c) { c.classList.toggle("on", c === b); }); play(); };
    q(".st-close").onclick = function () { alive = false; cancelAnimationFrame(raf); box.remove(); };
    q(".st-re").onclick = play;
    q(".st-save").onclick = function () {
      cancelAnimationFrame(raf); lock(true);
      encode(cv, frame, total, function (p) { q(".st-info").textContent = "영상 만드는 중... " + Math.floor(p * 100) + "%"; }, function () { return alive; })
        .then(function (bl) { var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "instagram-story-anim-" + Date.now() + ".mp4"; document.body.appendChild(a); a.spvDone=1;a.click(); a.remove(); q(".st-info").textContent = "저장 완료!"; })
        .catch(function (e) { console.error(e); q(".st-info").textContent = "저장에 실패했어요. 최신 크롬이나 사파리에서 시도해 주세요."; })
        .then(function () { lock(false); });
    };
    play();
  }
  // 기본 탭: 지금 화면에서 현재 막대만 0%부터 끝까지 차오르는 영상
  $("barSave").onclick = function () {
    var b = this, msg = $("barMsg"), sec = 11;   // 길이는 11초 고정
    b.disabled = true; msg.textContent = "준비 중...";
    document.fonts.ready.then(function () { return capLayers($("story")); }).then(function (o) {
      var im = new Image(); im.src = o.full;
      return im.decode().then(function () {
        var cv = document.createElement("canvas"), g = cv.getContext("2d");
        cv.width = im.width - im.width % 2; cv.height = im.height - im.height % 2;
        o.bars.cur = Math.max(0, Math.min(o.bars.list.length, +$("iCur").value || 1) - 1);
        var n = Math.ceil(sec * FPS);
        previewBar(cv, function (t) { g.drawImage(im, 0, 0); drawBars(g, o.bars, Math.min(1, t * FPS / (n - 1))); }, sec);
        msg.textContent = "";
      });
    }).catch(function (e) { console.error(e); msg.textContent = "미리보기를 만들지 못했어요."; })
      .then(function () { b.disabled = false; });
  };
  // 미리보기 창에서 확인한 뒤 "영상 저장"을 눌러야 저장됨
  function previewBar(cv, frame, total, name) {
    var box = document.createElement("div"); box.className = "st-an";
    box.innerHTML = '<div class="st-box"><p class="st-info"></p><div class="st-row"><button type="button" class="st-close">닫기</button><button type="button" class="st-re">다시 보기</button><button type="button" class="st-save">영상 저장</button></div></div>';
    var q = function (s) { return box.querySelector(s); }, raf, alive = true, info = q(".st-info");
    q(".st-box").insertBefore(cv, info); document.body.appendChild(box);
    function play() {
      cancelAnimationFrame(raf); info.textContent = "영상 길이 " + total.toFixed(1) + "초";
      var t0; raf = requestAnimationFrame(function step(now) { t0 = t0 || now; var t = (now - t0) / 1000; frame(Math.min(t, total)); if (t < total) raf = requestAnimationFrame(step); });
    }
    function lock(on) { q(".st-re").disabled = q(".st-save").disabled = on; }
    q(".st-close").onclick = function () { alive = false; cancelAnimationFrame(raf); box.remove(); };
    q(".st-re").onclick = play;
    q(".st-save").onclick = function () {
      cancelAnimationFrame(raf); lock(true);
      encode(cv, frame, total, function (p) { info.textContent = "영상 만드는 중... " + Math.floor(p * 100) + "%"; }, function () { return alive; })
        .then(function (bl) { var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = (name || "instagram-story-bar-") + Date.now() + ".mp4"; document.body.appendChild(a); a.spvDone=1;a.click(); a.remove(); info.textContent = "저장 완료!"; })
        .catch(function (e) { console.error(e); info.textContent = "저장에 실패했어요. 최신 크롬이나 사파리에서 시도해 주세요."; })
        .then(function () { lock(false); });
    };
    play();
  }
  /* 16:9 댓글 영상: 스토리만 먼저 보이고 조금 뒤 댓글이 뿅 올라옴(9:16 은 view/p/insta-story.js) */
  function cmtShot() {
    var el = $("story"), cmt = $("vCmt"), R = el.getBoundingClientRect(), s = 1920 / R.width;
    function box(n) { var r = n.getBoundingClientRect(); return { x: (r.left - R.left) * s, y: (r.top - R.top) * s, w: r.width * s, h: r.height * s }; }
    var av = box($("vCav")), bub = box($("vCtx")), cs = getComputedStyle($("vCtx")), pad = parseFloat(cs.paddingLeft) * s,
      font = cs.fontWeight + " " + parseFloat(cs.fontSize) * s + "px " + cs.fontFamily, space = (parseFloat(cs.letterSpacing) || 0) * s,
      text = $("vCtx").textContent, src = $("vCav").querySelector("img"), face = new Image();
    if (src) face.src = src.src;
    cmt.style.visibility = "hidden";
    return Promise.all([IGImg.capture(el, { scale: 1920 / el.offsetWidth, backgroundColor: null, logging: false }), src ? face.decode().catch(function () {}) : 0]).then(function (r) {
      var base = r[0], cv = document.createElement("canvas"), g = cv.getContext("2d");
      cv.width = 1920; cv.height = 1080;
      function draw(t) {
        g.fillStyle = "#000"; g.fillRect(0, 0, 1920, 1080); g.drawImage(base, 0, 0, 1920, 1080);
        var e = t - 1.3; if (e < 0) return;
        var x = Math.max(0, Math.min(1, e / .45)) - 1, b = 1 + 2.4 * x * x * x + 1.4 * x * x, z = .55 + .45 * b, oy = bub.y + bub.h;
        g.save(); g.globalAlpha = Math.min(1, e / .16);
        g.translate(av.x, oy + (bub.h / 2) * (1 - b)); g.scale(z, z); g.translate(-av.x, -oy);
        g.save(); g.beginPath(); g.arc(av.x + av.w / 2, av.y + av.h / 2, av.w / 2, 0, 7); g.clip();
        g.fillStyle = "#8d8d8d"; g.fillRect(av.x, av.y, av.w, av.h);
        if (face.naturalWidth) g.drawImage(face, av.x, av.y, av.w, av.h);
        g.restore();
        g.fillStyle = "rgba(244,244,240,.95)"; g.beginPath(); g.roundRect(bub.x, bub.y, bub.w, bub.h, bub.h / 2); g.fill();
        g.font = font; if ("letterSpacing" in g) g.letterSpacing = space + "px"; g.fillStyle = "#111"; g.textBaseline = "middle";
        var s2 = text, max = bub.w - pad * 2 + 2;
        if (g.measureText(s2).width > max) { var a = Array.from(s2); while (a.length && g.measureText(a.join("") + "…").width > max) a.pop(); s2 = a.join("") + "…"; }
        g.fillText(s2, bub.x + pad, bub.y + bub.h / 2);
        g.restore();
      }
      return { cv: cv, draw: draw };
    }).finally(function () { cmt.style.visibility = ""; });
  }
  $("cmtFilm").addEventListener("click", function () {
    if ($("iRatio").value !== "16:9") return;   // 9:16 은 view.js 가 처리
    if (!$("iCmt").checked) return alert("'댓글 표시'를 켜 주세요.");
    if (!$("iCtx").value.trim()) return alert("댓글 내용을 적어 주세요.");
    var b = this; b.disabled = true;
    document.fonts.ready.then(cmtShot).then(function (o) { previewBar(o.cv, o.draw, 4.5, "instagram-story-comment-"); })
      .catch(function (e) { console.error(e); alert("미리보기를 만들지 못했어요."); }).then(function () { b.disabled = false; });
  });
  $("stPlay").onclick = function () {
    var loadImg = function (src) { var im = new Image(); im.src = src; return im.decode().then(function () { return im; }); };
    Promise.all(list.map(function (it) {
      var keys = ["full", "slide", "chrome"].filter(function (k) { return it[k]; });
      return Promise.all(keys.map(function (k) { return loadImg(it[k]); })).then(function (arr) {
        var r = { hold: it.hold, gap: it.gap, bars: it.bars };
        keys.forEach(function (k, j) { r[k] = arr[j]; }); return r;
      });
    })).then(open);
  };

  render();
  db("readonly", function (s) { return s.get("list"); }).then(function (v) { if (v) { list = v.map(normalize).concat(list); render(); } }).catch(function () {});
})();
