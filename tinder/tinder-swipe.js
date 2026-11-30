/* 틴더 스와이프 카드: 손가락/마우스를 따라 움직이고, 놓으면 날아가거나 탄력 있게 되돌아옴 */
(function () {
  var $ = function (i) { return document.getElementById(i); };
  var fitEl = $("fit"), post = $("post");
  if (!fitEl || !post) return;

  var N = 3, DRAG_Y = 0.55, ROT = 15, ROT_MAX = 20, FLICK = 450, SPRING_K = 260, SPRING_C = 17;
  var on = false, state = "idle", deck = [], layer = null, bw = 0, bh = 0, raf = 0, pid = null, pending = false;
  var pos = { x: 0, y: 0, r: 0, o: 1 }, start = null, samples = [];
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  // ----- 카드 만들기 (원본 #post를 복제, 원본은 그대로 두어 PNG 저장·편집에 영향 없음) -----
  function makeCard() {
    var c = post.cloneNode(true);
    c.removeAttribute("id");
    [].forEach.call(c.querySelectorAll("[id]"), function (e) { e.removeAttribute("id"); });
    return c;
  }
  function makeWrap() {
    var w = document.createElement("div"); w.className = "sw";
    w._card = makeCard(); w.appendChild(w._card);
    w.insertAdjacentHTML("beforeend", '<div class="sw-st sw-like">LIKE</div><div class="sw-st sw-nope">NOPE</div>');
    w._l = w.querySelector(".sw-like"); w._n = w.querySelector(".sw-nope");
    return w;
  }
  function measure() { bw = fitEl.clientWidth; bh = fitEl.clientHeight; if (layer) layer.style.fontSize = (bw / 20) + "px"; }

  // ----- 그리기: transform / opacity만 사용 -----
  function stack(i, p) {                      // 뒤 카드: 드래그가 진행될수록 커지며 앞으로 나옴
    var s0 = 1 - i * 0.06, s1 = 1 - (i - 1) * 0.06, t0 = i * 0.022 * bh, t1 = (i - 1) * 0.022 * bh;
    return "translate3d(0," + (t0 + (t1 - t0) * p) + "px,0) scale(" + (s0 + (s1 - s0) * p) + ")";
  }
  function stamp(el, o, deg) {
    el.style.opacity = o;
    el.style.transform = "rotate(" + deg + "deg) scale(" + (0.7 + 0.3 * o) + ")";
  }
  function paint() {
    var top = deck[0], p = clamp(Math.abs(pos.x) / (bw * 0.5), 0, 1);
    top.style.transform = "translate3d(" + pos.x + "px," + pos.y + "px,0) rotate(" + pos.r + "deg)";
    top.style.opacity = pos.o;
    var o = clamp((Math.abs(pos.x) - bw * 0.03) / (bw * 0.3), 0, 1);
    stamp(top._l, pos.x > 0 ? o : 0, -17); stamp(top._n, pos.x < 0 ? o : 0, 17);
    for (var i = 1; i < deck.length; i++) deck[i].style.transform = stack(i, p);
  }
  function roles() {
    deck.forEach(function (w, i) {
      w.style.zIndex = N - i;
      w.style.transformOrigin = i === 0 ? "50% 118%" : "50% 50%";   // 맨 위 카드는 카드 아래쪽 한 점을 축으로 회전
    });
  }
  function dragRot() { return clamp(pos.x / (bw * 0.5) * ROT, -ROT_MAX, ROT_MAX); }

  function recycle() {                         // 날아간 카드는 맨 뒤로, 다음 카드가 맨 앞으로
    var w = deck.shift();
    w.style.opacity = 1; w.style.transform = ""; stamp(w._l, 0, -17); stamp(w._n, 0, 17);
    deck.push(w); pos = { x: 0, y: 0, r: 0, o: 1 }; roles(); paint();
  }

  // ----- 놓았을 때: 날아가기 -----
  function fly(dir, vx0, vy0) {
    cancelAnimationFrame(raf); state = "flying";
    var rect = fitEl.getBoundingClientRect(), vw = window.innerWidth;
    var endX = dir > 0 ? vw - rect.left + bw * 0.95 : -(rect.right + bw * 0.95);
    var x0 = pos.x, r0 = pos.r, vx = dir * Math.max(Math.abs(vx0), 1100), vy = clamp(vy0 * 0.6, -700, 700), last = 0;
    raf = requestAnimationFrame(function step(t) {
      if (!last) last = t;
      var dt = Math.min(0.032, (t - last) / 1000); last = t;
      vx += dir * 2600 * dt; pos.x += vx * dt; pos.y += vy * dt; vy *= 0.985;
      var prog = clamp((pos.x - x0) / (endX - x0), 0, 1);
      pos.r = clamp(r0 + (pos.x - x0) / bw * 16, -40, 40);
      pos.o = prog > 0.72 ? 1 - (prog - 0.72) / 0.28 : 1;   // 끝에서만 서서히 사라짐
      paint();
      if (prog < 1) { raf = requestAnimationFrame(step); return; }
      recycle(); state = "idle";
      fitEl.dispatchEvent(new CustomEvent("tdswipe", { detail: { dir: dir > 0 ? "like" : "nope" } }));
    });
  }
  // ----- 부족하면: 탄성 있게 제자리로 -----
  function back(vx0, vy0) {
    cancelAnimationFrame(raf); state = "returning";
    var vx = vx0 || 0, vy = vy0 || 0, last = 0;
    raf = requestAnimationFrame(function step(t) {
      if (!last) last = t;
      var dt = Math.min(0.032, (t - last) / 1000); last = t;
      vx += (-SPRING_K * pos.x - SPRING_C * vx) * dt; vy += (-SPRING_K * pos.y - SPRING_C * vy) * dt;
      pos.x += vx * dt; pos.y += vy * dt; pos.r = dragRot(); pos.o = 1;
      if (Math.abs(pos.x) < 0.3 && Math.abs(pos.y) < 0.3 && Math.abs(vx) < 5 && Math.abs(vy) < 5) {
        pos = { x: 0, y: 0, r: 0, o: 1 }; paint(); state = "idle"; return;   // 정확히 원래 자리
      }
      paint(); raf = requestAnimationFrame(step);
    });
  }
  function act(dir) { if (!on || (state !== "idle" && state !== "returning")) return; fly(dir, 0, 0); }

  // ----- 포인터 입력 (터치·마우스 공통) -----
  function velocity() {
    var f = samples[0], l = samples[samples.length - 1];
    if (!f || !l || l.t - f.t < 8 || performance.now() - l.t > 110) return [0, 0];
    return [(l.x - f.x) / (l.t - f.t) * 1000, (l.y - f.y) / (l.t - f.t) * 1000];
  }
  function down(e) {
    if (pid !== null || state === "flying") return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    cancelAnimationFrame(raf); pid = e.pointerId;
    try { layer.setPointerCapture(pid); } catch (x) {}
    state = "dragging";
    start = { cx: e.clientX, cy: e.clientY, x: pos.x, y: pos.y, target: e.target, moved: 0 };
    samples = [{ t: performance.now(), x: pos.x, y: pos.y }];
    e.preventDefault();
  }
  function move(e) {
    if (e.pointerId !== pid || state !== "dragging") return;
    var dx = e.clientX - start.cx, dy = e.clientY - start.cy;
    start.moved = Math.max(start.moved, Math.abs(dx) + Math.abs(dy));
    pos.x = start.x + dx; pos.y = start.y + dy * DRAG_Y; pos.r = dragRot(); pos.o = 1;
    var now = performance.now(); samples.push({ t: now, x: pos.x, y: pos.y });
    while (samples.length > 2 && now - samples[0].t > 100) samples.shift();
    if (!pending) pending = true, requestAnimationFrame(function () { pending = false; if (state === "dragging") paint(); });
    e.preventDefault();
  }
  function up(e) {
    if (e.pointerId !== pid) return;
    try { layer.releasePointerCapture(pid); } catch (x) {}
    pid = null; if (state !== "dragging") return;
    var v = e.type === "pointercancel" ? [0, 0] : velocity(), vx = v[0], vy = v[1];
    var b = start.target.closest && start.target.closest(".btns b");
    if (b && start.moved < 8 && e.type === "pointerup") {          // 버튼 탭 = 같은 스와이프 동작
      var idx = [].indexOf.call(b.parentNode.children, b);
      if (idx === 1) return fly(-1, 0, 0);
      if (idx === 3) return fly(1, 0, 0);
      return back(0, 0);
    }
    var fast = Math.abs(vx) > FLICK && Math.abs(pos.x) > 24, far = Math.abs(pos.x) > bw * 0.28;
    if (far || fast) fly(fast && Math.abs(vx) > FLICK ? (vx > 0 ? 1 : -1) : (pos.x > 0 ? 1 : -1), vx, vy);
    else back(vx, vy);
  }
  function key(e) {
    if (!on || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || ""))) return;
    if (e.key === "ArrowRight") { act(1); e.preventDefault(); } else if (e.key === "ArrowLeft") { act(-1); e.preventDefault(); }
  }

  // ----- 켜기/끄기 -----
  var btn = document.createElement("div"); btn.className = "sw-bar";
  btn.innerHTML = '<button type="button" id="swBtn">스와이프 체험</button><span>카드를 좌우로 밀어 보세요. 사진 위치 편집은 끄고 하세요.</span>';
  fitEl.parentNode.parentNode.appendChild(btn);
  function set(v) {
    if (v === on) return; on = v;
    document.body.classList.toggle("sw-on", v); document.documentElement.classList.toggle("sw-on", v);
    $("swBtn").textContent = v ? "스와이프 끄기" : "스와이프 체험"; $("swBtn").classList.toggle("on", v);
    if (v) {
      layer = document.createElement("div"); layer.className = "sw-deck";
      for (var i = 0; i < N; i++) { var w = makeWrap(); deck.push(w); layer.appendChild(w); }
      fitEl.appendChild(layer); measure(); pos = { x: 0, y: 0, r: 0, o: 1 }; roles(); paint(); state = "idle";
      layer.addEventListener("pointerdown", down); layer.addEventListener("pointermove", move);
      layer.addEventListener("pointerup", up); layer.addEventListener("pointercancel", up);
      layer.addEventListener("dragstart", function (e) { e.preventDefault(); });
    } else {
      cancelAnimationFrame(raf); if (layer) layer.remove(); layer = null; deck = []; state = "idle"; pid = null;
    }
  }
  function refresh() {                          // 편집 내용·크기가 바뀌면 복제본도 갱신
    if (!on || !layer) return;
    measure();
    deck.forEach(function (w) { var c = makeCard(); w.replaceChild(c, w._card); w._card = c; });
    paint();
  }
  $("swBtn").onclick = function () { set(!on); };
  document.addEventListener("keydown", key);
  window.tdSwipe = { set: set, refresh: refresh, like: function () { act(1); }, nope: function () { act(-1); } };
})();
