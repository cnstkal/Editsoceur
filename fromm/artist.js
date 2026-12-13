/* 프롬 프롬 아티스트 프로필: 편집 패널 입력을 미리보기에 바로 반영한다. */
(function(){
  var $ = function(s){ return document.querySelector(s) };

  var DEF = {days:'프롬친구와 함께한 날', count:'+1160', name:'아티스트 이름', sub:'상태 메시지', btn:'1:1 대화하기'};
  var cfg = JSON.parse(JSON.stringify(DEF));
  var map = [['inDays','days','aDays'],['inCount','count','aCount'],['inName','name','aName'],['inSub','sub','aSub'],['inBtn','btn','aBtn']];
  function render(){ map.forEach(function(m){ $('#' + m[2]).textContent = cfg[m[1]] }) }
  function fill(){ map.forEach(function(m){ $('#' + m[0]).value = cfg[m[1]] }) }
  map.forEach(function(m){ $('#' + m[0]).addEventListener('input', function(){ cfg[m[1]] = this.value; render() }) });
  photo($('#iBg'), function(u){ if(u) $('#aBg').src = u; else $('#aBg').removeAttribute('src') });
  photo($('#iAv'), function(u){ if(u) $('#aAv').src = u; else $('#aAv').removeAttribute('src') });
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
