(function () {
  var $ = function (i) { return document.getElementById(i); }, STORE = "kakao_chat_v2", S;
  // ===== 기본 데이터 =====
  var DEF = { room: "한소율", un: "327", av: "", comp: true, ctxt: "메시지 입력", items: [
    { k: "d", t: "2026년 11월 16일 월요일" },
    { k: "m", me: 1, t: "야 오늘 과제 제출 언제까지임" },
    { k: "m", me: 1, t: "ㅇㅈㅇㅈ", tm: "오후 11:20" },
    { k: "m", t: "내일 오전 9시까지" },
    { k: "m", t: "나도 아직 못함..ㅠㅠ", tm: "오후 11:21" },
    { k: "m", me: 1, t: "망했다", tm: "오후 11:22" },
    { k: "d", t: "2026년 11월 17일 화요일" },
    { k: "m", me: 1, t: "어제 자료 고마워ㅠㅠ" },
    { k: "m", me: 1, t: "덕분에 제때 냈음", tm: "오전 8:47" },
    { k: "m", t: "다행이다ㅋㅋ" },
    { k: "m", t: "오늘 점심 뭐 먹을래?", tm: "오전 8:50" },
    { k: "m", me: 1, t: "학식 아니면 다 좋음" },
    { k: "m", me: 1, t: "ㅎㅎㅎㅎㅎ", tm: "오전 10:33", rd: 1 }
  ]};
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function persist() { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) {} }

  // ===== 미리보기 렌더링 =====
  /* 영상 시간표: 위에서부터 하나씩. 키보드를 켜면 내 글은 입력칸에 치고 보내기를 누른 뒤 올라감 */
  function rate(x) { return Math.min(15, Math.max(9, KY.strokes(x).length / 3.2)) * ({ slow: .55, fast: 1.8 }[S.sp] || 1); }   // 치는 속도
  function plan() {
    var t = .6, L = S.items.map(function (m) {
      var e = { m: m };
      if (m.k === "d") { e.at = t; t += .5; }
      else if (m.k === "t") { e.at = t; e.end = t + Math.max(.5, +m.sec || 1.5); t = e.end; }
      else if (m.k === "c") { e.at = t; t += 1.1; }
      else if (m.me && S.kb && !m.img && String(m.t || "").trim()) {
        e.ty = t; e.rt = rate(m.t); e.send = KY.ty(0, t, KY.strokes(m.t), e.rt).end + .35; e.at = e.send + .03; t = e.at + .8;
      } else { e.at = t; t += m.me ? 1 : Math.min(2, .9 + String(m.t || "").length * .03); }
      return e;
    });
    return { L: L, sec: Math.round((t + 1) * 30) / 30 };
  }
  /* 입력 중: 점 세 개가 차례로 튀어오름 */
  function dots(t) {
    return { w: 58, h: 38, t: 1, f: function (x, y) { for (var i = 0; i < 3; i++) { var p = ((t * 1.5 - i * .16) % 1 + 1) % 1, v = p < .55 ? Math.sin(p / .55 * Math.PI) : 0; K.cir(x + 17 + i * 12, y + 19 - v * 3.5, 3.6, "rgba(90,98,108," + (.4 + .55 * v) + ")"); } } };
  }
  /* 통화 말풍선 글: 시작 · 통화 시간 · 취소 · 부재중 */
  function callT(m) { return m.st === "end" ? m.d || "00:00" : m.st === "no" ? "취소" : m.st === "miss" ? "부재중" : m.v === "f" ? "페이스톡" : "보이스톡"; }
  // ===== 미리보기 렌더링 (영상일 때는 KV.anim.u 초의 모습) =====
  function paint() {
    KV.img("kav1", S.av);
    var cut = window.KEYSUG ? KEYSUG.cut() : 0, an = KV.anim, t = an ? an.u : 0, P = an ? an.P : null, lines = [], typed = "", keys = { h: {} }, send = 0, press = 0, caret = S.kb ? 1 : 0;
    S.items.forEach(function (m, i) {
      var e = P && P.L[i], k = 1;
      if (e) {
        if (e.ty != null && t >= e.ty && t < e.send) {
          var y = KY.ty(t, e.ty, KY.strokes(m.t), e.rt); typed = y.s; keys = y;
          send = Math.max(send, K.E(t, e.ty + .05, .12) - K.E(t, e.send, .12)); press = Math.max(press, K.press(t, e.send - .13));
          caret = y.done ? KY.blink(t, 0) : 1;
        }
        if (t < e.at) return;
        k = K.S(t, e.at, .42, 1);
        if (e.end != null) { if (t > e.end + .2) return; k *= 1 - K.E(t, e.end, .2); }
      }
      if (m.k === "t") { if (!e) return; lines.push([m.me ? { me: 1, s: " ", tm: " ", c: dots(t - e.at) } : { u: 1, s: " ", tm: " ", c: dots(t - e.at) }, k, { ta: 0, n: S.room }]); return; }
      if (m.k === "d") { lines.push([{ day: m.t }, k]); return; }
      var q = { s: m.t || " ", tm: m.tm || " " }; if (m.me) { q.me = 1; if (m.rd) q.rd = 1; } else q.u = 1;
      if (m.img) { var im = KV.pic(m.img), w = 210, h = im ? Math.min(300, w * im.naturalHeight / im.naturalWidth) : 210;
        q.c = { w: w, h: h, nb: 1, f: function (x, y) { if (im) K.clip(x, y, w, h, 16, function () { K.cover(im, x, y, w, h); }); else K.rr(x, y, w, h, 16, "#dde3ea"); } }; }
      if (m.k === "c") q.c = KK.CD.call(callT(m), "", (m.v === "f" ? "vid" : "call") + (m.st === "no" || m.st === "miss" ? "x" : ""));
      lines.push([q, k, { ta: m.tm || q.rd ? 1 : 0, n: S.room }]);
    });
    if (an && S.kb && !typed) caret = KY.blink(t, 0);
    KK.chat(lines, { ti: S.room, nc: !S.comp && !S.kb, ph: S.ctxt != null ? S.ctxt : "메시지 입력", k: S.kb ? 1 - cut / 314 : 0, s: typed, on: caret, sk: send, ps: press, over: function () { if (S.un) K.txt(S.un, 66, 86, 16, 500, null); } });
    if (S.kb) { if (window.KEYSUG) KEYSUG.fit = 1; IG.kb(1, keys); }
    if (an && S.kb && window.TOUCH) P.L.forEach(function (e) { if (e && e.ty != null) TOUCH.hit(K.c(), t, e.send - .05, 357, IG.KT - 31 + cut); });
  }
  /* MP4: 사진을 다 읽은 뒤 만듦 */
  function video() {
    var P = plan(), pics = S.items.map(function (m) { return m.img; }).filter(Boolean);
    return { sec: P.sec, name: "kakao-chat" + (S.kb ? "-keyboard" : ""), anim: function (u) { return { u: u, P: P }; },
      ready: new Promise(function (ok) { var t0 = Date.now(); (function w() { if (pics.every(function (d) { return KV.pic(d); }) || Date.now() - t0 > 6000) ok(); else setTimeout(w, 60); })(); }) };
  }
  function render() {
    if (S.comp === undefined) S.comp = true;
    if ($("iComp")) $("iComp").checked = !!S.comp; if ($("iKb")) $("iKb").checked = !!S.kb; if ($("iSp")) { $("iSp").value = S.sp || "mid"; $("spBox").hidden = !S.kb; } $("ctxtBox").hidden = !S.comp;
    if (paint.on) KV.redraw(); else { paint.on = 1; KV.draw(paint); }
  }

  // ===== 편집기 =====
  function list() {
    $("list").innerHTML = S.items.map(function (m, i) {
      var ops = '<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div>';
      if (m.k === "d") return '<div class="pe" data-i="' + i + '"><label>날짜 구분선<input data-f="t" value="' + esc(m.t) + '"></label>' + ops + "</div>";
      var who = '<label>보낸 사람<select data-f="me"><option value="0"' + (m.me ? "" : " selected") + '>상대</option><option value="1"' + (m.me ? " selected" : "") + '>나</option></select></label>';
      var op = function (v, l, cur) { return '<option value="' + v + '"' + (v === cur ? " selected" : "") + ">" + l + "</option>"; };
      if (m.k === "t") return '<div class="pe" data-i="' + i + '"><div class="r2">' + who + '<label>입력중 시간(초)<input data-f="sec" type="number" min="0.5" max="10" step="0.1" value="' + esc(m.sec || 1.5) + '"></label></div><p style="font-size:12px;color:#888;margin:4px 0 8px">입력중 효과 · 영상에서만 보이고 PNG에는 나오지 않아요.</p>' + ops + "</div>";
      if (m.k === "c") return '<div class="pe" data-i="' + i + '"><div class="r2">' + who + '<label>시간<input data-f="tm" value="' + esc(m.tm) + '"></label></div><div class="r2"><label>통화 종류<select data-f="v">' + op("v", "보이스톡", m.v || "v") + op("f", "페이스톡", m.v) + '</select></label><label>내용<select data-f="st">' + op("on", "통화 시작", m.st || "on") + op("end", "통화 시간", m.st) + op("no", "취소", m.st) + op("miss", "부재중", m.st) + "</select></label></div>" + (m.st === "end" ? '<label>통화 시간<input data-f="d" value="' + esc(m.d || "03:27") + '"></label>' : "") + '<label class="chk"><input type="checkbox" data-f="rd"' + (m.rd ? " checked" : "") + ">안읽음</label>" + ops + "</div>";
      return '<div class="pe" data-i="' + i + '"><div class="r2"><label>보낸 사람<select data-f="me"><option value="0"' + (m.me ? "" : " selected") + '>상대</option><option value="1"' + (m.me ? " selected" : "") + '>나</option></select></label>' +
        '<label>시간<input data-f="tm" value="' + esc(m.tm) + '"></label></div><label class="chk"><input type="checkbox" data-f="rd"' + (m.rd ? " checked" : "") + '>안읽음</label>' +
        '<label>내용<textarea rows="2" data-f="t">' + esc(m.t) + "</textarea></label>" +
        '<label class="file">사진 보내기<input type="file" accept="image/*" data-f="img"></label>' +
        (m.img ? '<button type="button" class="xb sm" data-a="ri">사진 빼기</button>' : "") + ops + "</div>";
    }).join("");
  }
  function load(reset) {
    if (reset) { try { localStorage.removeItem(STORE); } catch (e) {} S = JSON.parse(JSON.stringify(DEF)); }
    else { try { var v = localStorage.getItem(STORE); S = v ? JSON.parse(v) : JSON.parse(JSON.stringify(DEF)); if (!S || !Array.isArray(S.items)) throw 0; } catch (e) { S = JSON.parse(JSON.stringify(DEF)); } }
    $("iRoom").value = S.room; $("iUn").value = S.un; $("iCtxt").value = S.ctxt != null ? S.ctxt : "메시지 입력"; list(); render();
  }
  $("iRoom").oninput = function () { S.room = this.value; persist(); render(); };
  $("iUn").oninput = function () { S.un = this.value; persist(); render(); };
  $("iComp").onchange = function () { S.comp = this.checked; persist(); render(); };
  $("iKb").onchange = function () { S.kb = this.checked; $("spBox").hidden = !S.kb; persist(); render(); };
  $("iSp").onchange = function () { S.sp = this.value; persist(); render(); };
  $("iCtxt").oninput = function () { S.ctxt = this.value; persist(); render(); };
  $("iAv").onchange = function () { var f = this.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { S.av = r.result; persist(); render(); }; r.readAsDataURL(f); };
  $("list").addEventListener("input", function (e) {
    var pe = e.target.closest(".pe"), f = e.target.dataset.f; if (!pe || !f) return;
    if (f === "img") return;
    var m = S.items[+pe.dataset.i];
    m[f] = f === "me" ? +e.target.value : f === "rd" ? (e.target.checked ? 1 : 0) : e.target.value;
    if (f === "st" && m.st === "end" && !m.d) m.d = "03:27";
    persist(); if (f === "st") list(); render();
  });
  $("list").addEventListener("click", function (e) {
    var b = e.target.closest("[data-a]"), pe = e.target.closest(".pe"); if (!b || !pe) return;
    var i = +pe.dataset.i, a = b.dataset.a;
    if (a === "ri") delete S.items[i].img;
    else if (a === "x") S.items.splice(i, 1);
    else { var j = a === "u" ? i - 1 : i + 1; if (j < 0 || j >= S.items.length) return; var t = S.items[i]; S.items[i] = S.items[j]; S.items[j] = t; }
    persist(); list(); render();
  });
  function shrink(file, cb) {
    var r = new FileReader();
    r.onload = function () { var im = new Image(); im.onload = function () {
      var k = Math.min(1, 2400 / Math.max(im.width, im.height)), c = document.createElement("canvas");
      c.width = im.width * k; c.height = im.height * k; var x=c.getContext("2d"); x.imageSmoothingEnabled=true; x.imageSmoothingQuality="high"; x.drawImage(im, 0, 0, c.width, c.height); cb(c.toDataURL("image/jpeg", 0.97));
    }; im.src = r.result; };
    r.readAsDataURL(file);
  }
  $("list").addEventListener("change", function (e) {
    var pe = e.target.closest(".pe"); if (!pe || e.target.dataset.f !== "img" || !e.target.files[0]) return;
    shrink(e.target.files[0], function (u) { S.items[+pe.dataset.i].img = u; persist(); list(); render(); });
  });
  document.querySelectorAll("[data-add]").forEach(function (b) {
    b.onclick = function () {
      var k = b.dataset.add;
      S.items.push(k === "d" ? { k: "d", t: "2026년 1월 1일 목요일" } : k === "t" ? { k: "t", me: 0, sec: 1.5 } : k === "c" ? { k: "c", me: 1, v: "v", st: "on", tm: "" } : { k: "m", me: 0, t: "", tm: "" });
      persist(); list(); render(); window.scrollTo(0, document.body.scrollHeight);
    };
  });
  $("reset").onclick = function () { load(true); };
  $("save").onclick = function () { KV.png("kakao-chat", this); };
  VIDEO(video);
  load(false);
})();
