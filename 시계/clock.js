/* 시계 앱: 하단 탭으로 화면 전환 + 세계 시계 / 알람 / 스톱워치 / 타이머 */
(function(){
  var $ = function(s, r){ return (r||document).querySelector(s) };
  var $$ = function(s, r){ return [].slice.call((r||document).querySelectorAll(s)) };
  var pad = function(n, w){ n = String(n); while(n.length < (w||2)) n = '0' + n; return n };

  /* ---------- 탭 전환 (슬라이더가 탭을 따라 미끄러짐) ---------- */
  var order = ['world','alarm','stop','timer'];
  var cur = 'world';
  var tabs = $('#tabs'), slider = $('#slider');
  function moveSlider(btn){
    slider.style.left = btn.offsetLeft + 'px';
    slider.style.width = btn.offsetWidth + 'px';
  }
  function go(name){
    if(name === cur) return;
    var from = order.indexOf(cur), to = order.indexOf(name);
    $$('.pg').forEach(function(p){ p.classList.remove('on','left') });
    $$('.pg').forEach(function(p){
      if(p.dataset.pg === name) p.classList.add('on');
      else if(p.dataset.pg === cur) p.classList.add(to > from ? 'left' : 'left');
    });
    $$('.tab').forEach(function(t){ t.classList.toggle('on', t.dataset.go === name) });
    moveSlider($('.tab[data-go="'+name+'"]'));
    cur = name;
  }
  $$('.tab').forEach(function(t){ t.addEventListener('click', function(){ go(t.dataset.go) }) });
  window.addEventListener('resize', function(){ moveSlider($('.tab.on')) });
  requestAnimationFrame(function(){ moveSlider($('.tab.on')) });

  /* ---------- 세계 시계 ---------- */
  var CITIES = [
    { name:'서울',       tz:'Asia/Seoul' },
    { name:'마드리드',   tz:'Europe/Madrid' },
    { name:'방콕',       tz:'Asia/Bangkok' },
    { name:'하노이',     tz:'Asia/Ho_Chi_Minh' },
    { name:'로스앤젤레스', tz:'America/Los_Angeles' },
    { name:'멕시코 시티', tz:'America/Mexico_City' }
  ];
  var worldList = $('#worldList');
  CITIES.forEach(function(c){
    var li = document.createElement('li');
    li.innerHTML = '<div class="w-meta"><span class="w-day"></span><span class="w-city">'+c.name+'</span></div><div class="w-time"></div>';
    worldList.appendChild(li);
    c.day = li.querySelector('.w-day'); c.time = li.querySelector('.w-time');
  });
  function parts(tz, date){
    var f = new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'});
    var t = new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',hour12:false});
    var s = f.format(date), hm = t.format(date).split(':');
    return { ymd: s, h: +hm[0], m: +hm[1] };
  }
  function offsetMin(tz, date){
    var a = new Date(date.toLocaleString('en-US',{timeZone:tz}));
    var b = new Date(date.toLocaleString('en-US',{timeZone:'UTC'}));
    return Math.round((a - b) / 60000);
  }
  function tickWorld(){
    var now = new Date();
    var baseOff = offsetMin(CITIES[0].tz, now);
    var baseDay = parts(CITIES[0].tz, now).ymd;
    CITIES.forEach(function(c, i){
      var p = parts(c.tz, now);
      var diff = (offsetMin(c.tz, now) - baseOff) / 60;
      var dayWord = i === 0 ? '오늘' : (p.ymd === baseDay ? '오늘' : (p.ymd > baseDay ? '내일' : '어제'));
      var sign = diff >= 0 ? '+' : '-';
      c.day.textContent = dayWord + ', ' + sign + Math.abs(diff) + '시간';
      var ap = p.h < 12 ? '오전' : '오후';
      var h12 = p.h % 12 === 0 ? 12 : p.h % 12;
      c.time.innerHTML = '<small>'+ap+'</small>' + h12 + ':' + pad(p.m);
    });
  }
  tickWorld(); setInterval(tickWorld, 1000);

  /* ---------- 알람 ---------- */
  var alarmList = $('#alarmList');
  var alarms = [
    {h:10,m:0,on:false},{h:10,m:0,on:false},{h:10,m:0,on:false},
    {h:10,m:0,on:false},{h:10,m:0,on:false},{h:10,m:0,on:false}
  ];
  function drawAlarms(){
    alarmList.innerHTML = '';
    alarms.forEach(function(a, i){
      var li = document.createElement('li');
      var ap = a.h < 12 ? '오전' : '오후';
      var h12 = a.h % 12 === 0 ? 12 : a.h % 12;
      li.innerHTML = '<div class="a-info"><div class="a-time '+(a.on?'':'')+'" style="color:'+(a.on?'#fff':'#8e8e93')+'"><small>'+ap+'</small>'+h12+':'+pad(a.m)+'</div><span class="a-lbl">알람</span></div><button class="switch'+(a.on?' on':'')+'" type="button" aria-label="알람 켜기/끄기"></button>';
      li.querySelector('.switch').addEventListener('click', function(){ alarms[i].on = !alarms[i].on; drawAlarms() });
      alarmList.appendChild(li);
    });
  }
  drawAlarms();

  /* ---------- 스톱워치 ---------- */
  var swTime = $('#swTime'), swMain = $('#swMain'), swLeft = $('#swLeft'), lapList = $('#lapList');
  var sw = { running:false, elapsed:0, start:0, laps:[], lastLap:0 };
  function fmt(ms){
    var cs = Math.floor(ms / 10) % 100, s = Math.floor(ms / 1000) % 60, m = Math.floor(ms / 60000);
    return pad(m) + ':' + pad(s) + '.' + pad(cs);
  }
  var raf = 0;
  function loop(){
    var now = sw.elapsed + (sw.running ? performance.now() - sw.start : 0);
    swTime.textContent = fmt(now);
    if(sw.running) raf = requestAnimationFrame(loop);
  }
  function drawSwButtons(){
    if(sw.running){
      swMain.textContent = '정지'; swMain.className = 'round red';
      swLeft.textContent = '랩'; swLeft.disabled = false;
    } else if(sw.elapsed > 0){
      swMain.textContent = '시작'; swMain.className = 'round green';
      swLeft.textContent = '재설정'; swLeft.disabled = false;
    } else {
      swMain.textContent = '시작'; swMain.className = 'round green';
      swLeft.textContent = '랩'; swLeft.disabled = true;
    }
  }
  swMain.addEventListener('click', function(){
    if(sw.running){
      sw.elapsed += performance.now() - sw.start; sw.running = false; cancelAnimationFrame(raf);
    } else {
      sw.start = performance.now(); sw.running = true; raf = requestAnimationFrame(loop);
    }
    loop(); drawSwButtons();
  });
  swLeft.addEventListener('click', function(){
    if(sw.running){
      var now = sw.elapsed + (performance.now() - sw.start);
      var lap = now - sw.lastLap; sw.lastLap = now; sw.laps.unshift(lap);
      drawLaps();
    } else {
      sw.elapsed = 0; sw.laps = []; sw.lastLap = 0; loop(); drawLaps(); drawSwButtons();
    }
  });
  function drawLaps(){
    lapList.innerHTML = '';
    var n = sw.laps.length;
    var min = n > 1 ? Math.min.apply(null, sw.laps) : null;
    var max = n > 1 ? Math.max.apply(null, sw.laps) : null;
    sw.laps.forEach(function(lap, idx){
      var li = document.createElement('li');
      var cls = n > 1 && lap === min ? 'best' : (n > 1 && lap === max ? 'worst' : '');
      if(cls) li.className = cls;
      li.innerHTML = '<span style="color:#fff">랩 '+(n - idx)+'</span><span>'+fmt(lap)+'</span>';
      lapList.appendChild(li);
    });
  }
  drawSwButtons();

  /* ---------- 타이머 ---------- */
  var wheels = $$('.wlist');
  wheels.forEach(function(w){
    var max = +w.dataset.max, init = +(w.dataset.init || 0);
    for(var i = 0; i <= max; i++){
      var d = document.createElement('div');
      d.textContent = i;
      w.appendChild(d);
    }
    var row = init;
    requestAnimationFrame(function(){ w.scrollTop = row * 50 });
    w.addEventListener('scroll', function(){
      var idx = Math.round(w.scrollTop / 50);
      $$('div', w).forEach(function(d, j){ d.classList.toggle('sel', j === idx) });
    });
    $$('div', w).forEach(function(d, j){ d.classList.toggle('sel', j === row) });
  });
  var tmPlay = $('#tmPlay'), tmCancel = $('#tmCancel'), cd = $('#cdText'), wheelsBox = $('#wheels');
  var tm = { total:0, left:0, timer:0, running:false };
  function readWheels(){
    var vals = wheels.map(function(w){
      var idx = Math.round(w.scrollTop / 50);
      return idx;
    });
    return vals[0]*3600 + vals[1]*60 + vals[2];
  }
  function showCd(sec){
    var h = Math.floor(sec/3600), m = Math.floor(sec%3600/60), s = sec%60;
    cd.textContent = pad(h) + ':' + pad(m) + ':' + pad(s);
  }
  tmPlay.addEventListener('click', function(){
    if(tm.running){
      clearInterval(tm.timer); tm.running = false;
      tmPlay.className = 'round green'; tmPlay.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" style="fill:#30d158;stroke:none"/></svg>';
      return;
    }
    if(tm.left <= 0){
      tm.total = tm.left = readWheels();
      if(tm.total <= 0) return;
    }
    tm.running = true;
    wheelsBox.hidden = true; cd.hidden = false; showCd(tm.left);
    tmPlay.className = 'round red'; tmPlay.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5h3v14H8zM13 5h3v14h-3z" style="fill:#ff453a;stroke:none"/></svg>';
    tm.timer = setInterval(function(){
      tm.left--; showCd(Math.max(tm.left,0));
      if(tm.left <= 0){ clearInterval(tm.timer); tm.running = false; tm.left = 0; tmPlay.className = 'round green'; }
    }, 1000);
  });
  tmCancel.addEventListener('click', function(){
    clearInterval(tm.timer); tm.running = false; tm.left = 0;
    cd.hidden = true; wheelsBox.hidden = false;
    tmPlay.className = 'round green'; tmPlay.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" style="fill:#30d158;stroke:none"/></svg>';
  });
})();
