/* 틴더 애니메이션: 저장해 둔 화면들을 순서대로 스와이프해 9:16 영상(MP4)으로 저장 */
(function () {
  var $ = function (i) { return document.getElementById(i); }, FPS = 60, W = 1080, H = 1920;
  var MUXER = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js";
  var SPEEDS = [["느리게", 1.35], ["보통", 1], ["빠르게", 0.75]];
  var cfg = { speed: 1, tail: 1 };
  var screens = [], swipes = [];                       // 화면 n개, 사이 스와이프 n-1개 {dir, wait}
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error("load")); }; document.head.appendChild(s); }); }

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


  // ----- 움직임: 살짝 당기고 → 손을 떼는 순간 가속해서 샥 날아감 (FPS 기준 프레임) -----
  function simulate() {
    var fr = [], n = screens.length, ease3 = function (u) { return 1 - Math.pow(1 - u, 3); };
    function idle(k, sec) { for (var i = Math.round(sec * FPS); i > 0; i--) fr.push({ k: k, x: 0, y: 0, r: 0, o: 1 }); }
    for (var k = 0; k < n - 1; k++) {
      idle(k, swipes[k].wait);
      var dir = swipes[k].dir, i, nd = Math.round(0.2 * FPS), x = 0, y = 0;
      for (i = 1; i <= nd; i++) {                       // 0.2초: 손가락으로 살짝 당김 (끝에서 속도 0으로 부드럽게 멈춤)
        var e = ease3(i / nd); x = dir * 0.22 * W * e; y = 0.015 * W * e;
        fr.push({ k: k, x: x, y: y, r: clamp(x / (W * 0.5) * 15, -20, 20), o: 1 });
      }
      var x0 = x, y0 = y, nf = Math.round(0.6 * FPS), endX = dir * W * 1.15;
      for (i = 1; i <= nf; i++) {                       // 0.6초: 처음엔 느리고 점점 가속해서 화면 밖으로 (속도가 끊기지 않게)
        var u = i / nf, g = Math.pow(u, 2.2);
        x = x0 + (endX - x0) * g; y = y0 + 0.03 * W * u;
        var o = u > 0.7 ? 1 - (u - 0.7) / 0.3 : 1;     // 끝 30%에서만 서서히 사라짐
        fr.push({ k: k, x: x, y: y, r: clamp(x / (W * 0.5) * 15, -40, 40), o: o });
      }
    }
    idle(n - 1, cfg.tail);
    // 속도 설정: 프레임을 늘리거나 줄여서 전체 움직임을 느리게/빠르게
    var out = [], ts = cfg.speed, m = Math.round(fr.length * ts);
    for (var j = 0; j < m; j++) out.push(fr[Math.min(fr.length - 1, Math.round(j / ts))]);
    return out;
  }

  // ----- 그리기: 카드는 화면 전체(9:16), 모서리 각짐 -----
  function stampBox(g, text, color, right, o, deg) {
    var fs = 0.12 * W;
    g.font = "900 " + fs + 'px Pretendard,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
    var tw = g.measureText(text).width, bw = tw + 2 * 0.5 * fs, bh = 1.3 * fs, bd = 0.14 * fs;
    var bx = right ? W * 0.94 - bw : W * 0.06, by = H * 0.08;
    g.save(); g.globalAlpha *= o; g.translate(bx + bw / 2, by + bh / 2); g.rotate(deg * Math.PI / 180); g.scale(0.7 + 0.3 * o, 0.7 + 0.3 * o);
    g.strokeStyle = color; g.fillStyle = color; g.lineWidth = bd;
    g.strokeRect(-bw / 2 + bd / 2, -bh / 2 + bd / 2, bw - bd, bh - bd);
    g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 0, 0.04 * fs); g.restore();
  }
  function drawFrame(g, imgs, f) {
    var k = f.k, p = clamp(Math.abs(f.x) / (W * 0.5), 0, 1);
    g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
    for (var i = 2; i >= 1; i--) {                      // 뒤 카드: 앞 카드가 비켜날수록 커지며 앞으로 나옴
      var im = imgs[k + i]; if (!im) continue;
      var s0 = 1 - i * 0.06, s1 = 1 - (i - 1) * 0.06, t0 = i * 0.022 * H, t1 = (i - 1) * 0.022 * H;
      var s = s0 + (s1 - s0) * p, ty = t0 + (t1 - t0) * p;
      g.save(); g.translate(W / 2, H / 2 + ty); g.scale(s, s); g.drawImage(im, -W / 2, -H / 2, W, H); g.restore();
    }
    var top = imgs[k], px = W / 2, py = H * 1.2;      // 회전축: 카드 아래쪽 한 점
    g.save(); g.translate(px, py); g.translate(f.x, f.y); g.rotate(f.r * Math.PI / 180); g.translate(-px, -py);
    g.globalAlpha = f.o; g.drawImage(top, 0, 0, W, H);
    var so = clamp((Math.abs(f.x) - W * 0.03) / (W * 0.3), 0, 1);
    if (so > 0 && f.x > 0) stampBox(g, "LIKE", "#3ad99a", false, so, -17);
    if (so > 0 && f.x < 0) stampBox(g, "NOPE", "#ff4a5f", true, so, 17);
    g.restore();
  }

  // ----- 화면 저장: 현재 편집 내용을 그대로 한 장으로 찍어 둠 -----
  function snap() {
    var p = $("post"), o = p.style.transform; p.style.transform = "none"; document.body.classList.add("sw-save");
    var done = function () { document.body.classList.remove("sw-save"); p.style.transform = o; };
    return html2canvas(p, { scale: W / 1118, backgroundColor: null, useCORS: true, logging: false }).then(function (c) {
      done(); var out = document.createElement("canvas"); out.width = W; out.height = H;
      out.getContext("2d").drawImage(c, 0, 0, W, H); return out;
    }, function (e) { done(); throw e; });
  }
  function capState(st) {
    var saved = window.tdState.get();
    window.tdState.set(st);
    return new Promise(function (r) { setTimeout(r, 90); }).then(function () {
      if (!st.img) return;
      var i = new Image(); i.src = st.img; return i.decode().catch(function () {});
    }).then(function () { return document.fonts && document.fonts.ready; })
      .then(snap).then(function (c) { window.tdState.set(saved); return c; }, function (e) { window.tdState.set(saved); throw e; });
  }

  // ----- 편집 탭: 화면 목록과 스와이프 설정 -----
  var st = document.createElement("style");
  st.textContent = ".an-card{border:1px solid #e9eaee;border-radius:14px;padding:10px;margin-bottom:6px}.an-head{display:flex;gap:8px;align-items:center;margin-bottom:8px}.an-head b{flex:none;width:22px;text-align:center;font-size:13px;color:#8a8f98}.an-head input{flex:1;min-width:0;height:40px!important;margin:0!important;padding:0 10px!important;font-size:15px!important}.an-btns{display:flex;flex-wrap:wrap;gap:6px}.an-btns button,.an-gap button{height:36px;padding:0 10px;border-radius:10px;background:#f2f3f5;font-size:13px;font-weight:700}.an-btns .x{color:#e8457a}.an-gap{display:flex;gap:6px;align-items:center;margin:2px 0 8px 22px;font-size:13px;color:#6b717b}.editor .an-gap select,.editor .an-gap input{flex:1;min-width:0;height:40px!important;margin:0!important;padding:0 8px!important;font-size:14px!important;width:auto!important}.editor .an-gap input{flex:0 0 66px!important}.an-add{width:100%;height:44px;border-radius:12px;background:#f2f3f5;font-weight:700;font-size:14px;margin-bottom:12px}.an-sum{font-size:12px;color:#8a8f98;margin:2px 0 12px}.an-go{width:100%;height:50px;border-radius:12px;background:#e8457a;color:#fff;font-weight:700;font-size:15px;margin-top:10px}.an-go:disabled{opacity:.5}.an-tinder .an-speed{margin-top:12px}.an-tinder .an-box canvas{max-height:56vh;width:auto!important;aspect-ratio:9/16}";
  document.head.appendChild(st);
  var css = document.createElement("link"); css.rel = "stylesheet"; css.href = "../kakao/anim.css?v=1"; document.head.appendChild(css);

  function sum() {
    var t = screens.length > 1 ? simulate().length / FPS : 0;
    $("aSum").textContent = screens.length < 2 ? "화면을 2개 이상 저장하면 영상으로 만들 수 있어요." : "화면 " + screens.length + "개 · 스와이프 " + swipes.length + "번 · 영상 길이 약 " + t.toFixed(1) + "초 · 1080×1920";
    $("aOpen").disabled = screens.length < 2;
  }
  function drawList() {
    var L = $("aList"); L.innerHTML = "";
    screens.forEach(function (s, i) {
      var card = document.createElement("div"); card.className = "an-card";
      card.innerHTML = '<div class="an-head"><b>' + (i + 1) + '</b><input type="text" aria-label="' + (i + 1) + '번 화면 이름" value="' + esc(s.name) + '"></div>' +
        '<div class="an-btns"><button type="button" data-a="load">편집</button><button type="button" data-a="over">현재로 덮어쓰기</button><button type="button" data-a="up">↑</button><button type="button" data-a="down">↓</button><button type="button" data-a="del" class="x">삭제</button></div>';
      card.querySelector("input").oninput = function () { s.name = this.value; };
      [].forEach.call(card.querySelectorAll("button"), function (b) {
        b.onclick = function () {
          var a = b.dataset.a;
          if (a === "load") { window.tdState.set(s.st); }
          if (a === "over") { s.st = window.tdState.get(); s.img = null; drawList(); }
          if (a === "up" && i > 0) { screens.splice(i - 1, 0, screens.splice(i, 1)[0]); s.img = s.img; drawList(); }
          if (a === "down" && i < screens.length - 1) { screens.splice(i + 1, 0, screens.splice(i, 1)[0]); drawList(); }
          if (a === "del" && screens.length > 1) { screens.splice(i, 1); swipes.splice(Math.min(i, swipes.length - 1), 1); while (swipes.length > screens.length - 1) swipes.pop(); drawList(); }
        };
      });
      L.appendChild(card);
      if (i < screens.length - 1) {
        var sw = swipes[i], g = document.createElement("div"); g.className = "an-gap";
        g.innerHTML = '<span>↓</span><select aria-label="' + (i + 1) + '번에서 다음 화면으로 넘기는 방향"><option value="1">좋아요 ▶</option><option value="-1">◀ 싫어요</option></select><input type="number" min="0" max="30" step="0.1" aria-label="보여주는 시간(초)"><span>초 보여준 뒤 넘김</span>';
        var sel = g.querySelector("select"), inp = g.querySelector("input");
        sel.value = String(sw.dir); inp.value = sw.wait;
        sel.onchange = function () { sw.dir = +sel.value; sum(); };
        inp.oninput = function () { sw.wait = clamp(+inp.value || 0, 0, 30); sum(); };
        L.appendChild(g);
      }
    });
    sum();
  }
  $("aSpeed").innerHTML = SPEEDS.map(function (v) { return '<option value="' + v[1] + '"' + (v[1] === 1 ? " selected" : "") + ">" + v[0] + "</option>"; }).join("");
  $("aSpeed").onchange = function () { cfg.speed = +this.value; sum(); };
  $("aTail").oninput = function () { cfg.tail = clamp(+this.value || 0, 0, 30); sum(); };
  $("aSave").onclick = function () {
    screens.push({ name: "화면 " + (screens.length + 1), st: window.tdState.get(), img: null });
    if (screens.length > 1) swipes.push({ dir: 1, wait: 0.3 });
    drawList();
  };
  drawList();

  // ----- 미리보기 창 -----
  $("aOpen").onclick = function () {
    var b = this; b.disabled = true;
    var imgs = [], i = 0;
    (function next() {
      if (i >= screens.length) return open(imgs);
      b.textContent = "화면 준비 중... " + (i + 1) + "/" + screens.length;
      var s = screens[i];
      (s.img ? Promise.resolve(s.img) : capState(s.st).then(function (c) { s.img = c; return c; })).then(function (c) { imgs.push(c); i++; next(); })
        .catch(function (e) { console.error(e); alert("화면을 준비하지 못했어요."); b.disabled = false; b.textContent = "애니메이션 미리보기 · 영상 저장"; });
    })();
  };
  function open(imgs) {
    var b = $("aOpen"); b.disabled = false; b.textContent = "애니메이션 미리보기 · 영상 저장";
    var box = document.createElement("div"); box.className = "an an-phone an-tinder";
    box.innerHTML = '<div class="an-box" role="dialog" aria-modal="true" aria-label="애니메이션 미리보기"><canvas width="' + W + '" height="' + H + '"></canvas>' +
      '<div class="an-speed">' + SPEEDS.map(function (v) { return '<button type="button" data-s="' + v[1] + '"' + (v[1] === cfg.speed ? ' class="on"' : "") + ">" + v[0] + "</button>"; }).join("") + "</div>" +
      '<div class="an-info" aria-live="polite"></div><div class="an-acts"><button type="button" class="an-close">닫기</button><button type="button" class="an-replay">다시 보기</button><button type="button" class="an-save">영상 저장</button></div></div>';
    document.body.appendChild(box);
    var q = function (c) { return box.querySelector(c); }, cv = q("canvas"), g = cv.getContext("2d");
    var raf = 0, alive = true, frames = [], total = 0;
    var info = function (t) { q(".an-info").textContent = t; };
    function draw(t) { var idx = clamp(Math.round(t * FPS), 0, frames.length - 1); drawFrame(g, imgs, frames[idx]); }
    function play() {
      cancelAnimationFrame(raf); frames = simulate(); total = frames.length / FPS;
      info("영상 길이 " + total.toFixed(1) + "초 · " + W + "×" + H);
      var t0 = null;
      raf = requestAnimationFrame(function step(now) { if (t0 === null) t0 = now; var t = Math.min((now - t0) / 1000, total); draw(t); if (t < total) raf = requestAnimationFrame(step); });
    }
    function lock(on) { [].forEach.call(box.querySelectorAll("button:not(.an-close)"), function (x) { x.disabled = on; }); }
    function close() { alive = false; cancelAnimationFrame(raf); document.removeEventListener("keydown", key); box.remove(); }
    function key(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", key);
    q(".an-close").onclick = close; q(".an-replay").onclick = play;
    q(".an-speed").onclick = function (e) {
      var x = e.target.closest("[data-s]"); if (!x) return; cfg.speed = +x.dataset.s; $("aSpeed").value = String(cfg.speed);
      [].forEach.call(this.children, function (c) { c.classList.toggle("on", c === x); }); sum(); play();
    };
    q(".an-save").onclick = function () {
      cancelAnimationFrame(raf); lock(true);
      encode(cv, draw, total, function (v) { info("영상 만드는 중... " + Math.floor(v * 100) + "% (창을 닫지 마세요)"); }, function () { return alive; })
        .then(function (bl) {
          if (!alive) return;
          var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "tinder-stories-" + Date.now() + ".mp4";
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000); info("저장 완료!");
        })
        .catch(function (e) { console.error(e); info("저장에 실패했어요. 최신 크롬이나 사파리에서 시도해 주세요."); })
        .then(function () { if (alive) { lock(false); draw(total); } });
    };
    play();
  }
})();
