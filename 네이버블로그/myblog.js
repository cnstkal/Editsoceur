/* 내 블로그: 기본(블로그 이름·별명·방문수·프로필·커버·하단바) / 게시글(글 날짜·읽음 수·글 사진) */
(function(){
  var $ = function(s){ return document.querySelector(s) };

  var DEF = { title: '파워블로거 연습생', nick: '삼', nei: '2명의 이웃', today: '0', total: '120', date: '2026. 12. 4. · 비공개', read: '0 읽음', bar: true };
  var cfg = JSON.parse(JSON.stringify(DEF));
  var ids = { inTitle:'title', inNick:'nick', inNei:'nei', inToday:'today', inTotal:'total', inDate:'date', inRead:'read' };

  function render(){
    $('#mbTitle').textContent = cfg.title;
    $('#mbNick').textContent = cfg.nick;
    $('#mbNei').textContent = cfg.nei;
    $('#mbStat').textContent = '오늘 ' + cfg.today + ' · 전체 ' + cfg.total;
    $('#mbDate').textContent = cfg.date;
    $('#mbRead').textContent = cfg.read;
    $('#tabsBar').style.display = cfg.bar ? '' : 'none';
    $('#meProf').hidden = !cfg.bar;
  }
  function fill(){
    Object.keys(ids).forEach(function(id){ $('#' + id).value = cfg[ids[id]] });
    $('#barOn').checked = cfg.bar;
  }
  Object.keys(ids).forEach(function(id){
    $('#' + id).addEventListener('input', function(){ cfg[ids[id]] = this.value; render() });
  });
  $('#barOn').addEventListener('change', function(){ cfg.bar = this.checked; render() });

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
  photo($('#iMe'), [$('#meImg')]);

  /* 탭 전환 */
  var tb = document.querySelectorAll('.ps-seg button'), pn = document.querySelectorAll('.ps-pn');
  tb.forEach(function(b, i){ b.onclick = function(){ tb.forEach(function(x, k){ x.classList.toggle('on', k === i); pn[k].hidden = k !== i }) } });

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
