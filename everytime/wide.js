/* 에브리타임 16:9 전환: 폭은 9:16과 같고(393) 세로로만 길어짐. 내용이 길면 아래로 계속 이어짐 */
(function () {
  var cur = null;
  window.EWide = {
    set: function (sel, ratio) {
      cur = sel;
      var r = document.querySelector(sel); if (!r) return;
      r.classList.toggle("tall", ratio === "16:9");
    },
    /* 저장/캡처 전에 zoom을 풀고, 끝나면 원래대로 되돌리는 함수를 돌려줌 */
    unzoom: function (el) { var z = el.style.zoom; el.style.zoom = ""; return function () { el.style.zoom = z; }; }
  };
})();
