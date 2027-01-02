/* 에브리타임 애니메이션 저장 (게시판·게시글 공용): 스크롤 / 페이드 인 × 위→아래 / 아래→위 미리보기 후 9:19.5 영상으로 저장
   설정은 window.EA_CFG = { root, items, hdr, bar, file } 로 받음 */
(function () {
  var CFG = window.EA_CFG; if (!CFG) return;
  var $ = function (i) { return document.getElementById(i); };
  var root = document.querySelector(CFG.root), items0 = CFG.items;
  var LW = 393, W = 1080, S = W / LW, FPS = 30, HDR = CFG.hdr, BAR = CFG.bar || 0;   // LW/HDR/BAR는 열 때 세로·가로에 맞게 다시 정함
  var cv = $("anCv"), cx = cv.getContext("2d");
  var L = null, tl = null, t0 = 0, loopId = 0, rec = null, mode = "scroll", dir = "down", H = 2342, SP = 1;   // SP: 재생 속도 배율 (0.5 느리게 · 1 보통 · 2 빠르게)

  // ----- 캡처: 본문(항목 숨김) 한 장 + 항목 한 개씩 -----
  function snapshot() {
    var v = window.VW && VW.parts && VW.parts();          // 새 미리보기(view/)가 켜져 있으면 그 그림을 나눠 씀
    if (v) { LW = v.W; HDR = v.hdr; BAR = v.bar; var bt = v.items.reduce(function (a, i) { return Math.max(a, i.y + i.h); }, 0);
      return Promise.resolve({ base: v.base, bar: v.full, vw: 1, ppl: 3, RH: v.H, VIEW: Math.min(v.H, v.W * 2556 / 1179), LW: v.W, items: v.items, bottom: bt }); }
    var restore = EWide.unzoom(root);                     // 미리보기 zoom을 풀고 실제 크기로 캡처
    var rr = root.getBoundingClientRect(), wide = root.classList.contains("wide");
    LW = rr.width;
    HDR = wide && CFG.hdrW != null ? CFG.hdrW : CFG.hdr;
    BAR = wide && CFG.barW != null ? CFG.barW : (CFG.bar || 0);
    var els = [].slice.call(root.querySelectorAll(items0));
    els.forEach(function (c) { c.style.visibility = "hidden"; });
    var opt = { scale: 3, useCORS: true, backgroundColor: "#fff", logging: false };
    var hideSel = CFG.root + " " + (CFG.hide || ".pin");   // 본문 캡처에서는 입력창을 빼서 스크롤/등장 때 같이 올라오지 않게 함
    var baseP = html2canvas(root, Object.assign({ onclone: function (doc) {
      [].forEach.call(doc.querySelectorAll(hideSel), function (n) { n.style.display = "none"; });
    } }, opt));
    var barP = BAR ? html2canvas(root, opt) : Promise.resolve(null);   // 하단 입력창 띠는 따로 캡처해 화면 맨 아래에 고정
    return Promise.all([baseP, barP]).then(function (caps) {
      var base = caps[0], barImg = caps[1];
      els.forEach(function (c) { c.style.visibility = ""; });
      var PAD = 56;   // ↳ 같은 박스 밖 장식까지 담으려고 왼쪽 여백을 함께 캡처
      var list = els.map(function (c, i) {
        var r = c.getBoundingClientRect(), x = r.left - rr.left, cx = Math.max(0, x - PAD);
        var ra = c.querySelector(".ra"), arrow = null;   // ↳ 화살표(SVG)는 캡처가 안 되므로 위치만 받아 캔버스에 직접 그림
        if (ra) { var q = ra.getBoundingClientRect(); arrow = { x: q.left - rr.left, y: q.top - rr.top, w: q.width }; }
        return { idx: i, x: x, y: r.top - rr.top, w: r.width, h: r.height, cx: cx, cw: Math.min(rr.width - cx, r.width + (x - cx)), arrow: arrow };
      });
      return Promise.all(list.map(function (it) {
        return html2canvas(root, {
          scale: 4, useCORS: true, backgroundColor: null, logging: false,
          onclone: function (doc) {
            var target = doc.querySelectorAll(items0)[it.idx], keep = [];
            for (var a = target; a && a !== doc.body; a = a.parentElement) keep.push(a);   // 조상은 보이게(자식 표시 유지), 배경만 투명
            [].forEach.call(doc.querySelectorAll(CFG.root + " *"), function (n) {
              if (keep.indexOf(n) < 0 && !target.contains(n)) n.style.visibility = "hidden";
            });
            keep.forEach(function (a) { if (a !== target) { a.style.background = "transparent"; a.style.boxShadow = "none"; } });
            [].forEach.call(target.querySelectorAll("*"), function (n) { n.style.visibility = "visible"; });
            [].forEach.call(target.querySelectorAll(".ra"), function (n) { n.style.visibility = "hidden"; });
            target.style.visibility = "visible";
          }
        }).then(function (full) {   // 루트 전체를 찍은 뒤 항목 + 왼쪽 여백(↳ 화살표)만 잘라 씀
          var k = full.width / rr.width, c = document.createElement("canvas");
          c.width = Math.max(1, Math.round(it.cw * k)); c.height = Math.max(1, Math.round(it.h * k));
          c.getContext("2d").drawImage(full, it.cx * k, it.y * k, it.cw * k, it.h * k, 0, 0, c.width, c.height);
          it.img = c; return it;
        });
      })).then(function (out) {
        restore();
        var bottom = 0; out.forEach(function (it) { bottom = Math.max(bottom, it.y + it.h); });
        return { base: base, bar: barImg, ppl: base.width / LW, RH: rr.height, VIEW: root.classList.contains("tall") ? Math.min(rr.height, Math.max(rr.width * 9 / 16, bottom + BAR + 16)) : Math.min(rr.height, rr.width * 2556 / 1179)   /* 16:9: 16:9 높이 이상, 내용이 길면 끝까지 / 9:16: 9:16 높이까지 */, LW: LW, items: out, bottom: bottom };
      });
    }).catch(function (e) { restore(); throw e; });
  }

  // ----- 타임라인 -----
  function ease(p) { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); }
  function build(m, up, d) {
    var MIDH = d.VIEW - HDR - BAR, anchor = HDR + MIDH * 0.78;
    var cmax = Math.max(0, d.RH - (d.VIEW - (d.vw ? 0 : BAR)));   /* 스크롤 끝 = 페이지 맨 아래가 화면 맨 아래에 맞음 (빈 여백 없음) */
    var T = { keys: [], items: [], dur: 0 };
    if (m === "scroll" || !d.items.length) {
      var sweep = cmax > 0 ? Math.min(9, Math.max(3, cmax / 70)) : 0;
      T.keys = up ? [{ t: 0, c: cmax }, { t: 0.9, c: cmax }, { t: 0.9 + sweep, c: 0 }]
                  : [{ t: 0, c: 0 }, { t: 0.9, c: 0 }, { t: 0.9 + sweep, c: cmax }];
      T.items = d.items.map(function (it) { return { it: it, s: 0, len: 0, sign: 1 }; });
      T.dur = 0.9 + sweep + 1.6;
    } else {
      var order = up ? d.items.slice().reverse() : d.items.slice();
      var gap = 0.5, len = 0.55, start = 0.6;
      T.items = order.map(function (it, i) { return { it: it, s: start + i * gap, len: len, sign: up ? -1 : 1 }; });
      T.keys = [{ t: 0, c: 0 }];   /* 페이드 인: 본문은 그대로 두고 카메라는 움직이지 않음, 댓글만 올라옴 */
      T.dur = (T.items.length ? T.items[T.items.length - 1].s + len : start) + 1.8;
    }
    return T;
  }
  function camAt(T, t) {
    var k = T.keys, i = 0;
    if (t <= k[0].t) return k[0].c;
    for (i = 0; i < k.length - 1; i++) if (t < k[i + 1].t) break;
    if (i >= k.length - 1) return k[k.length - 1].c;
    var a = k[i], b = k[i + 1], span = Math.max(0.0001, b.t - a.t);
    return a.c + (b.c - a.c) * ease((t - a.t) / span);
  }

  // ----- 한 프레임 -----
  function draw(t) {
    if (!L || !tl) return;
    var cam = camAt(tl, t), b = L.base, p = L.ppl, RH = L.RH;
    cx.fillStyle = "#fff"; cx.fillRect(0, 0, W, H);
    cx.save(); cx.beginPath(); cx.rect(0, HDR * S, W, (L.VIEW - HDR - BAR) * S); cx.clip();
    cx.drawImage(b, 0, HDR * p, b.width, (RH - HDR) * p, 0, (HDR - cam) * S, W, (RH - HDR) * S);
    tl.items.forEach(function (o) {
      var q = o.len ? (t - o.s) / o.len : 1, e = ease(q);
      if (q <= 0) return;
      var dy = (1 - e) * 18 * o.sign, it = o.it;
      cx.globalAlpha = e;
      cx.drawImage(it.img, 0, 0, it.img.width, it.img.height, it.cx * S, (it.y - cam + dy) * S, it.cw * S, it.h * S);
      if (it.arrow) {   // ↳: 원본 SVG path(14px 박스)를 같은 위치·비율로 그림
        var A = it.arrow, k = A.w * S / 14;
        cx.save(); cx.globalAlpha = e; cx.translate(A.x * S, (A.y - cam + dy) * S); cx.scale(k, k);
        cx.strokeStyle = "#c4c4c4"; cx.lineWidth = 1.3; cx.lineCap = "round"; cx.lineJoin = "round";
        cx.beginPath(); cx.moveTo(2, 1); cx.lineTo(2, 10); cx.lineTo(12, 10); cx.moveTo(8, 6); cx.lineTo(12, 10); cx.lineTo(8, 14); cx.stroke(); cx.restore();
      }
      cx.globalAlpha = 1;
    });
    cx.restore();
    cx.drawImage(b, 0, 0, b.width, HDR * p, 0, 0, W, HDR * S);
    if (BAR && L.bar) cx.drawImage(L.bar, 0, (RH - BAR) * p, L.bar.width, BAR * p, 0, (L.VIEW - BAR) * S, W, BAR * S);   // 하단 입력창은 보이는 화면 맨 아래에 고정
    var ky = tl.keys; if (window.TOUCH && ky.length === 3) { var up = ky[0].c > ky[2].c; cx.save(); cx.scale(S, S); TOUCH.scroll(cx, { u: t, a: ky[1].t, T: ky[2].t - ky[1].t, off: up ? ky[0].c - cam : cam }, LW, L.VIEW - HDR - BAR, HDR, up); cx.restore(); }
  }

  function loop(onEnd) {
    cancelAnimationFrame(loopId);
    t0 = performance.now();
    (function frame(now) {
      var t = (now - t0) / 1000 * SP;
      if (onEnd && t >= tl.dur) { draw(tl.dur); onEnd(); return; }
      if (!onEnd && t >= tl.dur) { t0 = now; t = 0; }
      draw(t);
      loopId = requestAnimationFrame(frame);
    })(t0);
  }
  function refreshButtons() {
    [].forEach.call(document.querySelectorAll("#anOv [data-m]"), function (b) { b.classList.toggle("on", b.dataset.m === mode); });
    [].forEach.call(document.querySelectorAll("#anOv [data-d]"), function (b) { b.classList.toggle("on", b.dataset.d === dir); });
    [].forEach.call(document.querySelectorAll("#anOv [data-s]"), function (b) { b.classList.toggle("on", +b.dataset.s === SP); });
  }
  function play() { if (L) { tl = build(mode, dir === "up", L); loop(null); $("anInfo").textContent = "미리보기 재생 중 (반복)"; } }

  function open() {
    var ov = $("anOv"); ov.hidden = false; document.body.style.overflow = "hidden";
    $("anInfo").textContent = "화면을 준비하는 중…"; $("anSave").disabled = true; L = null;
    refreshButtons();
    snapshot().then(function (d) {
      L = d;
      W = d.LW > 500 ? 1920 : 1080; if (d.LW > 500 && d.vw) d.VIEW = d.LW * 9 / 16; S = W / d.LW;
      H = Math.round(d.VIEW * S / 2) * 2; cv.width = W; cv.height = H;
      play();
      $("anInfo").textContent = "미리보기 재생 중 (반복). 확인 후 영상 저장을 누르세요.";
      $("anSave").disabled = false;
    }).catch(function (e) { $("anInfo").textContent = "준비에 실패했어요. 다시 시도해 주세요."; console.error(e); });
  }
  function close() { cancelAnimationFrame(loopId); if (rec && rec.state === "recording") rec.stop(); $("anOv").hidden = true; document.body.style.overflow = ""; }
  function save() {
    if (!L || (rec && rec.state === "recording")) return;
    var type = ["video/mp4", "video/webm;codecs=vp9", "video/webm"].filter(function (x) { return window.MediaRecorder && MediaRecorder.isTypeSupported(x); })[0];
    if (!type || !cv.captureStream) { $("anInfo").textContent = "이 브라우저는 영상 저장을 지원하지 않아요."; return; }
    var chunks = [], ext = type.indexOf("mp4") > -1 ? "mp4" : "webm";
    rec = new MediaRecorder(cv.captureStream(FPS), { mimeType: type, videoBitsPerSecond: 12000000 });
    rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onstop = function () {
      var blob = new Blob(chunks, { type: type.split(";")[0] }), a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = CFG.file + "-" + mode + "-" + dir + "." + ext; document.body.appendChild(a); a.spvDone=1;a.click(); a.remove();
      $("anInfo").textContent = "저장했어요. 미리보기를 계속 재생합니다."; $("anSave").disabled = false;
      play();
    };
    $("anSave").disabled = true; $("anInfo").textContent = "녹화 중… (" + tl.dur.toFixed(1) + "초)";
    tl = build(mode, dir === "up", L); rec.start(200);
    loop(function () { if (rec.state === "recording") rec.stop(); });
  }

  $("animBtn").onclick = open;
  $("anX").onclick = close;
  $("anReplay").onclick = function () { if (!(rec && rec.state === "recording")) play(); };
  $("anSave").onclick = save;
  [].forEach.call(document.querySelectorAll("#anOv [data-m]"), function (b) { b.onclick = function () { if (rec && rec.state === "recording") return; mode = b.dataset.m; if (L) play(); refreshButtons(); }; });
  [].forEach.call(document.querySelectorAll("#anOv [data-d]"), function (b) { b.onclick = function () { if (rec && rec.state === "recording") return; dir = b.dataset.d; if (L) play(); refreshButtons(); }; });
  [].forEach.call(document.querySelectorAll("#anOv [data-s]"), function (b) { b.onclick = function () { if (rec && rec.state === "recording") return; SP = +b.dataset.s; if (L) play(); refreshButtons(); }; });
  $("anOv").addEventListener("click", function (e) { if (e.target === this) close(); });
})();
