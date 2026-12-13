/* 시계 앱 엔진: 설정(cfg)을 받아 화면을 그리고, 하단 탭으로 화면을 전환한다.
   window.Clock.apply(cfg) 로 편집 패널에서 바꾼 내용을 바로 반영한다. */
(function(){
  var $ = function(s, r){ return (r||document).querySelector(s) };
  var ROW = 33; // 휠 한 칸 높이(px), clock.css 의 .wlist div 와 같아야 함
  var $$ = function(s, r){ return [].slice.call((r||document).querySelectorAll(s)) };
  var pad = function(n, w){ n = String(n); while(n.length < (w||2)) n = '0' + n; return n };
  var ORDER = ['world','alarm','stop','timer'];
  var cur = 'world';

  /* ---------- 탭 ---------- */
  var slider = $('#slider');
  function moveSlider(btn){ if(!btn) return; slider.style.left = btn.offsetLeft + 'px'; slider.style.width = btn.offsetWidth + 'px' }
  function go(name){
    if(!name) return;
    $$('.pg').forEach(function(p){ p.classList.remove('on','left') });
    $$('.pg').forEach(function(p){
      if(p.dataset.pg === name) p.classList.add('on');
      else if(p.dataset.pg === cur) p.classList.add('left');
    });
    $$('.tab').forEach(function(t){ t.classList.toggle('on', t.dataset.go === name) });
    moveSlider($('.tab[data-go="'+name+'"]'));
    cur = name;
    document.dispatchEvent(new CustomEvent('clocktab', {detail: name}));
  }
  $$('.tab').forEach(function(t){ t.addEventListener('click', function(){ go(t.dataset.go) }) });
  window.addEventListener('resize', function(){ moveSlider($('.tab.on')) });

  /* ---------- 시간대 계산 ---------- */
  function offsetMin(tz, date){
    var a = new Date(date.toLocaleString('en-US',{timeZone:tz}));
    var b = new Date(date.toLocaleString('en-US',{timeZone:'UTC'}));
    return Math.round((a - b) / 60000);
  }
  function ymd(tz, date){ return new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(date) }
  function hm(tz, date){
    var p = new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',hour12:false}).format(date).split(':');
    return {h:+p[0], m:+p[1]};
  }

  /* ---------- 세계 시계 ---------- */
  var worldList = $('#worldList'), worldRows = [];
  function buildWorld(cities){
    worldList.innerHTML = ''; worldRows = [];
    cities.forEach(function(c){
      var li = document.createElement('li');
      li.innerHTML = '<div class="w-meta"><span class="w-day"></span><span class="w-city"></span></div><div class="w-time"></div>';
      li.querySelector('.w-city').textContent = c.name;
      worldList.appendChild(li);
      worldRows.push({tz:c.tz, day:li.querySelector('.w-day'), time:li.querySelector('.w-time')});
    });
    tickWorld();
  }
  function tickWorld(){
    if(!worldRows.length) return;
    var now = new Date();
    var baseTz = worldRows[0].tz, baseOff = offsetMin(baseTz, now), baseDay = ymd(baseTz, now);
    worldRows.forEach(function(r){
      var p = hm(r.tz, now), day = ymd(r.tz, now);
      var diff = (offsetMin(r.tz, now) - baseOff) / 60;
      var word = day === baseDay ? '오늘' : (day > baseDay ? '내일' : '어제');
      r.day.textContent = word + ', ' + (diff >= 0 ? '+' : '-') + Math.abs(diff) + '시간';
      var h12 = p.h % 12 === 0 ? 12 : p.h % 12;
      r.time.innerHTML = '<small>' + (p.h < 12 ? '오전' : '오후') + '</small>' + h12 + ':' + pad(p.m);
    });
  }

  /* ---------- 알람 ---------- */
  var alarmList = $('#alarmList'), alarmsRef = [];
  function buildAlarms(alarms){
    alarmsRef = alarms;
    alarmList.innerHTML = '';
    alarms.forEach(function(a){
      var li = document.createElement('li');
      var h12 = a.h % 12 === 0 ? 12 : a.h % 12;
      li.innerHTML = '<div class="a-info"><div class="a-time" style="color:' + (a.on ? '#fff' : '#8e8e93') + '"><small>' + (a.h < 12 ? '오전' : '오후') + '</small>' + h12 + ':' + pad(a.m) + '</div><span class="a-lbl"></span></div><button class="switch' + (a.on ? ' on' : '') + '" type="button" aria-label="알람 켜기/끄기"></button>';
      li.querySelector('.a-lbl').textContent = a.label || '알람';
      li.querySelector('.switch').addEventListener('click', function(){ a.on = !a.on; buildAlarms(alarmsRef) });
      alarmList.appendChild(li);
    });
  }

  /* ---------- 스톱워치 ---------- */
  var swTime = $('#swTime'), swMain = $('#swMain'), swLeft = $('#swLeft'), lapList = $('#lapList');
  var sw = { running:false, elapsed:0, start:0, laps:[], lastLap:0 }, raf = 0;
  function fmt(ms){
    var cs = Math.floor(ms/10)%100, s = Math.floor(ms/1000)%60, m = Math.floor(ms/60000);
    return pad(m) + ':' + pad(s) + '.' + pad(cs);
  }
  function loop(){
    var now = sw.elapsed + (sw.running ? performance.now() - sw.start : 0);
    swTime.textContent = fmt(now);
    if(sw.running) raf = requestAnimationFrame(loop);
  }
  function drawSw(){
    if(sw.running){ swMain.textContent='정지'; swMain.className='round red'; swLeft.textContent='랩'; swLeft.disabled=false }
    else if(sw.elapsed>0){ swMain.textContent='시작'; swMain.className='round green'; swLeft.textContent='재설정'; swLeft.disabled=false }
    else { swMain.textContent='시작'; swMain.className='round green'; swLeft.textContent='랩'; swLeft.disabled=true }
  }
  swMain.addEventListener('click', function(){
    if(sw.running){ sw.elapsed += performance.now() - sw.start; sw.running = false; cancelAnimationFrame(raf) }
    else { sw.start = performance.now(); sw.running = true; raf = requestAnimationFrame(loop) }
    loop(); drawSw();
  });
  swLeft.addEventListener('click', function(){
    if(sw.running){
      var now = sw.elapsed + (performance.now() - sw.start), lap = now - sw.lastLap;
      sw.lastLap = now; sw.laps.unshift(lap); drawLaps();
    } else { sw.elapsed = 0; sw.laps = []; sw.lastLap = 0; loop(); drawLaps(); drawSw() }
  });
  function drawLaps(){
    lapList.innerHTML = '';
    var n = sw.laps.length, min = n>1 ? Math.min.apply(null, sw.laps) : null, max = n>1 ? Math.max.apply(null, sw.laps) : null;
    sw.laps.forEach(function(lap, idx){
      var li = document.createElement('li');
      if(n>1 && lap===min) li.className = 'best'; else if(n>1 && lap===max) li.className = 'worst';
      li.innerHTML = '<span>랩 ' + (n-idx) + '</span><span>' + fmt(lap) + '</span>';
      lapList.appendChild(li);
    });
  }
  drawSw();

  /* ---------- 타이머 ---------- */
  var wheels = $$('.wlist'), wheelsBox = $('#wheels'), cd = $('#cdText');
  var tmPlay = $('#tmPlay'), tmCancel = $('#tmCancel');
  var tm = { left:0, timer:0, running:false };
  var PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" style="fill:#30d158;stroke:none"/></svg>';
  var PAUSE = '<svg viewBox="0 0 24 24"><path d="M8 5h3v14H8zM13 5h3v14h-3z" style="fill:#ff453a;stroke:none"/></svg>';
  wheels.forEach(function(w){
    var max = +w.dataset.max;
    w.innerHTML = '';
    for(var i=0;i<=max;i++){ var d = document.createElement('div'); d.textContent = i; w.appendChild(d) }
    w.addEventListener('scroll', function(){
      var idx = Math.round(w.scrollTop / ROW);
      $$('div', w).forEach(function(d, j){ d.classList.toggle('sel', j === idx) });
    });
  });
  function setWheels(t){
    var vals = [t.h, t.m, t.s];
    wheels.forEach(function(w, i){
      w.scrollTop = vals[i] * ROW;
      $$('div', w).forEach(function(d, j){ d.classList.toggle('sel', j === vals[i]) });
    });
  }
  function readWheels(){
    var v = wheels.map(function(w){ return Math.round(w.scrollTop / ROW) });
    return v[0]*3600 + v[1]*60 + v[2];
  }
  function showCd(sec){ cd.textContent = pad(Math.floor(sec/3600)) + ':' + pad(Math.floor(sec%3600/60)) + ':' + pad(sec%60) }
  function resetTimerUI(){
    clearInterval(tm.timer); tm.running = false; tm.left = 0;
    cd.hidden = true; wheelsBox.hidden = false;
    tmPlay.className = 'round green'; tmPlay.innerHTML = PLAY;
  }
  tmPlay.addEventListener('click', function(){
    if(tm.running){ clearInterval(tm.timer); tm.running = false; tmPlay.className = 'round green'; tmPlay.innerHTML = PLAY; return }
    if(tm.left <= 0){ tm.left = readWheels(); if(tm.left <= 0) return }
    tm.running = true; wheelsBox.hidden = true; cd.hidden = false; showCd(tm.left);
    tmPlay.className = 'round red'; tmPlay.innerHTML = PAUSE;
    tm.timer = setInterval(function(){
      tm.left--; showCd(Math.max(tm.left, 0));
      if(tm.left <= 0){ clearInterval(tm.timer); tm.running = false; tmPlay.className = 'round green'; tmPlay.innerHTML = PLAY }
    }, 1000);
  });
  tmCancel.addEventListener('click', resetTimerUI);
  var timerLbl = $('#tmLabel'), timerSnd = $('#tmSound');

  /* ---------- 설정 적용 (편집 패널에서 호출) ---------- */
  function apply(cfg){
    var t = $('#appTitle'); if(t) t.textContent = cfg.title || '세계 시계';
    buildWorld(cfg.cities || []);
    buildAlarms(cfg.alarms || []);
    if(timerLbl) timerLbl.textContent = cfg.timer.label || '타이머';
    if(timerSnd) timerSnd.textContent = cfg.timer.sound || '반향';
    if(!tm.running){ resetTimerUI(); setWheels(cfg.timer) }
    go(cfg.start || 'world');
  }
  window.Clock = { apply: apply, go: go };
  setInterval(tickWorld, 1000);
  requestAnimationFrame(function(){ moveSlider($('.tab.on')) });
})();
