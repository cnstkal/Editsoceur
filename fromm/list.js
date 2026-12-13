/* 프롬 프롬 목록: 편집 패널 입력을 미리보기에 바로 반영한다. */
(function(){
  var $ = function(s){ return document.querySelector(s) };

  var DEF = {me:'내 이름', best:'아티스트 이름', bestSub:'상태 메시지', bestCnt:'+1160', rows:'아티스트 1|상태 메시지\n아티스트 2|상태 메시지\n아티스트 3|\n아티스트 4|\n아티스트 5|상태 메시지'};
  var cfg = JSON.parse(JSON.stringify(DEF));
  var map = [['inMe','me','lMe'],['inBest','best','lBest'],['inBestSub','bestSub','lBestSub'],['inBestCnt','bestCnt','lBestCnt']];
  var imgs = {};
  function render(){
    map.forEach(function(m){ $('#' + m[2]).textContent = cfg[m[1]] });
    var rows = cfg.rows.split('\n').filter(function(r){ return r.trim() });
    $('#lN').textContent = rows.length;
    $('#lList').innerHTML = rows.map(function(){ return '<div class="ls-row"><span class="ls-av"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7z"/></svg></span><div><b></b><small></small></div></div>' }).join('');
    var els = $('#lList').children;
    rows.forEach(function(r, i){ var p = r.split('|'); els[i].querySelector('b').textContent = p[0] || ''; els[i].querySelector('small').textContent = p[1] || '' });
  }
  function fill(){ map.forEach(function(m){ $('#' + m[0]).value = cfg[m[1]] }); $('#inRows').value = cfg.rows }
  map.forEach(function(m){ $('#' + m[0]).addEventListener('input', function(){ cfg[m[1]] = this.value; render() }) });
  $('#inRows').addEventListener('input', function(){ cfg.rows = this.value; render() });
  [['iMe','lMeImg'],['iBest','lBestImg']].forEach(function(p){
    photo($('#' + p[0]), function(u){ if(u) $('#' + p[1]).src = u; else $('#' + p[1]).removeAttribute('src') });
  });
  $('#reset').addEventListener('click', function(){ cfg = JSON.parse(JSON.stringify(DEF)); fill(); render() });
  fill(); render();
  function photo(input, fn){
    input.addEventListener('change', function(){
      var f = input.files && input.files[0];
      fn(f ? URL.createObjectURL(f) : '');
    });
  }

  function fit(){
    var frame = $('.ps-frame'), s = $('#screen');
    var k = Math.min(1, frame.clientWidth / 390);
    s.style.transform = k < 1 ? 'scale(' + k + ')' : '';
    frame.style.height = k < 1 ? (844 * k) + 'px' : '';
  }
  window.addEventListener('resize', fit);
  fit();
})();
