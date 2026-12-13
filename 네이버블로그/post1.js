/* 블로그 게시글(사진형): 편집 패널 입력을 미리보기에 바로 반영한다. */
(function(){
  var $ = function(s){ return document.querySelector(s) };

  var DEF = {
    blog: '파워블로거 연습생',
    cat: '[블챌] 주간일기 챌린지',
    title: '아무것도한게없음',
    name: '삼',
    date: '2026. 12. 4. 18:31 · 비공개',
    body: '동생생일기념..'
  };
  var cfg = JSON.parse(JSON.stringify(DEF));

  var ids = {inBlog:'blog', inCat:'cat', inTitle:'title', inName:'name', inDate:'date', inBody:'body'};

  function render(){
    $('#p1Blog').textContent = cfg.blog;
    $('#p1Cat').textContent = cfg.cat;
    $('#p1Title').textContent = cfg.title;
    $('#p1Name').textContent = cfg.name;
    $('#p1Date').textContent = cfg.date;
    $('#p1Body').textContent = cfg.body;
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
  photo($('#iAv'), [$('#p1Av')]);
  photo($('#iPh1'), [$('#ph1')]);
  photo($('#iPh2'), [$('#ph2')]);
  photo($('#iPh3'), [$('#ph3')]);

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
