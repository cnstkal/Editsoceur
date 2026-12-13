/* 블로그 게시글(글형): 편집 패널 입력을 미리보기에 바로 반영한다. */
(function(){
  var $ = function(s){ return document.querySelector(s) };

  var DEF = {
    blog: '블로그 이름',
    cat: '카테고리',
    title: '글 제목을 입력하세요',
    name: '작성자',
    date: '2026. 00. 00.',
    body: '본문을 입력하세요.',
    tags: '#태그1, #태그2',
    counts: '0, 0, 0',
    desc: '블로거 소개를 입력하세요.',
    nei: '이웃 0명',
    it1: '카테고리 글 제목 1',
    it2: '카테고리 글 제목 2'
  };
  var cfg = JSON.parse(JSON.stringify(DEF));

  var ids = {inBlog:'blog', inCat:'cat', inTitle:'title', inName:'name', inDate:'date', inBody:'body',
             inTags:'tags', inCounts:'counts', inDesc:'desc', inNei:'nei'};

  function render(){
    $('#p2Blog').textContent = cfg.blog;
    $('#p2Cat').textContent = cfg.cat;
    $('#p2ListCat').textContent = cfg.cat;
    $('#p2Title').textContent = cfg.title;
    $('#p2Name').textContent = cfg.name;
    $('#p2CardName').firstChild.nodeValue = cfg.name + ' ';
    $('#p2CardNei').textContent = cfg.nei;
    $('#p2Date').textContent = cfg.date;
    $('#p2Body').textContent = cfg.body;
    $('#p2CardDesc').textContent = cfg.desc;
    $('#p2It1').textContent = cfg.it1;
    $('#p2It2').textContent = cfg.it2;

    var c = cfg.counts.split(',').map(function(x){ return x.trim() });
    $('#p2Like').textContent = c[0] || '0';
    $('#p2Cmt').textContent = c[1] || '0';
    $('#p2Share').textContent = c[2] || '0';

    var tags = cfg.tags.split(',').map(function(x){ return x.trim() }).filter(Boolean);
    var box = $('#p2Tags');
    box.innerHTML = '';
    tags.forEach(function(t){
      var s = document.createElement('span'); s.textContent = t; box.appendChild(s);
    });
  }
  function fill(){
    Object.keys(ids).forEach(function(id){ $('#' + id).value = cfg[ids[id]] });
  }
  Object.keys(ids).forEach(function(id){
    $('#' + id).addEventListener('input', function(){
      cfg[ids[id]] = $('#' + id).value; render();
    });
  });
  /* 목록 제목 2개는 편집 항목이 없으므로 본문 제목과 함께 고정 */

  function photo(input, imgs){
    input.addEventListener('change', function(){
      var f = input.files && input.files[0];
      imgs.forEach(function(img){
        if(!f) img.removeAttribute('src');
        else img.src = URL.createObjectURL(f);
      });
    });
  }
  photo($('#iAv'), [$('#p2Av'), $('#p2CardAv')]);
  photo($('#iPh1'), [$('#ph1')]);
  photo($('#iPh2'), [$('#ph2')]);
  photo($('#iPh3'), [$('#ph3')]);
  photo($('#iPh4'), [$('#ph4')]);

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
