/* 위버스 게시글 애니메이션 저장: 미리보기(스크롤 / 자연스럽게 등장) 후 9:16 영상으로 저장 */
(function () {
  var $ = function (i) { return document.getElementById(i); };
  var W = 1080, H = 1920, LW = 393, LH = H * LW / W;       // 9:16 출력 (논리 393 x 698.7)
  var HDR = 53, BAR = 64, MIDH = LH - HDR - BAR;            // 상단바 / 하단 입력창 / 가운데 스크롤 영역
  var S = W / LW, FPS = 30;
  var cv = $("anCv"), cx = cv.getContext("2d");
  var SP = 1, L = null, mode = "scroll", tl = null, t0 = 0, loopId = 0, rec = null;

  // ----- 캡처: 본문(댓글 숨김) 한 장 + 댓글 카드 한 장씩 -----
  function snapshot() {
    var v = window.VW && VW.parts && VW.parts();          // 새 미리보기(view/)가 켜져 있으면 그 그림을 나눠 씀
    if (v) { HDR = 67; BAR = 76; MIDH = LH - HDR - BAR; return Promise.resolve({ base: v.base, bar: v.full, H: v.H, items: v.items, bottom: v.items.reduce(function (a, i) { return Math.max(a, i.y + i.h); }, 0) }); }
    var wp = $("wp"), wr = wp.getBoundingClientRect();
    var cms = [].slice.call(wp.querySelectorAll(".cm"));
    cms.forEach(function (c) { c.style.visibility = "hidden"; });
    return html2canvas(wp, { scale: 3, useCORS: true, backgroundColor: "#fff", logging: false }).then(function (base) {
      cms.forEach(function (c) { c.style.visibility = ""; });
      var H_wp = base.height / 3, items = cms.map(function (c, i) {
        var r = c.getBoundingClientRect();
        return { idx: i, x: r.left - wr.left, y: r.top - wr.top, w: r.width, h: r.height };
      });
      return Promise.all(items.map(function (it) {
        return html2canvas(cms[it.idx], {
          scale: 3, useCORS: true, backgroundColor: null, logging: false,
          onclone: function (doc) {
            // 대상 댓글 카드만 보이게 하고, 나머지(배경·다른 댓글)는 숨김
            [].forEach.call(doc.querySelectorAll("#wp *"), function (n) { n.style.visibility = "hidden"; });
            var target = doc.querySelectorAll(".cm")[it.idx];
            [].forEach.call(target.querySelectorAll("*"), function (n) { n.style.visibility = "visible"; });
            target.style.visibility = "visible";
          }
        }).then(function (im) { it.img = im; return it; });
      })).then(function (list) {
        var bottom = 0; list.forEach(function (it) { bottom = Math.max(bottom, it.y + it.h); });
        return { base: base, H: H_wp, items: list, bottom: bottom };
      });
    });
  }

  // ----- 타임라인: 카메라(세로 이동)와 댓글 등장 시각을 시간의 함수로 계산 -----
  function ease(p) { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); }
  function build(m, d) {
    var anchor = HDR + MIDH * 0.78, cmax = Math.max(0, d.bottom + 26 - (HDR + MIDH));
    var T = { mode: m, cmax: cmax, items: [], dur: 0 };
    if (m === "scroll") {
      var sweep = cmax > 0 ? Math.min(9, Math.max(3, cmax / 70)) : 0;
      T.keys = [{ t: 0, c: 0 }, { t: 0.9, c: 0 }, { t: 0.9 + sweep, c: cmax }];
      T.items = d.items.map(function (it) { return { it: it, s: 0, len: 0 }; });
      T.dur = 0.9 + sweep + 1.6;
    } else {
      var gap = 0.5, len = 0.55, start = 0.6;
      T.items = d.items.map(function (it, i) { return { it: it, s: start + i * gap, len: len }; });
      T.keys = [{ t: 0, c: 0 }];
      var bottomSoFar = 0;
      T.items.forEach(function (o) {
        bottomSoFar = Math.max(bottomSoFar, o.it.y + o.it.h);
        var target = Math.max(0, Math.min(cmax, bottomSoFar - anchor + 26));
        if (m === "scroll") T.keys.push({ t: o.s + 0.15, c: target });
      });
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

  // ----- 한 프레임 그리기 (9:16 캔버스) -----
  function draw(t) {
    if (!L || !tl) return;
    var full = tl.mode === "appear";   // 자연스럽게 등장: 자르지 않고 전체 화면, 스크롤 없음
    var k = full ? Math.min(S, 3840 / L.H) : S, cw = full ? 2 * Math.round(LW * k / 2) : W, ch = full ? 2 * Math.round(L.H * k / 2) : H;
    if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
    if (full) {
      cx.fillStyle = "#fff"; cx.fillRect(0, 0, cw, ch);
      cx.drawImage(L.base, 0, 0, cw, L.H * k);
      if (L.bar) cx.drawImage(L.bar, 0, (L.H - BAR) * 3, L.base.width, BAR * 3, 0, (L.H - BAR) * k, cw, BAR * k);
      tl.items.forEach(function (o) {
        var e = ease((t - o.s) / o.len); if (e <= 0) return;
        cx.globalAlpha = e; cx.drawImage(o.it.img, o.it.x * k, (o.it.y + (1 - e) * 18) * k, o.it.w * k, o.it.h * k); cx.globalAlpha = 1;
      });
      return;
    }
    var cam = camAt(tl, t);
    cx.fillStyle = "#fff"; cx.fillRect(0, 0, W, H);
    cx.save(); cx.beginPath(); cx.rect(0, HDR * S, W, MIDH * S); cx.clip();
    cx.drawImage(L.base, 0, HDR * 3, L.base.width, L.base.height - HDR * 3, 0, (HDR - cam) * S, W, (L.H - HDR) * S);
    tl.items.forEach(function (o) {
      var p = o.len ? (t - o.s) / o.len : 1, e = ease(p);
      if (p <= 0) return;
      var dy = (1 - e) * 18, it = o.it;
      cx.globalAlpha = e;
      cx.drawImage(it.img, 0, 0, it.img.width, it.img.height, it.x * S, (it.y - cam + dy + (HDR - HDR)) * S, it.w * S, it.h * S);
      cx.globalAlpha = 1;
    });
    cx.restore();
    cx.drawImage(L.base, 0, 0, L.base.width, HDR * 3, 0, 0, W, HDR * S);
    cx.drawImage(L.bar || L.base, 0, (L.H - BAR) * 3, L.base.width, BAR * 3, 0, (LH - BAR) * S, W, BAR * S);
    var ky = tl.keys; if (window.TOUCH && ky.length === 3) { cx.save(); cx.scale(S, S); TOUCH.scroll(cx, { u: t, a: ky[1].t, T: ky[2].t - ky[1].t, off: cam }, LW, MIDH, HDR); cx.restore(); }
  }

  // ----- 재생 루프 (미리보기 / 녹화 공용) -----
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
  function setMode(m) {
    mode = m;
    [].forEach.call(document.querySelectorAll("#anOv [data-m]"), function (b) { b.classList.toggle("on", b.dataset.m === m); });
    if (L) { tl = build(m, L); loop(null); $("anInfo").textContent = "미리보기 재생 중 (반복)"; }
  }

  // ----- 열기 / 저장 -----
  function open() {
    var ov = $("anOv"); ov.hidden = false; document.body.style.overflow = "hidden";
    $("anInfo").textContent = "화면을 준비하는 중…"; $("anSave").disabled = true; L = null;
    snapshot().then(function (d) {
      L = d; tl = build(mode, L); loop(null);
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
      a.href = URL.createObjectURL(blob); a.download = "weverse-post-" + mode + "." + ext; document.body.appendChild(a); a.spvDone=1;a.click(); a.remove();
      $("anInfo").textContent = "저장했어요. 미리보기를 계속 재생합니다."; $("anSave").disabled = false;
      tl = build(mode, L); loop(null);
    };
    $("anSave").disabled = true; $("anInfo").textContent = "녹화 중… (" + tl.dur.toFixed(1) + "초)";
    tl = build(mode, L); rec.start(200);
    loop(function () { if (rec.state === "recording") rec.stop(); });
  }

  [].forEach.call(document.querySelectorAll("#anOv [data-sp]"), function (b) { b.onclick = function () { if (rec && rec.state === "recording") return; SP = +b.dataset.sp; [].forEach.call(b.parentNode.children, function (x) { x.classList.toggle("on", x === b); }); if (L) loop(null); }; });
  $("animBtn").onclick = open;
  $("anX").onclick = close;
  $("anReplay").onclick = function () { if (L && !(rec && rec.state === "recording")) { tl = build(mode, L); loop(null); } };
  $("anSave").onclick = save;
  [].forEach.call(document.querySelectorAll("#anOv [data-m]"), function (b) { b.onclick = function () { if (rec && rec.state === "recording") return; setMode(b.dataset.m); }; });
  $("anOv").addEventListener("click", function (e) { if (e.target === this) close(); });
})();
