/* 포스타입 공통: 초기화·PNG 저장과, 이어붙인 영상(pagefilm.js)에 내주는 그림. 글이 한 화면보다 길면 위·아래 줄은 그대로 두고 본문만 스크롤 */
(function () {
  var $ = function (s) { return document.querySelector(s) }, W = 390, H = 844, scr = $('#screen');
  var css = document.createElement('style');
  css.textContent = '#screen.pt-pill,#screen.pt-pill *{visibility:hidden}#screen.pt-pill{background:transparent!important}#screen.pt-pill .pdt-pill,#screen.pt-pill .pdt-pill *{visibility:visible}#screen.pt-long .pdt-pill{visibility:hidden}#screen.pt-long .pdt-pill *{visibility:hidden}';
  document.head.append(css);
  async function shot(h, k, bg) {
    var o = { width: W, height: h, pixelRatio: k, style: { transform: 'none', height: h + 'px' } }, old = scr.style.height; if (bg) o.backgroundColor = bg;
    scr.style.height = h + 'px';
    try { await htmlToImage.toCanvas(scr, o)/* 아이폰은 첫 번째에 글꼴이 빠짐 */; return await htmlToImage.toCanvas(scr, o) } finally { scr.style.height = old }
  }
  window.PF = async function () {
    var k = 886 / W, box = $('.pdt-scroll,.pm-feed,.sr-list,.cm-body'), over = Math.ceil(box.scrollHeight - box.clientHeight);
    if (over < 24) { var one = await shot(H, k, '#fff'); return { sec: 2.5, frame: function () { return one } } }
    var top = box.offsetTop, bot = H - top - box.clientHeight, pill = null;
    if ($('.pdt-pill')) { scr.classList.add('pt-pill'); try { pill = await shot(H, k) } finally { scr.classList.remove('pt-pill') } }
    scr.classList.add('pt-long'); var full; try { full = await shot(H + over, k, '#fff') } finally { scr.classList.remove('pt-long') }
    var v = { slow: 60, mid: 120, fast: 240 }[localStorage.getItem('es-scroll-speed')] || 120, r = Math.min(.4, over / v), T = over / v + r, c = document.createElement('canvas'), x = c.getContext('2d');
    c.width = 886; c.height = Math.round(H * k / 2) * 2;
    return { sec: .8 + T + 1.2, frame: function (t) {
      t = Math.max(0, Math.min(T, t - .8)); var o = t < r ? v * t * t / (2 * r) : t > T - r ? over - v * (T - t) * (T - t) / (2 * r) : v * (t - r / 2), m = H - top - bot;
      var put = function (sy, h, y) { if (h > 0) x.drawImage(full, 0, sy * k, full.width, h * k, 0, y * k, c.width, h * k) };
      put(top + o, m, top); put(0, top, 0); put(H + over - bot, bot, H - bot); if (pill) x.drawImage(pill, 0, 0, c.width, c.height); return c } };
  };
  $('#savePng').onclick = async function () {
    var b = this; b.disabled = true;
    try { await document.fonts.ready; var c = await shot(H, 3, '#fff'), a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = document.title + '.png'; document.body.append(a); a.click(); a.remove() }
    catch (e) { console.error(e); alert('저장하지 못했어요.') } b.disabled = false;
  };
  $('#reset').onclick = function () { document.querySelectorAll('.editor input,.editor textarea').forEach(function (i) { i.value = i.defaultValue; i.dispatchEvent(new Event('input', { bubbles: true })) }) };
})();
