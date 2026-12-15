/* 에브리타임 애니메이션 저장 (게시판·게시글 공용): 스크롤 / 스르륵 등장 × 위→아래 / 아래→위 미리보기 후 9:19.5 영상으로 저장
   설정은 window.EA_CFG = { root, items, hdr, bar, file } 로 받음 */
(function () {
  var CFG = window.EA_CFG; if (!CFG) return;
  var $ = function (i) { return document.getElementById(i); };
  var root = document.querySelector(CFG.root), items0 = CFG.items;
  var LW = 393, W = 1080, S = W / LW, FPS = 30, HDR = CFG.hdr, BAR = CFG.bar || 0;   // LW/HDR/BAR는 열 때 세로·가로에 맞게 다시 정함
  var cv = $("anCv"), cx = cv.getContext("2d");
  var L = null, tl = null, t0 = 0, loopId = 0, rec = null, mode = "scroll", dir = "down", H = 2342;

  // ----- 캡처: 본문(항목 숨김) 한 장 + 항목 한 개씩 -----
  function snapshot() {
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
      var list = els.map(function (c, i) {
        var r = c.getBoundingClientRect();
        return { idx: i, x: r.left - rr.left, y: r.top - rr.top, w: r.width, h: r.height };
      });
      return Promise.all(list.map(function (it) {
        return html2canvas(els[it.idx], {
          scale: 3, useCORS: true, backgroundColor: null, logging: false,
          onclone: function (doc) {
            [].forEach.call(doc.querySelectorAll(CFG.root + " *"), function (n) { n.style.visibility = "hidden"; });
            var target = doc.querySelectorAll(items0)[it.idx];
            [].forEach.call(target.querySelectorAll("*"), function (n) { n.style.visibility = "visible"; });
            target.style.visibility = "visible";
          }
        }).then(function (im) { it.img = im; return it; });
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
    var cmax = Math.max(0, d.bottom + 26 - (HDR + MIDH));
    var T = { keys: [], items: [], dur: 0 };
    if (m === "scroll" || !d.items.length) {
      var sweep = cmax > 0 ? Math.min(9, Math.max(3, cmax / 70)) : 0;
      T.keys = up ? [{ t: 0, c: cmax }, { t: 0.9, c: cmax }, { t: 0.9 + sweep, c: 0 }]
                  : [{ t: 0, c: 0 }, { t: 0.9, c: 0 }, { t: 0.9 + sweep, c: cmax }];
      T.items = d.items.map(function (it) { return { it: it, s: 0, len: 0, sign: 1 }; });
      T.dur = 0.9 + sweep + 1.6;
    } else {
      var order = up ? d.items.slice().reverse() : d.items.slice();
      var gap = 0.5, len = 0.55, start = 0.6, bottomSoFar = 0;
      T.items = order.map(function (it, i) { return { it: it, s: start + i * gap, len: len, sign: up ? -1 : 1 }; });
      T.keys = [{ t: 0, c: 0 }];
      if (!up) T.items.forEach(function (o) {   // 아래로 내려가며 등장: 카메라가 새 항목을 따라감
        bottomSoFar = Math.max(bottomSoFar, o.it.y + o.it.h);
        T.keys.push({ t: o.s + 0.15, c: Math.max(0, Math.min(cmax, bottomSoFar - anchor + 26)) });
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
      cx.drawImage(it.img, 0, 0, it.img.width, it.img.height, it.x * S, (it.y - cam + dy) * S, it.w * S, it.h * S);
      cx.globalAlpha = 1;
    });
    cx.restore();
    cx.drawImage(b, 0, 0, b.width, HDR * p, 0, 0, W, HDR * S);
    if (BAR && L.bar) cx.drawImage(L.bar, 0, (RH - BAR) * p, L.bar.width, BAR * p, 0, (L.VIEW - BAR) * S, W, BAR * S);   // 하단 입력창은 보이는 화면 맨 아래에 고정
  }

  function loop(onEnd) {
    cancelAnimationFrame(loopId);
    t0 = performance.now();
    (function frame(now) {
      var t = (now - t0) / 1000;
      if (onEnd && t >= tl.dur) { draw(tl.dur); onEnd(); return; }
      if (!onEnd && t >= tl.dur) { t0 = now; t = 0; }
      draw(t);
      loopId = requestAnimationFrame(frame);
    })(t0);
  }
  function refreshButtons() {
    [].forEach.call(document.querySelectorAll("#anOv [data-m]"), function (b) { b.classList.toggle("on", b.dataset.m === mode); });
    [].forEach.call(document.querySelectorAll("#anOv [data-d]"), function (b) { b.classList.toggle("on", b.dataset.d === dir); });
  }
  function play() { if (L) { tl = build(mode, dir === "up", L); loop(null); $("anInfo").textContent = "미리보기 재생 중 (반복)"; } }

  function open() {
    var ov = $("anOv"); ov.hidden = false; document.body.style.overflow = "hidden";
    $("anInfo").textContent = "화면을 준비하는 중…"; $("anSave").disabled = true; L = null;
    refreshButtons();
    snapshot().then(function (d) {
      L = d;
      S = W / d.LW;
      H = Math.round(d.VIEW * S / 2) * 2; cv.width = W; cv.height = H;
      $("anStage").style.aspectRatio = W + " / " + H;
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
      a.href = URL.createObjectURL(blob); a.download = CFG.file + "-" + mode + "-" + dir + "." + ext; document.body.appendChild(a); a.click(); a.remove();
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
  $("anOv").addEventListener("click", function (e) { if (e.target === this) close(); });
})();
