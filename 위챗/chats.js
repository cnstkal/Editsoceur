/* 위챗 채팅 목록: 대화마다 프로필 사진·이름·시간·내용·배지를 따로 편집하고 미리보기에 바로 반영한다. */
(function(){
  var $ = function(s){ return document.querySelector(s) };
  var STORE = 'wechat-chats-v2';
  var DEF = {title:'채팅', items:[
    {n:'친구 이름', m:'메시지 미리보기', t:'오늘', b:'2', av:''},
    {n:'단톡방 이름', m:'참고: 메시지를 입력하세요', t:'토요일', b:'86', av:''},
    {n:'결제 알림', m:'금액 안내', t:'화요일', b:'', av:''},
    {n:'공식 계정', m:'소식 미리보기', t:'화요일', b:'.', av:''},
    {n:'또 다른 친구', m:'[스티커]', t:'12/7', b:'1', av:''},
    {n:'이름 5', m:'메시지', t:'11/12', b:'', av:''},
    {n:'이름 6', m:'메시지', t:'11/11', b:'', av:''},
    {n:'이름 7', m:'[스티커]', t:'11/5', b:'', av:''}
  ]};
  var cfg;
  var PAL = ['#f4a340','#07c160','#1485ee','#8e6ce0','#e8607a','#5aa8a0','#c58b4e'];
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function save(){ try { localStorage.setItem(STORE, JSON.stringify(cfg)); } catch(e){} }

  function render(){
    $('#cTitle').textContent = cfg.title;
    $('#cList').innerHTML = cfg.items.map(function(it, i){
      var av = it.av ? 'background:url(' + it.av + ') center/cover' : 'background:' + PAL[i % PAL.length];
      var txt = it.av ? '' : esc((it.n || '?').charAt(0));
      var bd = (it.b || '').trim();
      return '<div class="cl-row"><span class="av" style="' + av + '">' + txt + '</span>' +
        (bd === '.' ? '<i class="cl-bd dot"></i>' : bd ? '<i class="cl-bd">' + esc(bd) + '</i>' : '') +
        '<div class="cl-txt"><div class="cl-top"><b>' + esc(it.n) + '</b><small>' + esc(it.t) + '</small></div><div class="cl-sub">' + esc(it.m) + '</div></div></div>';
    }).join('');
  }

  function list(){
    $('#rows').innerHTML = cfg.items.map(function(it, i){
      return '<div class="cm-card" data-i="' + i + '">' +
        '<label>프로필 사진<input type="file" accept="image/*" data-f="av"></label>' +
        '<label>이름<input data-f="n" value="' + esc(it.n) + '"></label>' +
        '<label>시간<input data-f="t" value="' + esc(it.t) + '"></label>' +
        '<label>내용<input data-f="m" value="' + esc(it.m) + '"></label>' +
        '<label>배지 (숫자 · . = 점 · 비우면 없음)<input data-f="b" value="' + esc(it.b) + '"></label>' +
        '<div class="cm-ops"><button type="button" data-a="u">↑</button><button type="button" data-a="d">↓</button><button type="button" data-a="x">✕ 삭제</button></div>' +
        '</div>';
    }).join('');
  }
  function fill(){ $('#inTitle').value = cfg.title; list(); }

  $('#inTitle').addEventListener('input', function(){ cfg.title = this.value; save(); render(); });
  var R = $('#rows');
  R.addEventListener('input', function(e){
    var f = e.target.dataset.f; if (!f) return;
    cfg.items[+e.target.closest('.cm-card').dataset.i][f] = e.target.value; save(); render();
  });
  R.addEventListener('change', function(e){
    if (e.target.dataset.f !== 'av') return;
    var file = e.target.files[0]; if (!file) return;
    var i = +e.target.closest('.cm-card').dataset.i, rd = new FileReader();
    rd.onload = function(){ cfg.items[i].av = rd.result; save(); render(); };
    rd.readAsDataURL(file);
  });
  R.addEventListener('click', function(e){
    var a = e.target.dataset.a; if (!a) return;
    var i = +e.target.closest('.cm-card').dataset.i, it = cfg.items, t;
    if (a === 'x') it.splice(i, 1);
    else if (a === 'u' && i > 0) { t = it[i]; it[i] = it[i-1]; it[i-1] = t; }
    else if (a === 'd' && i < it.length - 1) { t = it[i]; it[i] = it[i+1]; it[i+1] = t; }
    save(); list(); render();
  });
  $('#addRow').addEventListener('click', function(){
    cfg.items.push({n:'새 대화', m:'메시지', t:'오늘', b:'', av:''}); save(); list(); render();
  });
  $('#reset').addEventListener('click', function(){
    try { localStorage.removeItem(STORE); } catch(e){}
    cfg = JSON.parse(JSON.stringify(DEF)); fill(); render();
  });

  try { var v = localStorage.getItem(STORE); cfg = v ? JSON.parse(v) : JSON.parse(JSON.stringify(DEF)); if (!cfg.items) throw 0; }
  catch(e){ cfg = JSON.parse(JSON.stringify(DEF)); }
  fill(); render();

  function fit(){
    var frame = $('.ps-frame'), s = $('#screen');
    var k = Math.min(1, frame.clientWidth / 390);
    s.style.transform = k < 1 ? 'scale(' + k + ')' : '';
    frame.style.height = k < 1 ? (844 * k) + 'px' : '';
  }
  window.addEventListener('resize', fit);
  fit();
})();
