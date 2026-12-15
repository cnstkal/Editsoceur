/* 에브리타임 16:9(가로): 960 폭 가로 화면(16:9)을 미리보기 칸에 맞춰 zoom. 내용은 아래로 계속 늘어남 */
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
      r.classList.toggle("tall", cur.wide);
      fit();
    },
    /* 저장/캡처 전에 zoom을 풀고, 끝나면 원래대로 되돌리는 함수를 돌려줌 */
    unzoom: function (el) { var z = el.style.zoom; el.style.zoom = ""; return function () { el.style.zoom = z; }; }
  };
  window.addEventListener("resize", fit);
})();
