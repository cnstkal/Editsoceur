/* 카카오톡 말풍선: 본체 + 꼬리를 하나의 SVG 경로(연속된 윤곽선)로 그린다.
   첫 말풍선(.tail .b)에만 붙이며, 말풍선 크기가 바뀌면(ResizeObserver) 경로를 다시 계산한다. */
(function () {
  var NS = "http://www.w3.org/2000/svg";
  function d(w, h, u, me) {
    var R = Math.min(28 * u, h / 2),          // 본체 모서리 반지름
        tw = 6.5 * u,                          // 꼬리가 왼쪽으로 튀어나온 폭 (작고 얕게)
        th = Math.min(11 * u, h - R),          // 꼬리가 본체 왼쪽 변과 만나는 높이
        tipY = 1.4 * u,                        // 꼬리 끝의 높이 (윗변 바로 아래)
        t = 2.4 * u;                           // 끝을 둥글리는 길이
    var p = "M" + (-tw + t) + " 0H" + (w - R) + "A" + R + " " + R + " 0 0 1 " + w + " " + R +
      "V" + (h - R) + "A" + R + " " + R + " 0 0 1 " + (w - R) + " " + h + "H" + R +
      "A" + R + " " + R + " 0 0 1 0 " + (h - R) + "V" + th +
      // 왼쪽 변에서 위로 올라가며 살짝 바깥으로 휘는 곡선 → 끝은 부드럽게 둥근 모서리
      "C0 " + (th * 0.45) + " " + (-tw * 0.25) + " " + (th * 0.2) + " " + (-tw) + " " + tipY +
      "Q" + (-tw) + " 0 " + (-tw + t) + " 0Z";
    return { d: p, tw: tw };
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
