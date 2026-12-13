/* 시계 편집 패널: 입력값을 설정(cfg)에 반영하고 Clock.apply 로 화면을 바로 갱신한다. */
(function(){
  var $ = function(s, r){ return (r||document).querySelector(s) };
  var $$ = function(s, r){ return [].slice.call((r||document).querySelectorAll(s)) };

  var ZONES = [
    ['서울','Asia/Seoul'], ['도쿄','Asia/Tokyo'], ['베이징','Asia/Shanghai'], ['방콕','Asia/Bangkok'],
    ['하노이','Asia/Ho_Chi_Minh'], ['두바이','Asia/Dubai'], ['런던','Europe/London'], ['파리','Europe/Paris'],
    ['마드리드','Europe/Madrid'], ['뉴욕','America/New_York'], ['로스앤젤레스','America/Los_Angeles'],
    ['멕시코 시티','America/Mexico_City'], ['상파울루','America/Sao_Paulo'], ['시드니','Australia/Sydney']
  ];

  var DEF = {
    title: '세계 시계',
    start: 'world',
    cities: [
      {name:'서울', tz:'Asia/Seoul'}, {name:'마드리드', tz:'Europe/Madrid'}, {name:'방콕', tz:'Asia/Bangkok'},
      {name:'하노이', tz:'Asia/Ho_Chi_Minh'}, {name:'로스앤젤레스', tz:'America/Los_Angeles'}, {name:'멕시코 시티', tz:'America/Mexico_City'}
    ],
    alarms: [
      {h:10,m:0,on:false,label:'알람'}, {h:10,m:0,on:false,label:'알람'}, {h:10,m:0,on:false,label:'알람'},
      {h:10,m:0,on:false,label:'알람'}, {h:10,m:0,on:false,label:'알람'}, {h:10,m:0,on:false,label:'알람'}
    ],
    timer: {h:0, m:50, s:0, label:'타이머', sound:'반향'},
    stop: {lapName:'랩', maxLaps:10, showLaps:true}
  };
  var cfg = JSON.parse(JSON.stringify(DEF));

  function activeTab(){
    var t = $('.tab.on'); return t ? t.dataset.go : 'world';
  }
  function push(extra){
    var c = JSON.parse(JSON.stringify(cfg));
    if(extra && extra.start) c.start = extra.start; else c.start = activeTab();
    window.Clock.apply(c);
  }

  /* ---------- 미리보기 탭에 맞춰 수정 패널 전환 ---------- */
  function showFor(name){
    $$('.ps-pn').forEach(function(p){ p.hidden = p.dataset.for !== name });
  }
  document.addEventListener('clocktab', function(e){ showFor(e.detail) });

  /* ---------- 기본 ---------- */
  var inTitle = $('#inTitle'), inStart = $('#inStart');
  inTitle.addEventListener('input', function(){ cfg.title = inTitle.value || '세계 시계'; push() });
  inStart.addEventListener('change', function(){ cfg.start = inStart.value; push({start: inStart.value}) });

  /* ---------- 세계 시계: 도시 6개 ---------- */
  var cityEd = $('#cityEd');
  function zoneOptions(sel){
    return ZONES.map(function(z){ return '<option value="'+z[1]+'"'+(z[1]===sel?' selected':'')+'>'+z[0]+'</option>' }).join('');
  }
  function drawCities(){
    cityEd.innerHTML = '';
    cfg.cities.forEach(function(c, i){
      var row = document.createElement('div');
      row.className = 'city-row';
      row.innerHTML = '<label>도시 '+(i+1)+'<input value="'+c.name+'" maxlength="10"></label><label>시간대<select>'+zoneOptions(c.tz)+'</select></label>';
      var inp = row.querySelector('input'), sel = row.querySelector('select');
      inp.addEventListener('input', function(){ cfg.cities[i].name = inp.value || '도시'; push() });
      sel.addEventListener('change', function(){ cfg.cities[i].tz = sel.value; push() });
      cityEd.appendChild(row);
    });
  }

  /* ---------- 알람 ---------- */
  var alarmEd = $('#alarmEd'), addAlarm = $('#addAlarm');
  function drawAlarms(){
    alarmEd.innerHTML = '';
    cfg.alarms.forEach(function(a, i){
      var row = document.createElement('div');
      row.className = 'alarm-row';
      var v = (a.h<10?'0':'')+a.h+':'+(a.m<10?'0':'')+a.m;
      row.innerHTML = '<label>시간<input type="time" value="'+v+'"></label>'
        + '<label>레이블<input value="'+(a.label||'알람')+'" maxlength="10"></label>'
        + '<label class="chk"><input type="checkbox"'+(a.on?' checked':'')+'> 켜기</label>'
        + '<button class="del" type="button" aria-label="삭제">삭제</button>';
      var t = row.querySelector('input[type=time]'), l = row.querySelector('input[type=text], input:not([type])'), c = row.querySelector('input[type=checkbox]');
      t.addEventListener('change', function(){
        var p = t.value.split(':'); if(p.length===2){ a.h = +p[0]; a.m = +p[1] } push();
      });
      l.addEventListener('input', function(){ a.label = l.value || '알람'; push() });
      c.addEventListener('change', function(){ a.on = c.checked; push() });
      row.querySelector('.del').addEventListener('click', function(){
        if(cfg.alarms.length <= 1) return;
        cfg.alarms.splice(i, 1); drawAlarms(); push();
      });
      alarmEd.appendChild(row);
    });
    addAlarm.disabled = cfg.alarms.length >= 8;
  }
  addAlarm.addEventListener('click', function(){
    if(cfg.alarms.length >= 8) return;
    cfg.alarms.push({h:7, m:0, on:true, label:'알람'});
    drawAlarms(); push({start:'alarm'});
  });

  /* ---------- 스톱워치: 랩 설정 ---------- */
  var inLapName = $('#inLapName'), inMaxLaps = $('#inMaxLaps'), inShowLaps = $('#inShowLaps');
  inLapName.addEventListener('input', function(){ cfg.stop.lapName = inLapName.value || '랩'; push() });
  inMaxLaps.addEventListener('change', function(){ cfg.stop.maxLaps = +inMaxLaps.value; push() });
  inShowLaps.addEventListener('change', function(){ cfg.stop.showLaps = inShowLaps.checked; push() });

  /* ---------- 타이머 ---------- */
  var inTH = $('#inTH'), inTM = $('#inTM'), inTS = $('#inTS'), inTLabel = $('#inTLabel'), inTSound = $('#inTSound');
  function clampN(el, max){ var n = Math.max(0, Math.min(max, parseInt(el.value,10) || 0)); el.value = n; return n }
  inTH.addEventListener('input', function(){ cfg.timer.h = clampN(inTH, 23); push({start:'timer'}) });
  inTM.addEventListener('input', function(){ cfg.timer.m = clampN(inTM, 59); push({start:'timer'}) });
  inTS.addEventListener('input', function(){ cfg.timer.s = clampN(inTS, 59); push({start:'timer'}) });
  inTLabel.addEventListener('input', function(){ cfg.timer.label = inTLabel.value || '타이머'; push() });
  inTSound.addEventListener('change', function(){ cfg.timer.sound = inTSound.value; push() });

  function fillInputs(){
    inTitle.value = cfg.title;
    inStart.value = cfg.start;
    inTH.value = cfg.timer.h; inTM.value = cfg.timer.m; inTS.value = cfg.timer.s;
    inTLabel.value = cfg.timer.label; inTSound.value = cfg.timer.sound;
    inLapName.value = cfg.stop.lapName; inMaxLaps.value = String(cfg.stop.maxLaps); inShowLaps.checked = cfg.stop.showLaps;
    drawCities(); drawAlarms();
  }

  /* ---------- PNG 저장 / 초기화 ---------- */
  $('#savePng').addEventListener('click', function(){
    var el = $('#phone');
    if(!window.html2canvas){ alert('캡처 라이브러리를 불러오지 못했어요.'); return }
    window.html2canvas(el, {backgroundColor:null, scale:2, useCORS:true}).then(function(canvas){
      canvas.toBlob(function(blob){
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = '시계.png';
        document.body.appendChild(a); a.click(); a.remove();
      });
    });
  });
  $('#reset').addEventListener('click', function(){
    cfg = JSON.parse(JSON.stringify(DEF));
    fillInputs(); window.Clock.apply(JSON.parse(JSON.stringify(cfg)));
  });

  /* 미리보기 모드: 편집 패널을 숨기고 화면을 가득 채움 */
  var pvBtn = $('#pvBtn');
  if(pvBtn) pvBtn.addEventListener('click', function(){
    var on = document.body.classList.toggle('pvmode');
    pvBtn.textContent = on ? '편집 모드' : '미리보기 모드';
    fit();
  });

  /* 휴대폰 화면을 창 크기에 맞춰 축소 (모바일). 모바일에서는 미리보기를 위에 고정하고 절반 이상 보이게 한다. */
  function fit(){
    var frame = $('.ps-frame'), ph = $('#phone');
    if(!frame || !ph) return;
    var s = 1;
    if(window.matchMedia('(max-width:1099px)').matches){
      var pv = document.body.classList.contains('pvmode');
      s = Math.min(1, frame.clientWidth / 390, pv ? window.innerHeight / 693 : 1);
    }
    ph.style.transform = s < 1 ? 'scale(' + s + ')' : '';
    frame.style.height = s < 1 ? (693 * s) + 'px' : '';
  }
  window.addEventListener('resize', fit);

  /* 시작 */
  fillInputs();
  window.Clock.apply(JSON.parse(JSON.stringify(cfg)));
  fit();
})();
