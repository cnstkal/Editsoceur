/* 카카오톡 말풍선: 본체 + 꼬리를 하나의 SVG 경로(연속된 윤곽선)로 그린다.
   첫 말풍선(.tail .b)에만 붙이며, 말풍선 크기가 바뀌면(ResizeObserver) 경로를 다시 계산한다. */
(function () {
  var NS = "http://www.w3.org/2000/svg";
  function d(w, h, u, me) {
    // 레퍼런스(750px 폭) 픽셀 측정값 기준. 1u = 레퍼런스 1px. 좌표 원점 = 본체 왼쪽 위.
    // 본체: 일반 둥근 사각형(왼쪽 위도 둥근 모서리).
    // 꼬리: 둥근 모서리 아래·왼쪽에 따로 솟은 작은 뿔. 꼬리 윗변과 둥근 모서리 사이에 V자 홈이 생긴다.
    var R = Math.min(30 * u, h / 2),
        f = function (v) { return Math.round(v * 100) / 100; },
        vy = Math.min(7.5 * u, R),                                  // V자 홈 높이 (본체 모서리 곡선 위의 점)
        vx = R - Math.sqrt(Math.max(0, R * R - (R - vy) * (R - vy))),
        jy = Math.min(18 * u, h - R);                               // 꼬리 아랫변이 본체 왼쪽 변과 만나는 높이
    var p = "M" + f(vx) + " " + f(vy) +
      "A" + f(R) + " " + f(R) + " 0 0 1 " + f(R) + " 0" +           // V점 → 모서리 곡선 → 윗변
      "H" + f(w - R) + "A" + f(R) + " " + f(R) + " 0 0 1 " + f(w) + " " + f(R) +
      "V" + f(h - R) + "A" + f(R) + " " + f(R) + " 0 0 1 " + f(w - R) + " " + f(h) +
      "H" + f(R) + "A" + f(R) + " " + f(R) + " 0 0 1 0 " + f(h - R) +
      "V" + f(jy) +                                                 // 왼쪽 변을 따라 꼬리 시작점까지
      "C0 " + f(11 * u) + " " + f(-5 * u) + " " + f(6 * u) + " " + f(-5 * u) + " " + f(3.2 * u) + // 꼬리 아랫변: 아래에서 위로 올라감
      "Q" + f(-5.2 * u) + " " + f(2 * u) + " " + f(-3.8 * u) + " " + f(2 * u) +                    // 꼬리 끝(살짝 둥글게)
      "L" + f(2 * u) + " " + f(2.4 * u) +                                                         // 꼬리 윗변(평평한 부분)
      "Q" + f(5.5 * u) + " " + f(3.6 * u) + " " + f(vx) + " " + f(vy) + "Z";                       // 아래로 내려가 V자 홈
    return { d: p, tw: 6 * u };
  }
  function draw(b) {
    var s = b.__kbSvg, w = b.offsetWidth, h = b.offsetHeight;
    if (!w || !h) return;
    var lh = parseFloat(getComputedStyle(b).lineHeight) || 0; if (!lh) return;
    var u = lh / 38, me = !!b.closest(".me"), g = d(w, h, u, me), tw = g.tw;   // u = 레퍼런스 1px
    s.setAttribute("width", w + tw); s.setAttribute("height", h);
    s.setAttribute("viewBox", me ? "0 0 " + (w + tw) + " " + h : -tw + " 0 " + (w + tw) + " " + h);
    s.style.left = me ? "0px" : -tw + "px";
    var p = s.firstChild; p.setAttribute("d", g.d);
    if (me) p.setAttribute("transform", "translate(" + w + " 0) scale(-1 1)"); else p.removeAttribute("transform");
  }
  function attach(b) {
    if (!b || b.__kbSvg) return;
    var s = document.createElementNS(NS, "svg"); s.setAttribute("class", "bsvg"); s.setAttribute("aria-hidden", "true");
    s.appendChild(document.createElementNS(NS, "path"));
    b.insertBefore(s, b.firstChild); b.classList.add("kb"); b.__kbSvg = s; draw(b);
    if (window.ResizeObserver) new ResizeObserver(function () { draw(b); }).observe(b);
  }
  window.KBubble = { attach: attach };
})();
