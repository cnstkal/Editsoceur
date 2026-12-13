/* 네이버 블로그 메인: 편집 패널 입력을 미리보기에 바로 반영한다. */
(function(){
  var $ = function(s){ return document.querySelector(s) };

  var DEF = {
    label: '당신을 위한 추천 글',
    author: '죠이모먼트',
    title: '유튜브 프리미엄 가족 요금제 일본 우회 방법 | 인도 우회 UPI 막힘 | 기존 가족 그룹 삭제 방법',
    desc: '유튜브 프리미엄을 거의 5년간 우회하면서 아르헨티나, 터키, 브라질, 인도… 정말 많은 나라에 디지털 이민을 많이 다녔는데요.',
    count: '20'
  };
  var cfg = JSON.parse(JSON.stringify(DEF));

  var inLabel = $('#inLabel'), inAuthor = $('#inAuthor'), inTitle = $('#inTitle'), inDesc = $('#inDesc'), inCount = $('#inCount');

  function render(){
    $('#fLabel').textContent = cfg.label;
    $('#fAuthor').textContent = cfg.author;
    $('#fTitle').textContent = cfg.title;
    $('#fDesc').textContent = cfg.desc;
    $('#fCount').textContent = cfg.count;
  }
  function fill(){
    inLabel.value = cfg.label; inAuthor.value = cfg.author; inTitle.value = cfg.title;
    inDesc.value = cfg.desc; inCount.value = cfg.count;
  }

  inLabel.addEventListener('input', function(){ cfg.label = inLabel.value; render() });
  inAuthor.addEventListener('input', function(){ cfg.author = inAuthor.value; render() });
  inTitle.addEventListener('input', function(){ cfg.title = inTitle.value; render() });
  inDesc.addEventListener('input', function(){ cfg.desc = inDesc.value; render() });
  inCount.addEventListener('input', function(){ cfg.count = inCount.value; render() });

  function photo(input, img){
    input.addEventListener('change', function(){
      var f = input.files && input.files[0];
      if(!f){ img.removeAttribute('src'); return }
      img.src = URL.createObjectURL(f);
    });
  }
  photo($('#iAv'), $('#avImg'));
  photo($('#iAv'), $('#meImg'));
  photo($('#iThumb'), $('#thumbImg'));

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
