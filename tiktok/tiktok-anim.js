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

  // ----- 다음 영상 입력칸 (개수 제한 없음) -----
  var next = [];
  var box = document.createElement("div");
  box.className = "tk-anim";
  box.innerHTML = '<div class="tk-hd"><span>애니메이션 · 다음 영상</span></div>' +
    '<label class="tk-row"><span>첫 영상 체류 시간(초)</span><input id="tkHold0" type="number" min="0.5" max="30" step="0.1" value="2"></label>' +
    '<div id="tkNextList"></div><button class="tk-add" id="tkAddNext" type="button">+ 다음 영상 추가</button>';
  function drawEditor() {
    var list = $("tkNextList"); list.innerHTML = "";
    next.forEach(function (n, i) {
      var card = document.createElement("div"); card.className = "tk-card";
      card.innerHTML = '<div class="tk-ch"><b>' + (i + 2) + '번째 영상</b><button type="button">삭제</button></div>';
      card.querySelector("button").onclick = function () { next.splice(i, 1); drawEditor(); };
      var fields = [["hold", "체류 시간(초)", "number"], ["vid", "메인 사진 (비우면 현재 사진)", "file"], ["n", "이름", "text"], ["t", "제목", "text"], ["cp", "캡션", "text"]];
      fields.forEach(function (f) {
        var l = document.createElement("label"), t = document.createElement("span"), inp = document.createElement("input");
        t.textContent = f[1] + (f[2] === "file" && n.vid ? " ✓" : ""); inp.type = f[2];
        if (f[0] === "hold") { inp.min = "0.5"; inp.max = "30"; inp.step = "0.1"; inp.value = n.hold || HOLD; inp.oninput = function () { n.hold = +inp.value || HOLD; }; }
        else if (f[2] === "file") { inp.accept = "image/*"; inp.onchange = function () { rd(this.files[0], function (d) { n.vid = d; t.textContent = f[1] + " ✓"; }); }; }
        else { inp.value = n[f[0]] || ""; inp.oninput = function () { n[f[0]] = inp.value; }; }
        l.appendChild(t); l.appendChild(inp); card.appendChild(l);
      });
      list.appendChild(card);
    });
  }
  // 입력 UI는 편집 패널의 맨 아래(저장 버튼 위)에 붙임
  var acts = document.querySelector(".ps-side .ps-acts");
  var openBtn = document.createElement("button"); openBtn.type = "button"; openBtn.id = "tkAnim"; openBtn.className = "tk-open"; openBtn.textContent = "애니메이션 모드";
  acts.parentNode.insertBefore(box, acts);
  acts.parentNode.insertBefore(openBtn, acts);
  box.querySelector("#tkAddNext").onclick = function () { next.push({ n: "이름", t: "제목...", cp: "캡션..." }); drawEditor(); };
  $("reset").addEventListener("click", function () { next = []; drawEditor(); });

  // ----- 캡처: 영상마다 한 장 + 고정되는 상단/하단 한 장 -----
  function decode(u) { if (!u) return Promise.resolve(); var i = new Image(); i.src = u; return i.decode().catch(function () {}); }
  function capture(fixedOnly) {                    // fixedOnly: 움직이는 부분을 숨기고 투명 배경으로 캡처
    var el = $("snap"), tr = el.style.transform, bg = el.style.background;
    var hide = [].slice.call(el.querySelectorAll(fixedOnly ? MOVING : FIXED));
    el.style.transform = "none";
    if (fixedOnly) el.style.background = "transparent";
    hide.forEach(function (e) { e.style.visibility = "hidden"; });
    var back = function () { el.style.transform = tr; el.style.background = bg; hide.forEach(function (e) { e.style.visibility = ""; }); };
    return html2canvas(el, { scale: W / el.offsetWidth, backgroundColor: null, useCORS: true, logging: false }).then(function (c) { back(); return c; }, function (e) { back(); throw e; });
  }
  function snap() {
    var pages = [];
    var page = function (hold) { return capture(false).then(function (c) { pages.push({ img: c, hold: hold }); }); };
    var hold0 = +$("tkHold0").value || HOLD;
    var chain = page(hold0);
    next.forEach(function (n) {
      chain = chain.then(function () {
        var s = {}; if (n.n !== undefined) s.n = n.n; if (n.t !== undefined) s.t = n.t; if (n.cp !== undefined) s.cp = n.cp;
        if (n.vid) s.vid = n.vid;
        return window.TikState.with(s, function () { return decode(n.vid).then(function () { return page(n.hold || HOLD); }); });
      });
    });
    return chain.then(function () { return capture(true); }).then(function (fixed) { return { pages: pages, fixed: fixed, H: H }; });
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
  st.textContent = ".tk-open{display:block;width:100%;height:52px;margin:16px 0 0;border:0;border-radius:14px;background:var(--pk,#e8457a);color:#fff;font:inherit;font-size:15px;font-weight:700;cursor:pointer}" +
    ".tk-open:disabled{opacity:.6}" +
    ".tk-anim{margin-top:16px;border-top:1px solid #e9eaee;padding-top:14px}" +
    ".tk-hd{font-size:14px;font-weight:700;margin-bottom:10px}" +
    ".tk-row{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:0 0 12px;font-size:14px;font-weight:500}" +
    ".tk-row input{flex:0 0 40%;width:40%;height:44px;padding:0 14px;font-size:16px;border:1px solid #e9eaee;border-radius:12px}" +
    ".tk-add{width:100%;height:44px;border:1px solid #e9eaee;border-radius:12px;background:#f5f5f7;color:#333;font:inherit;font-size:14px;font-weight:600;margin:0 0 12px;cursor:pointer}" +
    ".tk-card{border:1px solid #e9eaee;border-radius:14px;padding:12px;margin-bottom:10px}" +
    ".tk-ch{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}" +
    ".tk-ch button{border:0;border-radius:10px;background:#f2f3f5;padding:6px 12px;font:inherit;font-size:13px;font-weight:600;cursor:pointer}" +
    ".tk-card label{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 8px;font-size:13px;font-weight:500}" +
    ".tk-card input{flex:0 0 56%;width:56%;min-width:0;height:40px;padding:0 12px;font-size:16px;border:1px solid #e9eaee;border-radius:10px}" +
    ".tk-card input[type=file]{font-size:12px;height:auto;padding:6px 0;border:0}" +
    ".an-tiktok.an-phone .an-box canvas{max-height:56vh}.an-tiktok .an-speed{margin-top:12px}";
  document.head.appendChild(st);

  openBtn.onclick = function () {
    openBtn.disabled = true; openBtn.textContent = "준비 중...";
    snap().then(open).catch(function (e) { console.error(e); alert("애니메이션을 준비하지 못했어요."); })
      .then(function () { openBtn.disabled = false; openBtn.textContent = "애니메이션 모드"; });
  };
  drawEditor();
})();
