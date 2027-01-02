/* 16:9 화면용 가로 키보드(두벌식). 좌표는 960 폭 기준. KBW.draw(ctx,y,누른 글쇠) · KBW.strokes(글) → [{s 지금까지 친 글, k 누른 글쇠}] */
(function () {
  var H = 214, CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ", JUNG = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ",
    JONG = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"],
    VV = { "ㅘ": "ㅗㅏ", "ㅙ": "ㅗㅐ", "ㅚ": "ㅗㅣ", "ㅝ": "ㅜㅓ", "ㅞ": "ㅜㅔ", "ㅟ": "ㅜㅣ", "ㅢ": "ㅡㅣ" },
    CC = { "ㄳ": "ㄱㅅ", "ㄵ": "ㄴㅈ", "ㄶ": "ㄴㅎ", "ㄺ": "ㄹㄱ", "ㄻ": "ㄹㅁ", "ㄼ": "ㄹㅂ", "ㄽ": "ㄹㅅ", "ㄾ": "ㄹㅌ", "ㄿ": "ㄹㅍ", "ㅀ": "ㄹㅎ", "ㅄ": "ㅂㅅ" },
    SH = { "ㄲ": "ㄱ", "ㄸ": "ㄷ", "ㅃ": "ㅂ", "ㅆ": "ㅅ", "ㅉ": "ㅈ", "ㅒ": "ㅐ", "ㅖ": "ㅔ" };
  function strokes(text) {
    var done = "", out = [];
    function syl(c, v, f) { return String.fromCharCode(0xac00 + (c * 21 + v) * 28 + f); }
    Array.from(String(text || "")).forEach(function (ch) {
      var i = ch.charCodeAt(0) - 0xac00;
      if (i >= 0 && i < 11172) {
        var c = Math.floor(i / 588), v = Math.floor(i / 28) % 21, f = i % 28, vv = VV[JUNG[v]], ff = CC[JONG[f]];
        out.push({ s: done + CHO[c], k: CHO[c] });
        if (vv) out.push({ s: done + syl(c, JUNG.indexOf(vv[0]), 0), k: vv[0] }, { s: done + syl(c, v, 0), k: vv[1] });
        else out.push({ s: done + syl(c, v, 0), k: JUNG[v] });
        if (ff) out.push({ s: done + syl(c, v, JONG.indexOf(ff[0])), k: ff[0] }, { s: done + ch, k: ff[1] });
        else if (f) out.push({ s: done + ch, k: JONG[f] });
      } else out.push({ s: done + ch, k: ch === " " ? "space" : ch === "\n" ? "ret" : ch });
      done += ch;
    });
    return out;
  }
  var ROWS = [["ㅂ", "ㅈ", "ㄷ", "ㄱ", "ㅅ", "ㅛ", "ㅕ", "ㅑ", "ㅐ", "ㅔ"], ["ㅁ", "ㄴ", "ㅇ", "ㄹ", "ㅎ", "ㅗ", "ㅓ", "ㅏ", "ㅣ"], ["shift", "ㅋ", "ㅌ", "ㅊ", "ㅍ", "ㅠ", "ㅜ", "ㅡ", "del"], ["123", "face", "space", "ret"]];
  var WD = { shift: 1.5, del: 1.5, "123": 1.3, face: 1.1, space: 5.6, ret: 2 };
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function glyph(g, k, x, y, up) {
    g.strokeStyle = g.fillStyle = "#111"; g.lineWidth = 1.8; g.lineJoin = g.lineCap = "round"; g.beginPath();
    if (k === "shift") { g.moveTo(x, y - 10); g.lineTo(x + 11, y + 1); g.lineTo(x + 5, y + 1); g.lineTo(x + 5, y + 9); g.lineTo(x - 5, y + 9); g.lineTo(x - 5, y + 1); g.lineTo(x - 11, y + 1); g.closePath(); if (up) g.fill(); g.stroke(); }
    else if (k === "del") { g.moveTo(x - 13, y); g.lineTo(x - 5, y - 8); g.lineTo(x + 12, y - 8); g.lineTo(x + 12, y + 8); g.lineTo(x - 5, y + 8); g.closePath(); g.moveTo(x - 2, y - 4); g.lineTo(x + 6, y + 4); g.moveTo(x + 6, y - 4); g.lineTo(x - 2, y + 4); g.stroke(); }
    else if (k === "face") { g.arc(x, y, 10, 0, 7); g.stroke(); g.beginPath(); g.arc(x - 3.5, y - 3, 1.4, 0, 7); g.arc(x + 3.5, y - 3, 1.4, 0, 7); g.fill(); g.beginPath(); g.arc(x, y + 1, 5, .25, Math.PI - .25); g.stroke(); }
    else if (k === "ret") { g.moveTo(x + 11, y - 7); g.lineTo(x + 11, y + 2); g.lineTo(x - 10, y + 2); g.moveTo(x - 4, y - 4); g.lineTo(x - 10, y + 2); g.lineTo(x - 4, y + 8); g.stroke(); }
    else if (k !== "space") { g.font = '400 ' + (k === "123" ? 19 : 24) + 'px -apple-system,"Apple SD Gothic Neo",Pretendard,"Noto Sans KR",sans-serif'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(k, x, y + 1); }
  }
  /* y = 키보드 윗변, key = 지금 누른 글쇠(없으면 null). g 는 960 폭 좌표로 맞춰져 있어야 함 */
  var ROW = 40;   // 자동완성 줄
  function bar() { return window.KEYSUG && KEYSUG.on() ? ROW : 0; }
  function draw(g, y, key, text, full) {
    var base = SH[key] || key, up = !!SH[key], U = 88, GAP = 8, pop = null;
    g.save(); g.fillStyle = "#d1d3da"; g.fillRect(0, y, 960, H + bar());
    if (bar()) {
      g.fillStyle = "#b9bcc6"; g.fillRect(324, y + 10, 1, 24); g.fillRect(636, y + 10, 1, 24); g.fillStyle = "#111"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '400 19px -apple-system,"Apple SD Gothic Neo",Pretendard,"Noto Sans KR",sans-serif';
      KEYSUG.words(text, full, "ko").forEach(function (w, i) { g.fillText(w, 168 + i * 312, y + 22); }); y += ROW;
    }
    ROWS.forEach(function (row, r) {
      var w = row.map(function (k) { return (WD[k] || 1) * U + ((WD[k] || 1) - 1) * GAP; }), total = w.reduce(function (a, b) { return a + b; }, 0) + GAP * (row.length - 1),
        x = (960 - total) / 2, top = y + 10 + r * 51;
      row.forEach(function (k, i) {
        var label = up && k.length === 1 ? Object.keys(SH).filter(function (s) { return SH[s] === k; })[0] || k : k, hit = k === base || (k === "shift" && up);
        g.fillStyle = "rgba(0,0,0,.25)"; rr(g, x, top + 1, w[i], 43, 7); g.fill();
        g.fillStyle = hit && (k === "space" || k === "ret") ? "#b4b8c1" : "#fff"; rr(g, x, top, w[i], 43, 7); g.fill();
        glyph(g, label, x + w[i] / 2, top + 21.5, up);
        if (hit && k.length === 1) pop = { x: x + w[i] / 2, y: top, t: label };
        x += w[i] + GAP;
      });
    });
    if (pop) { var px = Math.max(36, Math.min(924, pop.x)); g.fillStyle = "rgba(0,0,0,.18)"; rr(g, px - 33, pop.y - 54, 66, 62, 12); g.fill(); g.fillStyle = "#fff"; rr(g, px - 33, pop.y - 56, 66, 62, 12); g.fill();
      g.fillStyle = "#111"; g.font = '400 34px -apple-system,"Apple SD Gothic Neo",Pretendard,"Noto Sans KR",sans-serif'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(pop.t, px, pop.y - 26); }
    g.restore();
  }
  window.KBW = { get H() { return H + bar(); }, draw: draw, strokes: strokes };
})();
