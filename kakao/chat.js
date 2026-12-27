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
  function paint() {
    KV.img("kav1", S.av);
    var lines = S.items.map(function (m) {
      if (m.k === "d") return [{ day: m.t }];
      var q = { s: m.t || " ", tm: m.tm || " " }; if (m.me) { q.me = 1; if (m.rd) q.rd = 1; } else q.u = 1;
      if (m.img) { var im = KV.pic(m.img), w = 210, h = im ? Math.min(300, w * im.naturalHeight / im.naturalWidth) : 210;
        q.c = { w: w, h: h, nb: 1, f: function (x, y) { if (im) K.clip(x, y, w, h, 16, function () { K.cover(im, x, y, w, h); }); else K.rr(x, y, w, h, 16, "#dde3ea"); } }; }
      return [q, 1, { ta: m.tm || q.rd ? 1 : 0, n: S.room }];
    });
    KK.chat(lines, { ti: S.room, nc: !S.comp, ph: S.ctxt != null ? S.ctxt : "메시지 입력", over: function () { if (S.un) K.txt(S.un, 66, 86, 16, 500, null); } });
  }
  function render() {
    if (S.comp === undefined) S.comp = true;
    if ($("iComp")) $("iComp").checked = !!S.comp; $("ctxtBox").hidden = !S.comp;
    if (paint.on) KV.redraw(); else { paint.on = 1; KV.draw(paint); }
  }

  // ===== 편집기 =====
  function list() {
    $("list").innerHTML = S.items.map(function (m, i) {
      var ops = '<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div>';
      if (m.k === "d") return '<div class="pe" data-i="' + i + '"><label>날짜 구분선<input data-f="t" value="' + esc(m.t) + '"></label>' + ops + "</div>";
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
  $("iCtxt").oninput = function () { S.ctxt = this.value; persist(); render(); };
  $("iAv").onchange = function () { var f = this.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { S.av = r.result; persist(); render(); }; r.readAsDataURL(f); };
  $("list").addEventListener("input", function (e) {
    var pe = e.target.closest(".pe"), f = e.target.dataset.f; if (!pe || !f) return;
    if (f === "img") return;
    var m = S.items[+pe.dataset.i];
    m[f] = f === "me" ? +e.target.value : f === "rd" ? (e.target.checked ? 1 : 0) : e.target.value;
    persist(); render();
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
      S.items.push(k === "d" ? { k: "d", t: "2026년 1월 1일 목요일" } : { k: "m", me: 0, t: "", tm: "" });
      persist(); list(); render(); window.scrollTo(0, document.body.scrollHeight);
    };
  });
  $("reset").onclick = function () { load(true); };
  $("save").onclick = function () { KV.png("kakao-chat", this); };
  load(false);
})();
