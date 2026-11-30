/* anim.js — 참가자 순차 입장/퇴장 로직 (DOM 비의존) */
(function (g) {
  'use strict';
  const DURATION = 400;   // 타일 하나의 입장/퇴장 전환 시간(ms) — CSS와 동일
  const HOLD = 1200;      // 입장 끝난 뒤 퇴장 시작 전 대기(ms)

  function normalize(order, n) {
    const seen = new Set(), out = [];
    (order || []).forEach(id => {
      if (Number.isInteger(id) && id >= 0 && id < n && !seen.has(id)) { seen.add(id); out.push(id); }
    });
    for (let i = 0; i < n; i++) if (!seen.has(i)) out.push(i);
    return out;
  }
  const range = n => Array.from({ length: n }, (_, i) => i);
  function move(arr, from, to) {
    if (from === to || from < 0 || to < 0 || from >= arr.length || to >= arr.length) return arr;
    const [x] = arr.splice(from, 1); arr.splice(to, 0, x); return arr;
  }
  function assign(order, pos, id) {            // pos 자리에 id를 배정(기존 자리와 맞교환)
    const j = order.indexOf(id);
    if (j < 0 || pos < 0 || pos >= order.length) return order;
    [order[pos], order[j]] = [order[j], order[pos]]; return order;
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  // timing: 'start' = 이전 참가자 입장이 "시작"되면 interval 후 다음, 'complete' = 이전 전환이 "끝난" 뒤 interval 후 다음
  const stepOf = o => (o.timing === 'complete' ? o.interval + DURATION : o.interval);

  function schedule(o) {
    const ev = [], st = stepOf(o);
    let exitBase = HOLD;
    if (o.entrance) {
      o.entranceOrder.forEach((id, i) => ev.push({ t: i * st, type: 'show', id, pos: i, total: o.entranceOrder.length }));
      exitBase = Math.max(0, (o.entranceOrder.length - 1) * st) + DURATION + HOLD;
    }
    if (o.exit) {
      o.exitOrder.forEach((id, i) => ev.push({ t: exitBase + i * st, type: 'hide', id, pos: i, total: o.exitOrder.length }));
    }
    const total = ev.length ? Math.max.apply(null, ev.map(e => e.t)) + DURATION : 0;
    return { events: ev, total };
  }

  function createPlayer(h) {
    let timers = [], running = false;
    function clear() { timers.forEach(clearTimeout); timers = []; running = false; }
    return {
      get running() { return running; },
      start(o) {
        clear();
        const s = schedule(o);
        h.onReset && h.onReset(!o.entrance);      // 입장 켜짐 → 전원 숨김에서 시작
        if (!s.events.length) { h.onDone && h.onDone(); return; }
        running = true;
        s.events.forEach(e => timers.push(setTimeout(() => {
          if (e.type === 'show') h.onShow && h.onShow(e.id, e.pos, e.total);
          else h.onHide && h.onHide(e.id, e.pos, e.total);
        }, e.t)));
        timers.push(setTimeout(() => { running = false; h.onDone && h.onDone(); }, s.total));
      },
      stop(showAll) { clear(); if (showAll) h.onReset && h.onReset(true); }
    };
  }

  g.ZoomAnim = { DURATION, HOLD, normalize, range, move, assign, shuffle, schedule, createPlayer };
})(window);
