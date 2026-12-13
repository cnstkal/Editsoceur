/* 위챗 위챗 프로필: 편집 패널 입력을 미리보기에 바로 반영한다. */
(function(){
  var $ = function(s){ return document.querySelector(s) };

  var DEF = {name:'이름', id:'WeChat ID: id', area:'지역: 한국', desc:'이 대화 상대에 별칭, 태그, 휴대폰 번호, 설명 또는 이미지를 추가하고 권한을 설정하세요.'};
  var cfg = JSON.parse(JSON.stringify(DEF));
  function render(){
    $('#pName').textContent = cfg.name; $('#pId').textContent = cfg.id;
    $('#pArea').textContent = cfg.area; $('#pDesc').textContent = cfg.desc;
  }
  function fill(){ $('#inName').value = cfg.name; $('#inId').value = cfg.id; $('#inArea').value = cfg.area; $('#inDesc').value = cfg.desc }
  [['inName','name'],['inId','id'],['inArea','area'],['inDesc','desc']].forEach(function(p){
    $('#' + p[0]).addEventListener('input', function(){ cfg[p[1]] = this.value; render() });
  });
  function photo(input, imgs){
    input.addEventListener('change', function(){
      var f = input.files && input.files[0];
      imgs.forEach(function(img){
        if(!f) img.removeAttribute('src'); else img.src = URL.createObjectURL(f);
      });
    });
  }

  photo($('#iAv'), [$('#pAv')]);
  photo($('#iMo'), [$('#pMo')]);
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
