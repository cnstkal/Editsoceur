/* 내 블로그: 편집 패널 입력을 미리보기에 바로 반영한다. */
(function(){
  var $ = function(s){ return document.querySelector(s) };

  var DEF = {
    title: '파워블로거 연습생',
    nick: '삼',
    nei: '2명의 이웃',
    today: '0',
    total: '120',
    date: '2026. 12. 4. · 비공개',
    read: '0 읽음'
  };
  var cfg = JSON.parse(JSON.stringify(DEF));

  var ids = {inTitle:'title', inNick:'nick', inNei:'nei', inToday:'today', inTotal:'total', inDate:'date', inRead:'read'};

  function render(){
    $('#mbTitle').textContent = cfg.title;
    $('#mbNick').textContent = cfg.nick;
    $('#mbNei').textContent = cfg.nei;
    $('#mbStat').textContent = '오늘 ' + cfg.today + ' · 전체 ' + cfg.total;
    $('#mbDate').textContent = cfg.date;
    $('#mbRead').textContent = cfg.read;
  }
  function fill(){
    Object.keys(ids).forEach(function(id){ $('#' + id).value = cfg[ids[id]] });
  }
  Object.keys(ids).forEach(function(id){
    $('#' + id).addEventListener('input', function(){
      cfg[ids[id]] = $('#' + id).value; render();
    });
  });

  function photo(input, imgs){
    input.addEventListener('change', function(){
      var f = input.files && input.files[0];
      imgs.forEach(function(img){
        if(!f) img.removeAttribute('src');
        else img.src = URL.createObjectURL(f);
      });
    });
  }
  photo($('#iCover'), [$('#coverImg')]);
  photo($('#iPav'), [$('#pavImg')]);
  photo($('#iThumb'), [$('#thumbImg')]);

  $('#reset').addEventListener('click', function(){
    cfg = JSON.parse(JSON.stringify(DEF)); fill(); render();
  });

  /* 휴대폰 화면을 창 폭에 맞춰 줄인다 */
  function fit(){
    var frame = $('.ps-frame'), s = $('#screen');
    var k = Math.min(1, frame.clientWidth / 390);
    s.style.transform = k < 1 ? 'scale(' + k + ')' : '';
    frame.style.height = k < 1 ? (844 * k) + 'px' : '';
  }
  window.addEventListener('resize', fit);

  fill(); render(); fit();
})();
