(function () {
  var $ = function (i) { return document.getElementById(i); }, STORE = "kakao_wide_v1", S;
  // ===== 기본 데이터 =====
  var DEF = { room: "소희", un: "58", av: "", avShape: "sq", bar: 1, typing: "우리 관계를 좀 정리했으면 좋겠어", items: [
    { k: "m", t: "야 어디임?", tm: "오후 5시 58분" }
  ]};
  var G = function (p, w) { return '<svg viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg>"; };
  var IC = {
    back: G('<path d="M15 4.5l-7.5 7.500 7.500 7.500"/>', 1.3), search: G('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 1.3),
    box: G('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M9.500 10.500h5"/>', 1.3),
    call: G('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>'),
    menu: G('<path d="M3.500 7h17M3.500 12h17M3.500 17h17"/>', 1.3), plus: '<svg viewBox="0 0 24 24" fill="none" stroke="#8a8a8e" stroke-width="1.4" stroke-linecap="round"><path d="M12 3v18M3 12h18"/></svg>',
    hash: '<svg viewBox="0 0 24 24" fill="none" stroke="#7a7a7e" stroke-width="1.9" stroke-linecap="round"><path d="M9.500 4 7.500 20M16.500 4l-2 16M4.500 9h16M3.500 15h16"/></svg>', chev: G('<path d="M9 5l7 7-7 7"/>', 3),
    smile: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.600" fill="none" stroke="#6e6e72" stroke-width="1.6"/><circle cx="9" cy="10" r="1.2" fill="#6e6e72"/><circle cx="15" cy="10" r="1.2" fill="#6e6e72"/><path d="M7.800 14.200c1.300 2.800 7.100 2.800 8.400 0" stroke="#6e6e72" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>'
  };
  var AVATAR = '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#cfd6dc"/><circle cx="50" cy="38" r="17" fill="#fff"/><path d="M14 100c2-26 20-38 36-38s34 12 36 38z" fill="#fff"/></svg>';
  var TL = '<svg viewBox="0 0 14 20" preserveAspectRatio="none"><path d="M14 0H0C.6 9 5 17 14 20z" fill="#fff"/></svg>';
  var TR = '<svg viewBox="0 0 14 20" preserveAspectRatio="none"><path d="M0 0H14C13.4 9 9 17 0 20z" fill="#ffe600"/></svg>';
  // 프로필 사진: 가운데 정사각형으로 잘라 저장(저장 PNG에서 찌그러짐/깨짐 방지)
  function cropSq(src, cb) {
    var im = new Image(); im.onload = function () {
      var s = Math.min(im.width, im.height), c = document.createElement("canvas"); c.width = c.height = 256;
      c.getContext("2d").drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, 256, 256); cb(hasAlpha(c) ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", 0.97));
    }; im.onerror = function () { cb(src); }; im.src = src;
  }
  // 캔버스에 투명한 픽셀이 있는지 확인(투명 PNG는 JPEG로 저장하면 검게 변함)
  function hasAlpha(c) {
    try { var d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; for (var i = 3; i < d.length; i += 4) if (d[i] < 255) return true; } catch (e) {}
    return false;
  }
  // 보이스톡·페이스톡 말풍선(흰 카드). 그림은 lib/kakao/color-icons.js 와 같은 길
  function callT(m) { return m.st === "end" ? m.d || "00:00" : m.st === "no" ? "취소" : m.st === "miss" ? "부재중" : m.v === "f" ? "페이스톡" : "보이스톡"; }
  function callI(m) {
    var l = (window.KCI || {})["r" + (m.v === "f" ? "vid" : "call") + (m.st === "no" || m.st === "miss" ? "x" : "")] || [];
    return '<svg viewBox="0 0 30 30" fill="none" stroke-linecap="round" stroke-linejoin="round">' + l.map(function (e) { var c = e[1] === "w" ? "#fff" : e[1]; return '<path d="' + e[0] + '" ' + (e[2] ? 'stroke="' + c + '" stroke-width="' + e[2] + '"' : 'fill="' + c + '"') + "/>"; }).join("") + "</svg>";
  }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function persist() { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) {} }

  // 작업 영역은 항상 960px 논리 크기로 고정, 화면 크기는 transform 배율로만 조절
  function fit() { var c = $("cap"), w = $("capWrap"), s = w.clientWidth / 960; c.style.transform = "scale(" + s + ")"; w.style.height = (c.offsetHeight * s) + "px"; }
  window.addEventListener("resize", fit);

  // ===== 미리보기 렌더링 =====
  function render() {
    $("back").innerHTML = IC.back + (S.un ? esc(S.un) : ""); $("title").textContent = (S.mem.length && S.gname) || S.room;
    if (S.mem.length) $("title").append(el("span", "cnt", String(S.mem.length + 2)));   // 단톡 인원 = 상대 + 추가 프로필 + 나
    $("tools").innerHTML = IC.search + IC.box + IC.menu;
    $("cap").classList.toggle("sq", S.avShape === "sq");
    var typed = String(S.typing || "").replace(/\s*\n\s*/g, " "), bar = $("ibar");
    bar.hidden = !S.bar && !S.kb; bar.dataset.text = typed; bar.classList.toggle("has", !!typed);
    $("cap").classList.toggle("withbar", !!(S.bar || S.kb));
    var kb = $("kbd"); kb.hidden = !S.kb; if (S.kb) { kb.height = KBW.H * 2; kb.style.height = KBW.H + "px"; var kg = kb.getContext("2d"); kg.setTransform(2, 0, 0, 2, 0, 0); KBW.draw(kg, 0, null); }
    $("iPlus").innerHTML = IC.plus; $("iSmile").innerHTML = IC.smile; $("iHash").innerHTML = IC.hash;
    var box = $("iText"); box.firstChild.textContent = typed || "메시지 입력"; box.classList.remove("long");
    box.classList.toggle("long", box.firstChild.offsetWidth > box.clientWidth);   // 길면 끝부분이 보이게
    fit();
    var chat = $("chat"); chat.innerHTML = ""; var prev = null;
    S.items.forEach(function (m) {
      if (m.k === "d") { var d = el("div", "date", m.t); d.insertAdjacentHTML("beforeend", IC.chev); chat.append(d); prev = null; return; }
      var me = !!m.me, who = S.mem[m.who - 1] ? m.who : 0, key = me ? "me" : who, first = key !== prev;
      if (m.k !== "t") prev = key;   // 입력중 행은 앞뒤 말풍선 묶음에 영향 없음
      var p = who ? S.mem[who - 1] : { name: S.room, av: S.av };
      var row = el("div", "row" + (me ? " me" : "") + (first ? " first tail" : "")), col = el("div", "col");
      if (!me) {
        if (first) { var av = el("div", "av"); if (p.av) { var ai = document.createElement("img"); ai.src = p.av; ai.alt = ""; av.append(ai); } else av.innerHTML = AVATAR; row.append(av); col.append(el("div", "name", p.name)); }
        else row.append(el("div", "sp"));
      }
      if (m.k === "t") { row.classList.add("typ"); row.dataset.sec = m.sec || 1.5; }
      var line = el("div", "line"), bb = el("div", "b" + (m.k === "t" ? " tb" : m.img ? " img" : ""), m.img || m.k === "t" ? null : String(m.t == null ? "" : m.t).replace(/^\s+|\s+$/g, ""));
      if (m.k === "t") bb.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>';
      if (m.k === "c") { bb.className = "b cl"; bb.innerHTML = callI(m) + "<span>" + esc(callT(m)) + "</span>"; }
      if (m.img) { var im = document.createElement("img"); im.src = m.img; bb.append(im); sizeImg(im, m); }
      line.append(bb);
      if (m.tm || m.rd) { var tm = el("div", "tm"); if (m.rd) tm.append(el("span", "rd", "1")); tm.append(m.tm || ""); line.append(tm); }
      col.append(line); row.append(col); chat.append(row);
      if (first && !m.img && m.k !== "c" && window.KBubble) KBubble.attach(bb);
    });
    layoutBubbles();
    fit(); // 말풍선이 모두 그려진 뒤에 높이를 맞춰야 긴 대화에서도 배경이 끝까지 이어짐
  }
  if (window.ResizeObserver) new ResizeObserver(function () { fit(); }).observe($("cap"));

  // 사진 크기(%)와 위치(가로·세로): 기본 크기는 예전처럼 288px 안에 맞추고(작은 사진은 원래 크기), 거기에 배율을 곱함.
  // 크기는 자리를 차지하고, 가로 위치는 그림만 옮김(화면 밖으로 나가면 잘림), 아래로 옮기면 그만큼 높이가 늘어남. 단위는 화면 폭 960px 기준 칸(--u = 9.6px)
  function sizeImg(im, m) {
    im.style.position = "relative";
    im.style.left = "calc(var(--u)*" + (+m.ix || 0) + ")"; im.style.top = "calc(var(--u)*" + (+m.iy || 0) + ")";
    // 아래로 옮긴 만큼 말풍선 높이를 늘려서, 대화 영역이 같이 늘어나고 사진이 아래에서 잘리지 않게 함
    if (im.parentNode) im.parentNode.style.paddingBottom = (+m.iy || 0) > 0 ? "calc(var(--u)*" + (+m.iy) + ")" : "";
    var w = m.iw || im.naturalWidth, h = m.ih || im.naturalHeight, s = (+m.isz || 100) / 100;
    if (!w || !h) { im.onload = function () { m.iw = im.naturalWidth; m.ih = im.naturalHeight; sizeImg(im, m); persist(); fit(); }; return; }   // 예전에 올린 사진은 크기를 읽은 뒤 적용
    var f = Math.min(1, 288 / w, 288 / h) / 9.6 * s;
    im.style.maxWidth = im.style.maxHeight = "none";
    im.style.width = "calc(var(--u)*" + (w * f).toFixed(3) + ")"; im.style.height = "calc(var(--u)*" + (h * f).toFixed(3) + ")";
  }

  // 말풍선의 줄바꿈과 너비는 브라우저 레이아웃에 맡김.
  // 띄어쓰기나 canvas 측정값으로 줄을 재조립하지 않고, CSS padding으로 내부 여백을 확보한다.
  function layoutBubbles() {
    Array.prototype.forEach.call($("chat").querySelectorAll(".b"), function (b) {
      if (b.querySelector("img")) return;
      if (b.classList.contains("cl")) return;
      b.style.width = "fit-content";
      b.style.whiteSpace = "pre-wrap";
    });
  }

  // ===== 편집기 =====
  function list() {
    $("list").innerHTML = S.items.map(function (m, i) {
      var who = function () { return '<label>보낸 사람<select data-f="who">' + [S.room || "상대"].concat(S.mem.map(function (p, j) { return p.name || "프로필 " + (j + 2); })).map(function (n, j) { return '<option value="' + j + '"' + (!m.me && (S.mem[m.who - 1] ? m.who : 0) === j ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("") + '<option value="me"' + (m.me ? " selected" : "") + '>나</option></select></label>'; };
      var ops = '<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div>';
      if (m.k === "t") return '<div class="pe" data-i="' + i + '"><div class="r2">' + who() + '<label>입력중 시간(초)<input data-f="sec" type="number" min="0.5" max="10" step="0.1" value="' + esc(m.sec || 1.5) + '"></label></div><p style="font-size:12px;color:#888;margin:4px 0 0">💬 입력중… 효과 · 영상에서만 보이고 PNG에는 나오지 않아요. 바로 다음 말풍선 직전에 표시돼요.</p>' + ops + "</div>";
      var op = function (v, l, cur) { return '<option value="' + v + '"' + (v === cur ? " selected" : "") + ">" + l + "</option>"; };
      if (m.k === "c") return '<div class="pe" data-i="' + i + '"><div class="r2">' + who() + '<label>시간<input data-f="tm" value="' + esc(m.tm) + '"></label></div><div class="r2"><label>통화 종류<select data-f="v">' + op("v", "보이스톡", m.v || "v") + op("f", "페이스톡", m.v) + '</select></label><label>내용<select data-f="st">' + op("on", "통화 시작", m.st || "on") + op("end", "통화 시간", m.st) + op("no", "취소", m.st) + op("miss", "부재중", m.st) + "</select></label></div>" + (m.st === "end" ? '<label>통화 시간<input data-f="d" value="' + esc(m.d || "03:27") + '"></label>' : "") + '<label class="chk"><input type="checkbox" data-f="rd"' + (m.rd ? " checked" : "") + ">안읽음</label>" + ops + "</div>";
      if (m.k === "d") return '<div class="pe" data-i="' + i + '"><label>날짜 구분선<input data-f="t" value="' + esc(m.t) + '"></label>' + ops + "</div>";
      return '<div class="pe" data-i="' + i + '"><div class="r2"><label>보낸 사람<select data-f="who">' + [S.room || "상대"].concat(S.mem.map(function (p, j) { return p.name || "프로필 " + (j + 2); })).map(function (n, j) { return '<option value="' + j + '"' + (!m.me && (S.mem[m.who - 1] ? m.who : 0) === j ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("") + '<option value="me"' + (m.me ? " selected" : "") + '>나</option></select></label>' +
        '<label>시간<input data-f="tm" value="' + esc(m.tm) + '"></label></div><label class="chk"><input type="checkbox" data-f="rd"' + (m.rd ? " checked" : "") + '>안읽음</label>' +
        '<label>내용<textarea rows="2" data-f="t">' + esc(m.t) + "</textarea></label>" +
        '<label class="file">사진 보내기<input type="file" accept="image/*" data-f="img"></label>' +
        (m.img ? '<div class="imgc">' +
          '<label>사진 크기 <b>' + (+m.isz || 100) + '%</b><input type="range" data-f="isz" min="20" max="300" step="5" value="' + (+m.isz || 100) + '"></label>' +
          '<label>가로 위치 <b>' + (+m.ix || 0) + '</b><input type="range" data-f="ix" min="-60" max="60" step="0.5" value="' + (+m.ix || 0) + '"></label>' +
          '<label>세로 위치 <b>' + (+m.iy || 0) + '</b><input type="range" data-f="iy" min="-40" max="40" step="0.5" value="' + (+m.iy || 0) + '"></label>' +
          '<div class="ops"><button type="button" class="xb sm" data-a="ir">크기·위치 초기화</button><button type="button" class="xb sm" data-a="ri">사진 빼기</button></div></div>' : "") + ops + "</div>";
    }).join("");
  }
  function members() {
    $("mems").innerHTML = S.mem.map(function (p, i) {
      return '<div class="pe" data-i="' + i + '"><label>이름<input data-f="name" value="' + esc(p.name) + '"></label><label class="file">프로필 사진' + (p.av ? " (등록됨)" : "") + '<input type="file" accept="image/*" data-f="av"></label><div class="ops"><button type="button" class="xb">✕ 삭제</button></div></div>';
    }).join("");
  }
  function load(reset) {
    if (reset) { try { localStorage.removeItem(STORE); } catch (e) {} S = JSON.parse(JSON.stringify(DEF)); }
    else { try { var v = localStorage.getItem(STORE); S = v ? JSON.parse(v) : JSON.parse(JSON.stringify(DEF)); if (!S || !Array.isArray(S.items)) throw 0; } catch (e) { S = JSON.parse(JSON.stringify(DEF)); } }
    if (!Array.isArray(S.mem)) S.mem = [];
    $("iKb").checked = !!S.kb; $("iBar").value = S.bar ? "1" : "0"; $("iType").value = S.typing || ""; $("iGname").value = S.gname || ""; members(); $("iRoom").value = S.room; $("iUn").value = S.un; $("iAvShape").value = S.avShape === "sq" ? "sq" : "circle"; list(); render();
    if (S.av && !S.avSq) cropSq(S.av, function (u) { S.av = u; S.avSq = 1; persist(); render(); });
  }
  $("iRoom").oninput = function () { S.room = this.value; persist(); list(); render(); };
  $("iKb").onchange = function () { S.kb = this.checked ? 1 : 0; persist(); render(); };
  $("iBar").onchange = function () { S.bar = +this.value; persist(); render(); };
  $("iType").oninput = function () { S.typing = this.value; persist(); render(); };
  $("iGname").oninput = function () { S.gname = this.value; persist(); render(); };
  $("addMem").onclick = function () { S.mem.push({ name: "친구" + (S.mem.length + 1), av: "" }); persist(); members(); list(); render(); };
  $("mems").addEventListener("input", function (e) {
    if (e.target.dataset.f !== "name") return;
    S.mem[+e.target.closest(".pe").dataset.i].name = e.target.value; persist(); list(); render();
  });
  $("mems").addEventListener("change", function (e) {
    var f = e.target.files && e.target.files[0]; if (!f) return;
    var p = S.mem[+e.target.closest(".pe").dataset.i], r = new FileReader();
    r.onload = function () { cropSq(r.result, function (u) { p.av = u; persist(); members(); render(); }); }; r.readAsDataURL(f);
  });
  $("mems").addEventListener("click", function (e) {
    if (!e.target.closest("button")) return;
    var i = +e.target.closest(".pe").dataset.i; S.mem.splice(i, 1);
    // 지운 사람의 말풍선은 첫 번째 상대에게, 뒤 번호는 한 칸씩 당김
    S.items.forEach(function (m) { if (m.who === i + 1) m.who = 0; else if (m.who > i + 1) m.who--; });
    persist(); members(); list(); render();
  });
  $("iUn").oninput = function () { S.un = this.value; persist(); render(); };
  $("iAvShape").onchange = function () { S.avShape = this.value; persist(); render(); };
  $("iAv").onchange = function () { var f = this.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { cropSq(r.result, function (u) { S.av = u; S.avSq = 1; persist(); render(); }); }; r.readAsDataURL(f); };
  $("list").addEventListener("input", function (e) {
    var pe = e.target.closest(".pe"), f = e.target.dataset.f; if (!pe || !f) return;
    if (f === "img") return;
    var m = S.items[+pe.dataset.i];
    if (e.target.type === "range") {   // 사진 크기·위치 바: 말풍선을 다시 그리지 않고 사진만 바로 갱신(큰 사진도 끊기지 않게)
      m[f] = +e.target.value;
      var lab = e.target.parentNode.querySelector("b"); if (lab) lab.textContent = m[f] + (f === "isz" ? "%" : "");
      var im = $("chat").children[+pe.dataset.i], ie = im && im.querySelector(".b.img img");
      if (ie) { sizeImg(ie, m); fit(); } else render();
      clearTimeout(persist.t); persist.t = setTimeout(persist, 250);
      return;
    }
    if (f === "who") { m.me = e.target.value === "me" ? 1 : 0; m.who = +e.target.value || 0; }
    else m[f] = f === "rd" ? (e.target.checked ? 1 : 0) : f === "sec" ? Math.max(0.5, Math.min(10, +e.target.value || 1.5)) : e.target.value;
    if (f === "st" && m.st === "end" && !m.d) m.d = "03:27";
    persist(); if (f === "st") list(); render();
  });
  $("list").addEventListener("click", function (e) {
    var b = e.target.closest("[data-a]"), pe = e.target.closest(".pe"); if (!b || !pe) return;
    var i = +pe.dataset.i, a = b.dataset.a;
    if (a === "ri") { var it = S.items[i]; delete it.img; delete it.iw; delete it.ih; delete it.isz; delete it.ix; delete it.iy; }
    else if (a === "ir") { var it2 = S.items[i]; it2.isz = 100; it2.ix = 0; it2.iy = 0; }
    else if (a === "x") S.items.splice(i, 1);
    else { var j = a === "u" ? i - 1 : i + 1; if (j < 0 || j >= S.items.length) return; var t = S.items[i]; S.items[i] = S.items[j]; S.items[j] = t; }
    persist(); list(); render();
  });
  // 사진 줄이기: 투명한 부분이 있으면 PNG로 유지(JPEG로 바꾸면 투명이 검은색이 됨), 없으면 JPEG
  function shrink(file, cb) {
    var r = new FileReader();
    r.onload = function () { var im = new Image(); im.onload = function () {
      var draw = function (lim) {
        var k = Math.min(1, lim / Math.max(im.width, im.height)), c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k));
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); return c;
      };
      var c = draw(2400), alpha = hasAlpha(c);
      if (alpha) c = draw(1600);   // 투명 사진은 PNG라 용량이 커서 조금 더 줄임
      cb(alpha ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", 0.97), c.width, c.height);
    }; im.src = r.result; };
    r.readAsDataURL(file);
  }
  $("list").addEventListener("change", function (e) {
    var pe = e.target.closest(".pe"); if (!pe || e.target.dataset.f !== "img" || !e.target.files[0]) return;
    shrink(e.target.files[0], function (u, w, h) {
      var m = S.items[+pe.dataset.i]; m.img = u; m.iw = w; m.ih = h; m.isz = 100; m.ix = 0; m.iy = 0;   // 새 사진은 크기·위치 초기화
      persist(); list(); render();
    });
  });
  document.querySelectorAll("[data-add]").forEach(function (b) {
    b.onclick = function () {
      var k = b.dataset.add;
      S.items.push(k === "d" ? { k: "d", t: "2026년 1월 1일 목요일" } : k === "t" ? { k: "t", me: 0, who: 0, sec: 1.5 } : k === "c" ? { k: "c", me: 1, who: 0, v: "v", st: "on", tm: "" } : { k: "m", me: 0, t: "", tm: "" });
      persist(); list(); render(); window.scrollTo(0, document.body.scrollHeight);
    };
  });
  $("reset").onclick = function () { load(true); };
  // ===== PNG 저장: 프리뷰 DOM 하나를 단일 엔진(html-to-image)으로 캡처 =====
  // 프리뷰 실제 너비 기준으로 pixelRatio만 키워서 고해상도 저장 (레이아웃은 건드리지 않음)
  var EXPORT_W = 5120;
  function capture(cap) {
    var fontsReady = document.fonts ? Promise.all([document.fonts.load("500 16px Pretendard"), document.fonts.load("600 16px Pretendard"), document.fonts.load("700 16px Pretendard")]).then(function () { return document.fonts.ready; }) : Promise.resolve();
    var prev=cap.style.transform;cap.style.transform="none";
    return fontsReady.then(function(){
      var imgs=[].slice.call(cap.querySelectorAll("img"));
      return Promise.all(imgs.map(function(im){return im.decode?im.decode().catch(function(){}):Promise.resolve()}));
    }).then(function(){return htmlToImage.toCanvas(cap,{pixelRatio:EXPORT_W/960,cacheBust:true})})
      .finally(function(){cap.style.transform=prev});
  }
  function savePng(btn, mode) {
    var t = btn.textContent, cap = $("cap"); btn.disabled = true; btn.textContent = "저장 중...";
    fit();
    capture(cap).then(function (c) {
      c.toBlob(function (bl) {
        var a = document.createElement("a"); a.href = URL.createObjectURL(bl);
        var d = new Date(), p2 = function (n) { return String(n).padStart(2, "0"); };
        var stamp = d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + "-" + p2(d.getHours()) + p2(d.getMinutes()) + p2(d.getSeconds());
        var rand = Math.random().toString(36).slice(2, 8).padEnd(6, "0");
        var kind = mode === "tp" ? "-transparent" : mode === "bg" ? "-background" : "";
        a.download = "kakao-chat-16x9" + kind + "-" + stamp + "-" + rand + ".png";
        document.body.appendChild(a); a.click(); a.remove();
      });
    }).catch(function () { alert("PNG 저장에 실패했습니다."); })
      .then(function () { btn.disabled = false; btn.textContent = t; });
  }
  $("save").onclick = function () { savePng(this); };

  load(false);
  if (document.fonts) document.fonts.ready.then(function () { render(); });
})();
