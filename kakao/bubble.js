/* 카카오톡 말풍선: 본체 + 꼬리를 하나의 SVG 경로(연속된 윤곽선)로 그린다.
   첫 말풍선(.tail .b)에만 붙이며, 말풍선 크기가 바뀌면(ResizeObserver) 경로를 다시 계산한다. */
(function () {
  var NS = "http://www.w3.org/2000/svg";
  function d(w, h, u, me) {
    var R = Math.min(28 * u, h / 2),          // 본체 모서리 반지름
        tw = 9 * u,                            // 꼬리가 왼쪽으로 튀어나온 폭
        th = Math.min(14 * u, h - R),          // 꼬리 아래 오목한 곡선이 왼쪽 변과 만나는 높이
        tipY = 2.6 * u;                        // 뾰족한 꼬리 끝의 높이 (윗변 아래)
    var p = "M" + (-tw + 4 * u) + " 0H" + (w - R) + "A" + R + " " + R + " 0 0 1 " + w + " " + R +
      "V" + (h - R) + "A" + R + " " + R + " 0 0 1 " + (w - R) + " " + h + "H" + R +
      "A" + R + " " + R + " 0 0 1 0 " + (h - R) + "V" + th +
      // 왼쪽 변에서 안으로 오목하게 올라가 뾰족한 끝에서 만남
      "C0 " + (th * 0.5) + " " + (-tw * 0.35) + " " + (tipY + 1.6 * u) + " " + (-tw) + " " + tipY +
      // 끝에서 윗변으로 완만하게 되돌아오는 곡선 (끝은 날카롭게 유지)
      "Q" + (-tw + 1.6 * u) + " 0 " + (-tw + 4 * u) + " 0Z";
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
