/* 위챗 대화방: 기본 탭(이름·배지·입력창·사진), 채팅 탭(메시지 카드 한 개씩) → 미리보기에 바로 반영. */
(function(){
  var $ = function(s){ return document.querySelector(s) };
  var STORE = 'wechat-chat-v2';
  var DEF = {name:'대화 상대', badge:'105', ph:'길게 눌러 텍스트로 변환', me:'', peer:'', wide:false, items:[
    {w:'시간', t:'11/12 오후 4:39'}, {w:'나', t:'안녕하세요.'}, {w:'안내', t:'위에 표시된 인사말'},
    {w:'상대', t:'반가워요! 함께 채팅해요.'}, {w:'상대', t:'어느 그룹이에요?'}, {w:'나', t:'메시지를 입력하세요.'}
  ]};
  var cfg;
  var WHO = [['나','나'],['상대','상대'],['시간','시간 표시'],['안내','안내 문구']];
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function save(){ try { localStorage.setItem(STORE, JSON.stringify(cfg)); } catch(e){} }

  function render(){
    $('#screen').classList.toggle('wide', !!cfg.wide);
    $('#cName').textContent = cfg.name;
    var bd = $('#cBadge'); bd.textContent = cfg.badge; bd.style.display = (cfg.badge || '').trim() ? '' : 'none';
    $('#cPh').textContent = cfg.ph;
    var box = $('#cMsgs'); box.innerHTML = '';
    cfg.items.forEach(function(it){
      if (!(it.t || '').trim()) return;
      var d = document.createElement('div');
      if (it.w === '시간' || it.w === '안내') { d.className = 'ch-t'; d.textContent = it.t; }
      else {
        var mine = it.w === '나', src = mine ? cfg.me : cfg.peer;
        d.className = 'ch-m' + (mine ? ' me' : '');
        d.innerHTML = (src ? '<img src="' + src + '" alt="">' : '<span class="ph"></span>') + '<div class="ch-b"></div>';
        d.querySelector('.ch-b').textContent = it.t;
      }
      box.appendChild(d);
    });
  }

  function list(){
    $('#rows').innerHTML = cfg.items.map(function(it, i){
      return '<div class="cm-card" data-i="' + i + '">' +
        '<label>보낸 사람<select data-f="w">' + WHO.map(function(o){ return '<option value="' + o[0] + '"' + (o[0] === it.w ? ' selected' : '') + '>' + o[1] + '</option>' }).join('') + '</select></label>' +
        '<label>내용<textarea rows="2" data-f="t">' + esc(it.t) + '</textarea></label>' +
        '<div class="cm-ops"><button type="button" data-a="u">↑</button><button type="button" data-a="d">↓</button><button type="button" data-a="x">✕ 삭제</button></div>' +
        '</div>';
    }).join('');
  }
  function fill(){
    $('#inName').value = cfg.name; $('#inBadge').value = cfg.badge; $('#inPh').value = cfg.ph; $('#iRa').value = cfg.wide ? 'w' : 'p'; list();
  }

  [['inName','name'],['inBadge','badge'],['inPh','ph']].forEach(function(p){
    $('#' + p[0]).addEventListener('input', function(){ cfg[p[1]] = this.value; save(); render(); });
  });
  var R = $('#rows');
  R.addEventListener('input', function(e){
    var f = e.target.dataset.f; if (!f) return;
    cfg.items[+e.target.closest('.cm-card').dataset.i][f] = e.target.value; save(); render();
  });
  R.addEventListener('change', function(e){
    if (e.target.dataset.f !== 'w') return;
    cfg.items[+e.target.closest('.cm-card').dataset.i].w = e.target.value; save(); render();
  });
  R.addEventListener('click', function(e){
    var a = e.target.dataset.a; if (!a) return;
    var i = +e.target.closest('.cm-card').dataset.i, it = cfg.items, t;
    if (a === 'x') it.splice(i, 1);
    else if (a === 'u' && i > 0) { t = it[i]; it[i] = it[i-1]; it[i-1] = t; }
    else if (a === 'd' && i < it.length - 1) { t = it[i]; it[i] = it[i+1]; it[i+1] = t; }
    save(); list(); render();
  });
  $('#addMsg').addEventListener('click', function(){
    var last = cfg.items[cfg.items.length - 1];
    cfg.items.push({w: last && last.w === '나' ? '상대' : '나', t:'새 메시지'}); save(); list(); render();
  });
  $('#iRa').addEventListener('change', function(){ cfg.wide = this.value === 'w'; save(); render(); fit(); });
  ['iMe','iPeer'].forEach(function(id){
    $('#' + id).addEventListener('change', function(){
      var f = this.files && this.files[0]; if (!f) return;
      var key = id === 'iMe' ? 'me' : 'peer', rd = new FileReader();
      rd.onload = function(){ cfg[key] = rd.result; save(); render(); };
      rd.readAsDataURL(f);
    });
  });
  // 탭: 기본 / 채팅
  var tb = document.querySelectorAll('.ps-seg button'), pn = document.querySelectorAll('.ps-pn');
  tb.forEach(function(b, i){ b.onclick = function(){ tb.forEach(function(x, k){ x.classList.toggle('on', k === i); pn[k].hidden = k !== i }) } });

  $('#reset').addEventListener('click', function(){
    try { localStorage.removeItem(STORE); } catch(e){}
    cfg = JSON.parse(JSON.stringify(DEF)); fill(); render();
  });

  try { var v = localStorage.getItem(STORE); cfg = v ? JSON.parse(v) : JSON.parse(JSON.stringify(DEF)); if (!cfg.items) throw 0; }
  catch(e){ cfg = JSON.parse(JSON.stringify(DEF)); }
  fill(); render();
  function fit(){
    var frame = $('.ps-frame'), s = $('#screen');
    var lw = cfg && cfg.wide ? 640 : 390, lh = cfg && cfg.wide ? 360 : 844;
    var k = Math.min(1, frame.clientWidth / lw);
    s.style.transform = k < 1 ? 'scale(' + k + ')' : '';
    frame.style.height = k < 1 ? (lh * k) + 'px' : '';
  }
  window.addEventListener('resize', fit);
  fit();
})();
