/* 위챗 위챗 대화 상대: 편집 패널 입력을 미리보기에 바로 반영한다. */
(function(){
  var $ = function(s){ return document.querySelector(s) };

  var DEF = {title:'대화 상대', names:'가나다\nBella\nKim\nnana\nSoo\nWei\nYuna\nZed'};
  var cfg = JSON.parse(JSON.stringify(DEF));
  var PAL = ['#f4a340','#07c160','#1485ee','#8e6ce0','#e8607a','#5aa8a0','#c58b4e'];
  function avatar(t, i){ return '<span class="av" style="background:' + PAL[i % PAL.length] + '">' + (t.charAt(0) || '?') + '</span>'; }

  function render(){
    $('#cTitle').textContent = cfg.title;
    var g = {};
    cfg.names.split('\n').map(function(x){ return x.trim() }).filter(Boolean).forEach(function(n){
      var c = n.charAt(0).toUpperCase(); if(!/[A-Z]/.test(c)) c = '#';
      (g[c] = g[c] || []).push(n);
    });
    var keys = Object.keys(g).sort(function(a, b){ return a === '#' ? 1 : b === '#' ? -1 : a < b ? -1 : 1 });
    var h = '', i = 0;
    keys.forEach(function(k){
      h += '<div class="ct-h">' + k + '</div>';
      g[k].forEach(function(n){ h += '<div class="ct-p">' + avatar(n, i++) + '<b></b></div>'; });
    });
    $('#cList').innerHTML = h;
    var bs = $('#cList').querySelectorAll('.ct-p b'), j = 0;
    keys.forEach(function(k){ g[k].forEach(function(n){ bs[j++].textContent = n }) });
    $('#cIdx').innerHTML = '<span>⌕</span>' + keys.map(function(k){ return '<span>' + k + '</span>' }).join('');
  }
  function fill(){ $('#inTitle').value = cfg.title; $('#inNames').value = cfg.names }
  $('#inTitle').addEventListener('input', function(){ cfg.title = this.value; render() });
  $('#inNames').addEventListener('input', function(){ cfg.names = this.value; render() });
  $('#reset').addEventListener('click', function(){ cfg = JSON.parse(JSON.stringify(DEF)); fill(); render() });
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
