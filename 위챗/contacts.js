/* 위챗 대화 상대: 사람마다 프로필 사진·이름을 따로 편집. 목록은 이름 첫 글자로 자동 정렬·그룹화. */
(function(){
  var $ = function(s){ return document.querySelector(s) };
  var STORE = 'wechat-contacts-v2';
  var DEF = {title:'대화 상대', items:[
    {n:'가나다', av:''}, {n:'Bella', av:''}, {n:'Kim', av:''}, {n:'nana', av:''},
    {n:'Soo', av:''}, {n:'Wei', av:''}, {n:'Yuna', av:''}, {n:'Zed', av:''}
  ]};
  var cfg;
  var PAL = ['#f4a340','#07c160','#1485ee','#8e6ce0','#e8607a','#5aa8a0','#c58b4e'];
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function save(){ try { localStorage.setItem(STORE, JSON.stringify(cfg)); } catch(e){} }

  function render(){
    $('#cTitle').textContent = cfg.title;
    var g = {}, order = 0;
    cfg.items.forEach(function(it, idx){
      var n = (it.n || '').trim(); if (!n) return;
      var c = n.charAt(0).toUpperCase(); if (!/[A-Z]/.test(c)) c = /[가-힣]/.test(c) ? c : '#';
      (g[c] = g[c] || []).push({it: it, idx: idx});
    });
    var keys = Object.keys(g).sort(function(a, b){ return a === '#' ? 1 : b === '#' ? -1 : a < b ? -1 : 1 });
    var h = '';
    keys.forEach(function(k){
      h += '<div class="ct-h">' + k + '</div>';
      g[k].forEach(function(e){
        var av = e.it.av ? 'background:url(' + e.it.av + ') center/cover' : 'background:' + PAL[e.idx % PAL.length];
        var txt = e.it.av ? '' : esc(e.it.n.charAt(0));
        h += '<div class="ct-p"><span class="av" style="' + av + '">' + txt + '</span><b>' + esc(e.it.n) + '</b></div>';
      });
    });
    $('#cList').innerHTML = h;
  }

  function list(){
    $('#rows').innerHTML = cfg.items.map(function(it, i){
      return '<div class="cm-card" data-i="' + i + '">' +
        '<label>프로필 사진<input type="file" accept="image/*" data-f="av"></label>' +
        '<label>이름<input data-f="n" value="' + esc(it.n) + '"></label>' +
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
    cfg.items.push({n:'새 친구', av:''}); save(); list(); render();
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
