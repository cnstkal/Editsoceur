/* 위버스 스토리 애니메이션 저장: 재생 진행 막대가 0%에서 100%까지 10초 동안 차오르는 영상 (9:19.5) */
(function () {
  var $ = function (i) { return document.getElementById(i); };
  var DUR = 10, FPS = 30, W = 1080, ws = $("ws"), cv = $("anCv"), cx = cv.getContext("2d");
  var L = null, H = 2342, t0 = 0, loopId = 0, rec = null;

  // 한 번만 캡처: 배경(막대 제외) + 막대 틀(채움 0, 원 숨김). 채움과 원은 프레임마다 그림
  function capture() {
    var pg = ws.querySelector(".pg"), tk = ws.querySelector(".tk"), fill = $("vFill"), knob = $("vKnob");
    var wr = ws.getBoundingClientRect(), k = wr.width / ws.offsetWidth;   // css px → 논리 px
    var rc = function (el) { var r = el.getBoundingClientRect(); return { x: (r.left - wr.left) / k, y: (r.top - wr.top) / k, w: r.width / k, h: r.height / k }; };
    var pgRect = rc(pg), tkRect = rc(tk), knobD = knob.getBoundingClientRect().width / k;
    var fillColor = getComputedStyle(fill).backgroundColor, knobColor = getComputedStyle(knob).backgroundColor;
    pg.style.visibility = "hidden";
    return html2canvas(ws, { scale: 3, useCORS: true, backgroundColor: "#000", logging: false }).then(function (base) {
      pg.style.visibility = "";
      return html2canvas(pg, {
        scale: 3, useCORS: true, backgroundColor: null, logging: false,
        onclone: function (doc) { doc.getElementById("vFill").style.width = "0%"; doc.getElementById("vKnob").style.display = "none"; }
      }).then(function (pgImg) {
        return { base: base, pg: pgImg, LW: ws.offsetWidth, RH: ws.offsetHeight, pgRect: pgRect, tk: tkRect, fillColor: fillColor, knobColor: knobColor, knobD: knobD };
      });
    }).catch(function (e) { pg.style.visibility = ""; throw e; });
  }

  // 한 프레임: p = 0~100
  function draw(p) {
    if (!L) return;
    var s = W / L.LW, tk = L.tk;
    cx.fillStyle = "#000"; cx.fillRect(0, 0, W, H);
    cx.drawImage(L.base, 0, 0, L.base.width, L.base.height, 0, 0, W, L.RH * s);
    cx.drawImage(L.pg, 0, 0, L.pg.width, L.pg.height, L.pgRect.x * s, L.pgRect.y * s, L.pgRect.w * s, L.pgRect.h * s);
    cx.fillStyle = L.fillColor;
    cx.fillRect(tk.x * s, tk.y * s, tk.w * s * p / 100, tk.h * s);
    cx.fillStyle = L.knobColor; cx.beginPath();
    cx.arc((tk.x + tk.w * p / 100) * s, (tk.y + tk.h / 2) * s, L.knobD * s / 2, 0, Math.PI * 2); cx.fill();
  }

  function loop(onEnd) {
    cancelAnimationFrame(loopId);
    t0 = performance.now();
    (function frame(now) {
      var t = (now - t0) / 1000;
      if (onEnd && t >= DUR) { draw(100); onEnd(); return; }
      if (!onEnd && t >= DUR) { t0 = now; t = 0; }
      draw(Math.min(100, t / DUR * 100));
      loopId = requestAnimationFrame(frame);
    })(t0);
  }

  function open() {
    var ov = $("anOv"); ov.hidden = false; document.body.style.overflow = "hidden";
    $("anInfo").textContent = "화면을 준비하는 중…"; $("anSave").disabled = true; L = null;
    capture().then(function (d) {
      L = d;
      H = Math.round(d.RH * (W / d.LW) / 2) * 2; cv.width = W; cv.height = H;
      $("anStage").style.aspectRatio = W + " / " + H;
      loop(null);
      $("anInfo").textContent = "미리보기 재생 중 (10초 반복). 확인 후 영상 저장을 누르세요.";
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
      a.href = URL.createObjectURL(blob); a.download = "weverse-story-anim." + ext; document.body.appendChild(a); a.spvDone=1;a.click(); a.remove();
      $("anInfo").textContent = "저장했어요. 미리보기를 계속 재생합니다."; $("anSave").disabled = false;
      loop(null);
    };
    $("anSave").disabled = true; $("anInfo").textContent = "녹화 중… (" + DUR + "초)";
    rec.start(200);
    loop(function () { if (rec.state === "recording") rec.stop(); });
  }

  $("animBtn").onclick = open;
  $("anX").onclick = close;
  $("anReplay").onclick = function () { if (L && !(rec && rec.state === "recording")) loop(null); };
  $("anSave").onclick = save;
  $("anOv").addEventListener("click", function (e) { if (e.target === this) close(); });
})();
