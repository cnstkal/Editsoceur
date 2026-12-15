/* 에브리타임 16:9(가로) 전환: 세로 기본 크기(393 x 852)를 가로 960 x 540으로 바꾸고 미리보기 칸에 맞춰 zoom */
(function () {
  var cur = null;
  function fit() {
    if (!cur) return;
    var r = document.querySelector(cur.sel); if (!r) return;
    var w = r.parentNode.clientWidth;
    r.style.zoom = cur.wide && w ? String(w / 960) : "";
  }
  window.EWide = {
    set: function (sel, ratio) {
      cur = { sel: sel, wide: ratio === "16:9" };
      var r = document.querySelector(sel); if (!r) return;
      r.classList.toggle("wide", cur.wide);
      fit();
    },
    /* 저장/캡처 전에 zoom을 풀고, 끝나면 원래대로 되돌리는 함수를 돌려줌 */
    unzoom: function (el) { var z = el.style.zoom; el.style.zoom = ""; return function () { el.style.zoom = z; }; }
  };
  window.addEventListener("resize", fit);
})();
