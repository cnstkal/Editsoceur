/* 블로그 게시글(글형): 편집 패널 입력을 미리보기에 바로 반영한다. */
(function(){
  var $ = function(s){ return document.querySelector(s) };

  var DEF = {
    blog: '하루콩콩',
    cat: '소비',
    title: '유튜브 프리미엄 가족 요금제 일본 우회 방법 | 인도 우회 UPI 막힘 | 기존 가족 그룹 삭제 방법',
    name: '죠이모먼트',
    date: '2026. 9. 27. 5:05',
    body: '유튜브 프리미엄을 거의 5년간 우회하면서 아르헨티나, 터키, 브라질, 인도… 정말 많은 나라에 디지털 이민을 많이 다녔는데요.\n최근엔 인도 애플 기프트 카드를 이용해 유튜브 프리미엄을 이용했어요.\n그러다 갑자기..인도한테도 버림을 받았어요..',
    tags: '#유튜브프리미엄, #유튜브프리미엄우회',
    counts: '22, 10, 45',
    desc: 'joymoment_님의 블로그입니다.',
    nei: '이웃15명',
    it1: '유튜브 프리미엄 가족 요금제 일본 우회 방법 | 인도 우회 UPI 막힘 | 기존 가족 그룹 삭제 방법',
    it2: '루이비통 네오노에 MM 실사용 후기 | 보부상백으로 딱 ! + 가벼운 이너백 추천'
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
