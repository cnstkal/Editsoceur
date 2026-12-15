/* 위챗 프로필: 편집 패널 입력을 미리보기에 바로 반영. 모멘트는 켜고 끌 수 있고 사진은 한 번에 최대 5장. */
(function(){
  var $ = function(s){ return document.querySelector(s) };
  var MAX = 5;
  var DEF = {name:'이름', id:'WeChat ID: id', area:'지역: 한국', desc:'이 대화 상대에 별칭, 태그, 휴대폰 번호, 설명 또는 이미지를 추가하고 권한을 설정하세요.', mo:true, moImgs:[]};
  var cfg = JSON.parse(JSON.stringify(DEF));

  function renderMoments(){
    $('#moRow').hidden = !cfg.mo;
    var th = $('#moTh'), h = '';
    for (var i = 0; i < MAX; i++) {
      h += cfg.moImgs[i] ? '<img alt="" src="' + cfg.moImgs[i] + '">' : '<i></i>';
    }
    th.innerHTML = h;
  }
  function render(){
    $('#pName').textContent = cfg.name; $('#pId').textContent = cfg.id;
    $('#pArea').textContent = cfg.area; $('#pDesc').textContent = cfg.desc;
    renderMoments();
  }
  function fill(){
    $('#inName').value = cfg.name; $('#inId').value = cfg.id; $('#inArea').value = cfg.area; $('#inDesc').value = cfg.desc;
    $('#moOn').checked = !!cfg.mo; $('#moCount').textContent = cfg.moImgs.length + ' / ' + MAX + '장';
  }
  [['inName','name'],['inId','id'],['inArea','area'],['inDesc','desc']].forEach(function(p){
    $('#' + p[0]).addEventListener('input', function(){ cfg[p[1]] = this.value; render() });
  });

  // 프로필 사진: 한 장
  $('#iAv').addEventListener('change', function(){
    var f = this.files && this.files[0];
    $('#pAv').src = f ? URL.createObjectURL(f) : '';
    if (!f) $('#pAv').removeAttribute('src');
  });

  // 모멘트 켜기/끄기
  $('#moOn').addEventListener('change', function(){ cfg.mo = this.checked; render(); });

  // 모멘트 사진: 한 번에 최대 5장 (새로 고르면 그 사진들로 교체)
  $('#iMo').addEventListener('change', function(){
    var files = Array.prototype.slice.call(this.files || []).slice(0, MAX);
    cfg.moImgs = [];
    if (!files.length) { fill(); render(); return; }
    var left = files.length;
    files.forEach(function(f, i){
      var rd = new FileReader();
      rd.onload = function(){ cfg.moImgs[i] = rd.result; if (--left === 0) { fill(); render(); } };
      rd.readAsDataURL(f);
    });
  });

  $('#reset').addEventListener('click', function(){
    cfg = JSON.parse(JSON.stringify(DEF));
    $('#iMo').value = ''; $('#iAv').value = ''; $('#pAv').removeAttribute('src');
    fill(); render();
  });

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
