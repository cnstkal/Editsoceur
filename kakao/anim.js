/* 채팅 애니메이션(카카오톡 16:9 방식): 채팅이 아래에서 하나씩 올라오는 미리보기 + 영상 저장 */
(function () {
  var SELF = document.currentScript.src;
  var $ = function (i) { return document.getElementById(i); };
  var CH = function () { return (window.CHAT_ANIM && window.CHAT_ANIM.list) ? document.querySelector(window.CHAT_ANIM.list) : $("chat"); };
  var W = 3840, H = 2160, K = W / 960, FPS = 30;   // 960x540 논리 화면을 4배(4K)로 출력
  var RISE = 0.5, LEAD = 0.5, TAIL = 2.2;          // 올라오는 시간 / 시작 전 / 마지막 정지(초)
  var LONGK = 2;                                   // "길게" 모드 고정 배율: 가로 960*2 = 1920px 고정, 세로만 대화 길이만큼
  var BOTPAD = 14;                                 // 16:9 고정: 마지막 말풍선 아래 여백(960x540 기준, 말풍선 꼬리 12px 포함해서 이 정도는 필요)
  var GAP = 23;                                  // 상단바와 첫 말풍선 사이 간격(960x540 기준)
  var MINGAP = 8, MINPAD = 10;                     // 짧은 대화를 상단바째 담을 때 줄일 수 있는 위·아래 여백
  var OPT = window.CHAT_ANIM || { bg: "#9dbfd5", file: "kakao-chat" };   // 아이메시지도 같이 씀
  var SPEEDS = [["느리게", 1.35], ["보통", 1], ["빠르게", 0.75]];
  var MUXER = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js";

  // ----- 프리뷰를 한 번만 캡처해서 상단바 / 말풍선 레이어를 만든다 -----
  function snapshot() {
    var cap = $("cap"), had = cap.className, prev = cap.style.transform;
    var imgs = [].slice.call(cap.querySelectorAll("img"));
    var ready = Promise.all([document.fonts ? document.fonts.ready : 0].concat(imgs.map(function (i) { return i.decode ? i.decode().catch(function () {}) : 0; })));
    // 테마 클래스(초록, 둥근 프로필 등)는 유지하고 저장 모드 클래스만 뺌
    var base = had.replace(/\s*\b(tp|bgonly)\b/g, "");
    function shot(cls, ratio) {
      cap.className = cls; cap.style.transform = "none";
      var o = { pixelRatio: ratio, cacheBust: true };
      // 사파리는 첫 캡처에서 이미지가 빠지는 경우가 있어 한 번 미리 그린다
      var warm = imgs.length ? htmlToImage.toCanvas(cap, o) : Promise.resolve();
      return warm.then(function () { return htmlToImage.toCanvas(cap, o); });
    }
    var r = {};
    return ready.then(function () {
      cap.className = base; cap.style.transform = "none";
      var top = cap.getBoundingClientRect().top, chat = CH();
      r.height = cap.offsetHeight;
      r.kbH = window.KBW && cap.querySelector(".kbd:not([hidden])") ? KBW.H : 0;   // 키보드 켜기
      r.head = cap.querySelector(".head").offsetHeight;
      r.pad = parseFloat(getComputedStyle(chat).paddingBottom);
      r.items = [].filter.call(chat.children, function (n) { return !n.classList.contains("typ"); }).map(function (n) {
        var b = n.getBoundingClientRect(), pic = n.querySelector(".b.img img");
        // 사진을 위치 바로 옮겼으면 옮긴 자리까지 한 칸으로 봐서, 애니메이션에서 사진이 행 밖으로 잘리지 않게 함
        if (pic) { var pb = pic.getBoundingClientRect(); b = { top: Math.min(b.top, pb.top), bottom: Math.max(b.bottom, pb.bottom) }; }
        var bb = n.querySelector(".b");
        return { say: n.classList.contains("me") && !pic && bb && !bb.classList.contains("cl") ? bb.textContent : "", top: b.top - top, bottom: b.bottom - top, len: n.textContent.length, date: n.classList.contains("date"), extra: n.classList.contains("tail") ? 12 : 2 }; });
      // 대화가 아주 길면 브라우저 캔버스 한계를 넘지 않도록 배율을 낮춤
      r.ratio = Math.min(K, Math.sqrt(16000000 / (960 * r.height)));
      return shot(base, r.ratio);
    }).then(function (full) { r.full = full; return shot(base + " tp", r.ratio); })
      .then(function (layer) { r.layer = layer; return snapshotTyp(r, cap, base, shot); })
      .then(function () { return snapshotBar(r, cap, base, shot); })
      .finally(function () { cap.className = had; cap.style.transform = prev; });
  }

  // ----- 입력중 효과: 숨겨둔 입력중 행을 잠깐 보이게 해서 말풍선만 따로 찍고, 점은 캔버스에서 움직임 -----
  function snapshotTyp(r, cap, base, shot) {
    var chat = CH(), rows = [].slice.call(chat.querySelectorAll(".typ"));
    r.typs = [];
    if (!rows.length) return Promise.resolve(r);
    cap.className = base; cap.style.transform = "none";
    // 다른 말풍선은 잠깐 숨기고, 입력중 행도 하나씩만 보이게 해서 따로 찍음(길어도·연달아 있어도 서로 안 섞임)
    var others = [].filter.call(chat.children, function (n) { return n.style.display !== "none"; });
    others.forEach(function (n) { n.dataset.sd = n.style.display; n.style.display = "none"; });
    var PAD = 18;   // 말풍선 꼬리가 행 밖으로 튀어나와서 넉넉히 둠
    return rows.reduce(function (p, row) {
      return p.then(function () {
        var idx = 0, n = row; while ((n = n.previousElementSibling)) if (!n.classList.contains("typ")) idx++;
        row.style.display = ""; row.classList.add("show");
        var C = cap.getBoundingClientRect(), R = row.getBoundingClientRect();
        var dots = [].map.call(row.querySelectorAll(".dots i"), function (d) { var b = d.getBoundingClientRect(); return { x: b.left + b.width / 2 - R.left, y: b.top + b.height / 2 - R.top, r: b.width / 2 }; });
        return shot(base + " tp", r.ratio).then(function (full) {
          var q = r.ratio, cw = Math.ceil((R.width + PAD * 2) * q), ch = Math.ceil((R.height + PAD * 2) * q), cv = document.createElement("canvas");
          cv.width = cw; cv.height = ch;
          cv.getContext("2d").drawImage(full, (R.left - C.left - PAD) * q, (R.top - C.top - PAD) * q, cw, ch, 0, 0, cw, ch);
          var next = r.items[idx], last = r.items[r.items.length - 1];
          r.typs.push({ cv: cv, pad: PAD, x: R.left - C.left, w: R.width, h: R.height, idx: idx, dots: dots, sec: +row.dataset.sec || 1.5,
            top: next ? next.top : last.bottom + 8, me: row.classList.contains("me") });
        }).finally(function () { row.classList.remove("show"); row.style.display = "none"; });
      });
    }, Promise.resolve()).then(function () { return r; }).finally(function () {
      rows.forEach(function (row) { row.style.display = ""; });
      others.forEach(function (n) { n.style.display = n.dataset.sd || ""; delete n.dataset.sd; });
    });
  }
  // 입력중 말풍선(점 세 개가 차례로 튀어오름)
  function drawTyp(g, s, tl, t, shift, dy) {
    (tl.typ || []).forEach(function (e) {
      var x = e.x; if (t < e.a || t > e.b + RISE) return;
      // 등장의 반대로: 나올 땐 아래에서 올라오며 나타나고, 들어갈 땐 아래로 내려가며 사라짐
      var p = ease((t - e.a) / RISE), q = ease((t - e.b) / RISE), a = p * (1 - q), y = x.top + shift + dy + (1 - p) * 14 + q * 14;
      g.save(); g.globalAlpha = a;
      g.drawImage(x.cv, 0, 0, x.cv.width, x.cv.height, (x.x - x.pad) * K, (y - x.pad) * K, (x.w + x.pad * 2) * K, (x.h + x.pad * 2) * K);
      x.dots.forEach(function (d, k) {
        var ph = ((t - e.a) * 1.5 - k * 0.16) % 1, v = ph < 0 ? 0 : Math.sin(ph * Math.PI), bump = ph < 0.5 ? v : v * 0.5;
        g.globalAlpha = a * (0.35 + 0.65 * v); g.fillStyle = x.me ? "#6b5d00" : "#7d8793";
        g.beginPath(); g.arc((x.x + d.x) * K, (y + d.y - bump * 2.2) * K, d.r * K * (0.85 + 0.25 * v), 0, 7); g.fill();
      });
      g.restore();
    });
  }
  // ----- 입력창: 빈 상태와 입력 중(보내기 버튼) 상태를 찍어두고 글자는 캔버스에 직접 씀 -----
  function snapshotBar(r, cap, base, shot) {
    var bar = cap.querySelector(".ibar");
    if (!bar || bar.hidden) return r;
    var had = bar.className, box = bar.querySelector(".itext"), span = box.firstChild, text = span.textContent, long = box.className;
    function restore() { bar.className = had; span.textContent = text; box.className = long; }
    cap.className = base; cap.style.transform = "none";
    var C = cap.getBoundingClientRect(), B = bar.getBoundingClientRect(), T = box.getBoundingClientRect(), css = getComputedStyle(box);
    r.bar = { top: B.top - C.top, h: B.height, x: T.left - C.left, w: T.width, mid: T.top - C.top + T.height / 2 - (B.top - C.top),
      size: parseFloat(css.fontSize), font: css.fontWeight + " ", family: css.fontFamily, text: bar.dataset.text || "" };
    box.className = "itext"; bar.className = "ibar empty";
    if (r.kbH) {   // 키보드 켜기: 치기 전에는 안내 글만, 치는 동안은 보내기 단추
      span.textContent = "메시지 입력";
      var hs = bar.querySelector(".ihash").getBoundingClientRect(); r.bar.send = { x: hs.left - C.left + hs.width / 2, y: hs.top - B.top + hs.height / 2 };
    }
    return shot(base, r.ratio).then(function (c) {
      r.bar.empty = c;
      if (!r.bar.text && !r.kbH) { r.bar.holder = null; return r; }
      span.textContent = ""; bar.className = "ibar typing";
      return shot(base, r.ratio).then(function (d) { r.bar.typing = d; return r; });
    }).finally(restore);
  }
  // 한글은 자판처럼 ㄱ → 가 → 각 순서로 조합
  function keystrokes(text) {
    var CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ", done = "", out = [""];
    Array.from(text).forEach(function (c) {
      var i = c.charCodeAt(0) - 0xac00;
      if (i >= 0 && i < 11172) {
        out.push(done + CHO[Math.floor(i / 588)]);
        if (i % 28) out.push(done + String.fromCharCode(0xac00 + i - i % 28));
      }
      done += c; out.push(done);
    });
    return out;
  }
  function drawBar(g, s, tl, t, height) {
    var b = s.bar, q = s.ratio, y = (height || H / K) - b.h - (s.kbH || 0), n = 0;
    var key = null, live = null, goal = "";
    (tl.types || []).forEach(function (w) { if (t >= w.a && t < w.send) { var i = Math.floor((t - w.a) / w.step); live = w.keys[Math.min(w.keys.length - 1, i)].s; goal = w.keys[w.keys.length - 1].s; if (i < w.keys.length && (t - w.a) % w.step < w.step * .75) key = w.keys[i].k; } });
    if (tl.keys && t >= tl.typeAt) n = Math.min(tl.keys.length - 1, Math.floor((t - tl.typeAt) / tl.step) + 1);
    var str = live !== null ? live : tl.keys ? tl.keys[n] : "", img = str && b.typing ? b.typing : b.empty;
    if (s.kbH) {
      if (tl.fk && live === null && n > 0 && t < tl.typeAt + (n - 1) * tl.step + tl.step * .75) key = tl.fk[n - 1].k;
      g.save(); g.scale(K, K); KBW.draw(g, y + b.h, key, str, live !== null ? goal : tl.keys && n ? tl.keys[tl.keys.length - 1] : ""); g.restore();
    }
    g.drawImage(img, 0, b.top * q, img.width, b.h * q, 0, y * K, W, b.h * K);
    if (!str) return;
    if (s.kbH && b.send) {
      var w = (tl.types || []).filter(function (v) { return t >= v.a && t < v.send; })[0], pr = w && t > w.send - .15 ? .88 : 1, sx = b.send.x * K, sy = (y + b.send.y) * K;
      g.save(); g.translate(sx, sy); g.scale(pr * K, pr * K); g.fillStyle = "#f7f7f7"; g.fillRect(-23, -23, 46, 46);
      g.fillStyle = "#fee500"; g.beginPath(); g.arc(0, 0, 21, 0, 7); g.fill(); g.strokeStyle = "#111"; g.lineWidth = 2.6; g.lineCap = g.lineJoin = "round";
      g.beginPath(); g.moveTo(0, 9); g.lineTo(0, -9); g.moveTo(-7.5, -2); g.lineTo(0, -9.5); g.lineTo(7.5, -2); g.stroke(); g.restore();
      if (w) TAP = { x: sx, y: sy, at: w.send - .05 };
    }
    g.save(); g.beginPath(); g.rect(b.x * K, y * K, b.w * K, b.h * K); g.clip();
    g.font = b.font + b.size * K + "px " + b.family; g.textBaseline = "middle"; g.fillStyle = "#111";
    var tw = g.measureText(str).width / K, x = b.x - Math.max(0, tw + 3 - b.w);
    g.fillText(str, x * K, (y + b.mid) * K);
    var typing = live !== null || (tl.keys && t < tl.typeAt + (tl.keys.length - 1) * tl.step);
    if (typing || Math.floor(t * 2) % 2 === 0) g.fillRect((x + tw + 1) * K, (y + b.mid - b.size * .6) * K, 1.5 * K, b.size * 1.2 * K);
    g.restore();
  }

  // ----- 일반 채팅 화면: 배경(상단바·입력창 포함)과 말풍선 레이어를 따로 캡처 -----
  var H2I = "https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js";
  function loadScript(src) {
    return new Promise(function (ok, no) {
      var sc = document.createElement("script"); sc.src = src; sc.onload = ok;
      sc.onerror = function () { sc.remove(); no(new Error(src)); }; document.head.appendChild(sc);
    });
  }
  function snapshotPhone() {
    var root = document.querySelector(OPT.root), list = document.querySelector(OPT.list);
    var items = [].filter.call(list.children, function (n) { return n.offsetHeight > 0; });
    if (!items.length) return Promise.reject(new Error("empty"));
    // 상단바·입력창 같은 바깥 요소의 그림자는 iOS 캡처에서 회색 사각형으로 번지므로 캡처 동안만 끔 (말풍선 그림자는 유지)
    var chrome = [].slice.call(root.querySelectorAll("*")).filter(function (n) { return !list.contains(n) && getComputedStyle(n).boxShadow !== "none"; });
    var keep = [root, list].concat(items, chrome).map(function (n) { return [n, n.getAttribute("style")]; });
    function restore() { keep.forEach(function (k) { k[1] === null ? k[0].removeAttribute("style") : k[0].setAttribute("style", k[1]); }); }
    var r = { phone: true }, w, h;
    var imgs = [].slice.call(root.querySelectorAll("img"));
    return (window.htmlToImage ? Promise.resolve() : loadScript(H2I))
      .then(function () { return Promise.all([document.fonts ? document.fonts.ready : 0].concat(imgs.map(function (i) { return i.decode().catch(function () {}); }))); })
      .then(function () {
        root.style.transform = "none"; root.style.zoom = "1";
        chrome.forEach(function (n) { n.style.boxShadow = "none"; });
        // 화면에서 폭이 0에 가깝게 접혀 있으면 휴대폰 기본 폭으로 펼쳐서 캡처
        if (root.offsetWidth < 200) { root.style.width = root.style.minWidth = "405px"; root.style.maxWidth = "none"; }
        // 화면 밖으로 살짝 내려간 입력창이 잘리지 않도록, 내용이 더 길면 그만큼 펼쳐서 캡처
        if (root.scrollHeight > root.offsetHeight + 1) { root.style.overflow = "visible"; root.style.height = root.scrollHeight + "px"; }
        w = root.offsetWidth; h = root.offsetHeight;
        var R = root.getBoundingClientRect(), z = R.width / w, a = list.getBoundingClientRect();
        r.area = { x: (a.left - R.left) / z, y: Math.max(0, (a.top - R.top) / z), w: a.width / z, bottom: Math.min(h, (a.bottom - R.top) / z) };
        r.pad = Math.max(12, parseFloat(getComputedStyle(list).paddingBottom) || 0);
        // 말풍선이 보이는 영역: 부모에서 잘리는 부분, 위에 겹친 상단바(over), 아래 입력창(under)은 제외
        var edge = function (sel, side) { var n = sel && document.querySelector(sel); return n && n.offsetHeight ? (n.getBoundingClientRect()[side] - R.top) / z : null; };
        var P = list.parentNode.getBoundingClientRect(), over = edge(OPT.over, "bottom"), under = edge(OPT.under, "top");
        r.area.bottom = Math.min(r.area.bottom, (P.bottom - R.top) / z, under === null ? h : under);
        if (over !== null) r.area.y = Math.max(r.area.y, over);
        // 가장 긴 변이 약 2560px이 되도록 확대 (H.264용 짝수 크기)
        var k = Math.min(2560 / Math.max(w, h), 4);
        r.k = k; r.W = Math.round(w * k / 2) * 2; r.H = Math.round(h * k / 2) * 2;
        var c = getComputedStyle(root).backgroundColor;
        r.bg = c === "rgba(0, 0, 0, 0)" ? getComputedStyle(document.documentElement).getPropertyValue("--none") || "#fff" : c;
        items.forEach(function (n) { n.style.visibility = "hidden"; });
        var o = { pixelRatio: k, cacheBust: true, style: { transform: "none", margin: "0" } };
        return htmlToImage.toCanvas(root, o).then(function () { return htmlToImage.toCanvas(root, o); });   // 첫 캡처는 이미지 예열
      }).then(function (back) {
        r.back = back;
        items.forEach(function (n) { n.style.visibility = ""; });
        // 목록을 끝까지 펼쳐서 모든 말풍선을 담음
        var s = list.style, width = list.offsetWidth;
        s.width = width + "px"; s.height = "auto"; s.maxHeight = "none"; s.minHeight = "0"; s.overflow = "visible"; s.flex = "none";
        var L = list.getBoundingClientRect(), z = L.width / width;
        var box = items.map(function (n) { var b = n.getBoundingClientRect(); return { top: (b.top - L.top) / z, bottom: (b.bottom - L.top) / z, len: n.textContent.length, date: !n.textContent.trim() && !n.querySelector("img") }; });
        box.forEach(function (m, i) {
          m.from = m.top - (i ? Math.max(0, Math.min(2, m.top - box[i - 1].bottom)) : 2);
          if (i) box[i - 1].to = m.from;
        });
        box[box.length - 1].to = box[box.length - 1].bottom + 12;
        r.items = box;
        var height = Math.max(list.offsetHeight, Math.ceil(box[box.length - 1].to));
        r.q = Math.min(r.k, Math.sqrt(16000000 / (width * height)));
        return htmlToImage.toCanvas(list, { pixelRatio: r.q, cacheBust: true, width: width, height: height,
          style: { position: "static", margin: "0", transform: "none", background: "transparent" } });
      }).then(function (layer) { r.layer = layer; return r; }).finally(restore);
  }
  function drawPhone(g, s, tl, t) {
    var k = s.k, q = s.q, a = s.area, base = a.bottom - s.pad, shift = null;
    g.globalAlpha = 1; g.fillStyle = s.bg; g.fillRect(0, 0, s.W, s.H); g.drawImage(s.back, 0, 0, s.W, s.H);
    s.items.forEach(function (m, i) {
      if (t < tl.at[i]) return;
      var target = base - m.bottom;
      if (shift === null) shift = target + (m.bottom - m.top);
      shift += (target - shift) * ease((t - tl.at[i]) / RISE);
    });
    g.save(); g.beginPath(); g.rect(a.x * k, a.y * k, a.w * k, (a.bottom - a.y) * k); g.clip();
    s.items.forEach(function (m, i) {
      if (t < tl.at[i]) return;
      var p = ease((t - tl.at[i]) / RISE), h = m.to - m.from;
      g.globalAlpha = p;
      g.drawImage(s.layer, 0, m.from * q, s.layer.width, h * q, a.x * k, (m.from + shift) * k, s.layer.width * k / q, h * k);
    });
    g.restore();
  }

  // ----- 타임라인: 직전 말풍선 길이만큼 읽을 시간을 준다 -----
  function timeline(items, speed, text, typs, kb) {
    var t = LEAD, typ = [], at = [], end = 0, types = [];
    var put = function (i) { (typs || []).forEach(function (x) { if (x.idx === i) { typ.push({ x: x, a: t, b: t + x.sec * speed }); t += x.sec * speed + RISE; end = Math.max(end, t); } }); };
    items.forEach(function (m, i) {
      put(i);
      if (kb && m.say) {   // 내 글: 입력칸에 치고 보낸 뒤에 말풍선이 올라옴
        var ks = KBW.strokes(m.say), step = Math.max(.05, Math.min(.11, 3.2 / ks.length)) * speed, send = t + ks.length * step + .35 * speed;
        types.push({ a: t, keys: ks, step: step, send: send }); t = send;
      }
      at.push(t); end = Math.max(end, t + RISE);
      t += (m.date ? 0.8 : Math.min(2.2, 0.95 + m.len * 0.035)) * speed;
    });
    put(items.length);
    var tl = { at: at, typ: typ, types: types, total: Math.max(end, items.length ? at[at.length - 1] + RISE : 0) + TAIL };
    if (text) {   // 말풍선이 다 나온 뒤 입력창에 타이핑
      tl.fk = kb ? KBW.strokes(text) : null;
      tl.keys = tl.fk ? [""].concat(tl.fk.map(function (x) { return x.s; })) : keystrokes(text); tl.step = 0.09 * speed;
      tl.typeAt = (items.length ? at[at.length - 1] + RISE : LEAD) + 0.6 * speed;
      tl.total = tl.typeAt + (tl.keys.length - 1) * tl.step + TAIL;
    }
    return tl;
  }
  function ease(x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); }

  // ----- 길게: 세로를 고정하지 않고 위에서부터 대화 길이만큼 쌓음 -----
  function longLayout(s) {
    var offset = Math.min(0, s.head + GAP - s.items[0].top);   // 짧은 대화의 위쪽 빈칸 제거
    var h = Math.max(H / K, s.items[s.items.length - 1].bottom + offset + s.pad + (s.bar ? s.bar.h : 0) + (s.kbH || 0));
    // 가로 폭은 항상 고정(LONGK 배율), 대화가 길어지면 세로만 길어짐 (배율을 줄여서 가로가 좁아지지 않음)
    var k = LONGK;
    return { offset: offset, h: h, k: k, W: Math.round(960 * k / 2) * 2, H: Math.round(h * k / 2) * 2 };
  }
  function drawLong(g, s, tl, t) {
    var L = s.long, q = s.ratio;
    g.save(); g.setTransform(L.k / K, 0, 0, L.k / K, 0, 0);
    g.globalAlpha = 1; g.fillStyle = OPT.bg; g.fillRect(0, 0, W, Math.ceil(L.h * K) + K);
    g.drawImage(s.full, 0, 0, s.full.width, s.head * q, 0, 0, W, s.head * K);
    s.items.forEach(function (m, i) {
      if (t < tl.at[i]) return;
      var p = ease((t - tl.at[i]) / RISE), y = m.top - 2, next = s.items[i + 1];
      var h = Math.min(m.bottom + m.extra, next ? next.top - 0.5 : Infinity) - y;
      g.globalAlpha = p;
      g.drawImage(s.layer, 0, y * q, s.layer.width, h * q, 0, (y + L.offset) * K, W, h * K);
    });
    g.globalAlpha = 1; drawTyp(g, s, tl, t, 0, L.offset);
    if (s.bar) drawBar(g, s, tl, t, L.h);
    g.restore();
  }

  // 말풍선과 입력중 말풍선을 시간순으로 합침(올라오는 위치 계산용)
  function evs(s, tl) {
    var out = [];
    // 입력중이 나오면 대화가 위로 밀려 올라가고, 입력중이 들어가면 원래 자리로 다시 내려옴
    var typ = function (e) {
      out.push({ top: e.x.top, bottom: e.x.top + e.x.h, at: e.a });
      var prev = s.items[e.x.idx - 1];
      if (prev) out.push({ top: prev.top, bottom: prev.bottom, at: e.b });
    };
    s.items.forEach(function (m, i) {
      (tl.typ || []).forEach(function (e) { if (e.x.idx === i) typ(e); });
      out.push({ top: m.top, bottom: m.bottom, at: tl.at[i] });
    });
    (tl.typ || []).forEach(function (e) { if (e.x.idx === s.items.length) typ(e); });
    return out;
  }
  function draw(g, s, tl, t) {
    if (s.phone) return drawPhone(g, s, tl, t);
    if (s.long) return drawLong(g, s, tl, t);
    var floor = H / K - (s.bar ? s.bar.h : 0) - (s.kbH || 0), base = floor - Math.min(s.pad, BOTPAD), q = s.ratio;
    g.globalAlpha = 1; g.fillStyle = OPT.bg; g.fillRect(0, 0, W, H);
    // 지금까지 나온 말풍선 중 마지막 것이 화면 아래에 오도록 전체를 부드럽게 밀어올림
    var shift = null;
    evs(s, tl).forEach(function (m) {
      if (t < m.at) return;
      var target = base - m.bottom;
      // 아래 여백을 줄여서 상단바가 안 잘리고 다 들어가면 그렇게 배치
      var top = s.head - s.items[0].top, limit = floor - Math.min(MINPAD, s.pad) - m.bottom;
      if (target < top + GAP && limit >= top + MINGAP) target = Math.min(top + GAP, limit);
      if (shift === null) shift = target + (m.bottom - m.top);
      shift += (target - shift) * ease((t - m.at) / RISE);
    });
    s.items.forEach(function (m, i) {
      if (t < tl.at[i]) return;
      var p = ease((t - tl.at[i]) / RISE), y = m.top - 2, next = s.items[i + 1];
      // 아직 안 나온 아래 말풍선의 윗부분이 같이 잘려 찍히지 않도록 다음 말풍선 시작 전까지만 그림
      var h = Math.min(m.bottom + m.extra, next ? next.top - 0.5 : Infinity) - y;
      g.globalAlpha = p;
      g.drawImage(s.layer, 0, y * q, s.layer.width, h * q, 0, (y + shift) * K, W, h * K);
    });
    g.globalAlpha = 1; drawTyp(g, s, tl, t, shift || 0, 0);
    // 상단바(이름·뒤로가기)는 고정하지 않음: 대화가 위까지 차면 함께 밀려 올라가 사라짐
    var headY = shift === null ? 0 : Math.min(0, s.items[0].top + shift - MINGAP - s.head);
    if (headY > -s.head) g.drawImage(s.full, 0, 0, s.full.width, s.head * q, 0, headY * K, W, s.head * K);
    TAP = null; if (s.bar) drawBar(g, s, tl, t);
    if (window.TOUCH && TAP) TOUCH.hit(g, t, TAP.at, TAP.x, TAP.y, K);
  }
  var TAP = null;   // 지금 누를 보내기 단추(터치 표시)

  // ----- 저장: WebCodecs(MP4, 빠르고 끊김 없음) 우선, 안 되면 화면 녹화 방식 -----
  function loadMuxer() {
    if (window.Mp4Muxer) return Promise.resolve();
    return new Promise(function (ok, no) {
      var sc = document.createElement("script"); sc.src = MUXER; sc.onload = ok;
      sc.onerror = function () { sc.remove(); no(new Error("muxer")); }; document.head.appendChild(sc);
    });
  }
  // 4K를 먼저 시도하고, 기기가 지원하지 않으면 1080p 고비트레이트로 저장
  var TIERS = [
    { w: 3840, h: 2160, br: 30000000, codecs: ["avc1.640034", "avc1.640033"] },
    { w: 1920, h: 1080, br: 16000000, codecs: ["avc1.640028", "avc1.4d0028"] }
  ];
  function encodeMp4(cv, frame, total, onP, alive) {
    if (!window.VideoEncoder || !window.VideoFrame) return Promise.reject(new Error("no webcodecs"));
    var W0 = cv.width, H0 = cv.height, half = function (v) { return Math.round(v / 4) * 2; };
    // 길게 모드: 가로 폭을 줄이는 단계는 두지 않음(세로가 아주 길면 높은 레벨 코덱을 시도하고, 그래도 안 되면 화면 녹화 방식으로 같은 크기 저장)
    var tiers = cv.dataset.long ? [
      { w: W0, h: H0, br: 16000000, codecs: ["avc1.640034", "avc1.64003c", "avc1.64003e", "avc1.640033"] }
    ] : OPT.root ? [
      { w: W0, h: H0, br: 24000000, codecs: ["avc1.640034", "avc1.640033"] },
      { w: half(W0), h: half(H0), br: 12000000, codecs: ["avc1.640028", "avc1.4d0028"] }
    ] : TIERS;
    return tiers.reduce(function (p, t) {
      return p.then(function (found) {
        if (found) return found;
        return Promise.all(t.codecs.map(function (c) {
          var want = { codec: c, width: t.w, height: t.h, bitrate: t.br, framerate: FPS, avc: { format: "avc" }, latencyMode: "quality" };
          return VideoEncoder.isConfigSupported(want).then(function (r) { return r.supported ? { t: t, cfg: r.config } : null; }, function () { return null; });
        })).then(function (rs) { return rs.filter(Boolean)[0] || null; });
      });
    }, Promise.resolve(null)).then(function (found) {
      if (!found) throw new Error("no h264");
      var cfg = found.cfg, w = found.t.w, h = found.t.h;
      var small = null;
      if (w !== cv.width) { small = document.createElement("canvas"); small.width = w; small.height = h; }
      return loadMuxer().then(function () {
        var mux = new Mp4Muxer.Muxer({ target: new Mp4Muxer.ArrayBufferTarget(), video: { codec: "avc", width: w, height: h, frameRate: FPS }, fastStart: "in-memory" });
        var err = null, enc = new VideoEncoder({ output: function (c, m) { mux.addVideoChunk(c, m); }, error: function (e) { err = e; } });
        enc.configure(cfg);
        var n = Math.ceil(total * FPS), i = 0;
        return new Promise(function (ok, no) {
          (function step() {
            try {
              if (err) throw err;
              if (!alive()) { enc.close(); return no(new Error("cancel")); }
              while (i < n && enc.encodeQueueSize < 8) {
                frame(i / FPS);
                if (small) small.getContext("2d").drawImage(cv, 0, 0, w, h);
                var f = new VideoFrame(small || cv, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
                enc.encode(f, { keyFrame: i % (FPS * 2) === 0 }); f.close(); i++;
              }
              onP(i / n);
              if (i < n) return setTimeout(step, 0);
              enc.flush().then(function () { if (err) throw err; enc.close(); mux.finalize(); ok(new Blob([mux.target.buffer], { type: "video/mp4" })); }).catch(no);
            } catch (e) { no(e); }
          })();
        });
      });
    });
  }
  function record(cv, frame, total, onP, alive) {
    if (!window.MediaRecorder || !cv.captureStream) return Promise.reject(new Error("unsupported"));
    var type = ["video/mp4;codecs=avc1", "video/mp4", "video/webm;codecs=vp9", "video/webm"].filter(function (t) { return MediaRecorder.isTypeSupported(t); })[0];
    if (!type) return Promise.reject(new Error("unsupported"));
    return new Promise(function (ok, no) {
      frame(0);
      var stream = cv.captureStream(FPS), rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 30000000 }), parts = [];
      rec.ondataavailable = function (e) { if (e.data.size) parts.push(e.data); };
      rec.onerror = function (e) { no(e.error || e); };
      rec.onstop = function () { stream.getTracks().forEach(function (k) { k.stop(); }); alive() ? ok(new Blob(parts, { type: type.split(";")[0] })) : no(new Error("cancel")); };
      rec.start();
      var t0 = performance.now();
      (function step() {
        var t = (performance.now() - t0) / 1000;
        frame(Math.min(t, total)); onP(Math.min(1, t / total));
        if (t < total && alive()) requestAnimationFrame(step); else rec.stop();
      })();
    });
  }
  function download(blob, long) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    var d = new Date(), p2 = function (n) { return String(n).padStart(2, "0"); };
    var stamp = d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + "-" + p2(d.getHours()) + p2(d.getMinutes()) + p2(d.getSeconds());
    a.download = OPT.file + (OPT.root ? "" : long ? "-long" : "-16x9") + "-anim-" + stamp + (blob.type.indexOf("mp4") >= 0 ? ".mp4" : ".webm");
    document.body.appendChild(a); a.spvDone=1;a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
  }

  // ----- 미리보기 창 -----
  function open(s) {
    var box = document.createElement("div"); box.className = "an";
    box.innerHTML = '<div class="an-box" role="dialog" aria-modal="true" aria-label="애니메이션 미리보기"><canvas width="' + (s.W || W) + '" height="' + (s.H || H) + '"></canvas>' +
      '<div class="an-speed">' + SPEEDS.map(function (v, i) { return '<button type="button" data-s="' + i + '"' + (v[1] === 1 ? ' class="on"' : "") + ">" + v[0] + "</button>"; }).join("") + "</div>" +
      (s.phone ? "" : '<div class="an-speed an-ratio"><button type="button" data-m="0" class="on">16:9 고정</button><button type="button" data-m="1">길게 (대화 길이만큼)</button></div>') +
      '<div class="an-info" aria-live="polite"></div><div class="an-acts"><button type="button" class="an-close">닫기</button><button type="button" class="an-replay">다시 보기</button><button type="button" class="an-save">영상 저장</button></div></div>';
    document.body.appendChild(box);
    var q = function (c) { return box.querySelector(c); }, cv = q("canvas"), g = cv.getContext("2d");
    if (s.phone) box.classList.add("an-phone"); else cv.style.background = OPT.bg;
    var speed = 1, tl, raf = 0, alive = true, busy = false;
    var frame = function (t) { draw(g, s, tl, t); };
    var length = function () { q(".an-info").textContent = "영상 길이 약 " + Math.round(tl.total) + "초 · " + cv.width + "×" + cv.height; };
    function play() {
      cancelAnimationFrame(raf); tl = timeline(s.items, speed, s.bar && s.bar.text && !OPT.noType, s.typs, s.kbH); length();
      var t0 = null;
      raf = requestAnimationFrame(function step(now) {
        if (t0 === null) t0 = now;
        var t = (now - t0) / 1000; frame(Math.min(t, tl.total));
        if (t < tl.total) raf = requestAnimationFrame(step);
      });
    }
    function lock(on) { busy = on; [].forEach.call(box.querySelectorAll("button:not(.an-close)"), function (b) { b.disabled = on; }); }
    function close() { alive = false; cancelAnimationFrame(raf); document.removeEventListener("keydown", key); box.remove(); }
    function key(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", key);
    q(".an-close").onclick = close;
    q(".an-replay").onclick = play;
    q(".an-speed").onclick = function (e) {
      var b = e.target.closest("[data-s]"); if (!b || busy) return;
      speed = SPEEDS[+b.dataset.s][1];
      [].forEach.call(this.children, function (c) { c.classList.toggle("on", c === b); }); play();
    };
    s.long = null;
    if (!s.phone) q(".an-ratio").onclick = function (e) {
      var b = e.target.closest("[data-m]"); if (!b || busy) return;
      s.long = +b.dataset.m ? longLayout(s) : null;
      cv.width = s.long ? s.long.W : W; cv.height = s.long ? s.long.H : H;
      if (s.long) cv.dataset.long = "1"; else delete cv.dataset.long;
      // 긴 영상은 가로 폭 비율 그대로, 세로로만 길게 보이게 (미리보기 창 높이 안에서 비율 유지)
      if (s.long) { cv.style.width = "auto"; cv.style.maxWidth = "100%"; cv.style.maxHeight = "55vh"; cv.style.margin = "0 auto"; cv.style.aspectRatio = cv.width + "/" + cv.height; }
      else { ["width", "maxWidth", "maxHeight", "margin", "aspectRatio"].forEach(function (p) { cv.style[p] = ""; }); }
      [].forEach.call(this.children, function (c) { c.classList.toggle("on", c === b); }); play();
    };
    q(".an-save").onclick = function () {
      cancelAnimationFrame(raf); lock(true);
      var live = function () { return alive; };
      var prog = function (p) { q(".an-info").textContent = "영상 만드는 중... " + Math.floor(p * 100) + "% (창을 닫지 마세요)"; };
      prog(0);
      encodeMp4(cv, frame, tl.total, prog, live)
        .catch(function (e) { if (!alive) throw e; return record(cv, frame, tl.total, prog, live); })
        .then(function (bl) { if (!alive) return; download(bl, !!s.long); q(".an-info").textContent = "저장 완료!"; })
        .catch(function () { if (alive) q(".an-info").textContent = "이 브라우저에서는 영상 저장에 실패했어요. 최신 크롬이나 사파리에서 다시 시도해 주세요."; })
        .then(function () { if (alive) lock(false); });
    };
    play();
  }

  // 버튼이 없는 화면에는 PNG 저장 버튼 옆에 추가
  var btn = $("anim"), save = $("savePng") || $("save");
  if (OPT.root) {
    var css = document.createElement("link"); css.rel = "stylesheet"; css.href = new URL("anim.css?v=2", SELF).href; document.head.appendChild(css);
    if (!btn) {   // PNG 저장 버튼과 같은 줄에 "애니메이션으로 저장" 버튼을 둠 (PNG 버튼이 없으면 편집 패널 하단 버튼 줄)
      btn = document.createElement("button"); btn.type = "button"; btn.id = "anim"; btn.className = "an-open"; btn.textContent = "애니메이션으로 저장";
      var row = save ? save.parentNode : (document.querySelector(".ps-acts") || document.querySelector(".ps-side") || document.body);
      if (save) { btn.style.order = String((parseFloat(getComputedStyle(save).order) || 0) + 0.5); save.after(btn); } else row.appendChild(btn);
    }
  }
  if (!btn) return;
  btn.onclick = function () {
    var b = this, label = b.textContent;
    b.disabled = true; b.textContent = "준비 중...";
    (OPT.root ? snapshotPhone() : CH().children.length ? snapshot() : Promise.reject(new Error("empty"))).then(open)
      .catch(function (e) { console.error(e); alert(e.message === "empty" ? "먼저 말풍선을 추가해 주세요." : "애니메이션을 준비하지 못했습니다."); })
      .then(function () { b.disabled = false; b.textContent = label; });
  };
})();
