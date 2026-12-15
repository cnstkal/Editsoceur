/* 네이버 블로그 메인: 기본(탭 이름·하단바) / 게시글(여러 개, 추가할수록 화면이 길어짐) */
(function(){
  var $ = function(s){ return document.querySelector(s) };
  var esc = function(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;') };

  var POST = { label: '당신을 위한 추천 글', author: '죠이모먼트', title: '유튜브 프리미엄 가족 요금제 일본 우회 방법 | 인도 우회 UPI 막힘 | 기존 가족 그룹 삭제 방법', desc: '유튜브 프리미엄을 거의 5년간 우회하면서 아르헨티나, 터키, 브라질, 인도… 정말 많은 나라에 디지털 이민을 많이 다녔는데요.', count: '20', av: '', th: '' };
  var DEF = { all: '전체', nei: '이웃새글', more: '더보기 ⌄', bar: true, me: '', posts: [POST] };
  var cfg = JSON.parse(JSON.stringify(DEF));
  var FIELDS = [['label','추천 라벨',20],['author','작성자',12],['title','글 제목',0],['desc','요약',0],['count','사진 수',4]];

  /* 기본 탭 */
  function renderBasic(){
    $('#chA').textContent = cfg.all; $('#chN').textContent = cfg.nei; $('#chM').textContent = cfg.more;
    $('#tabsBar').style.display = cfg.bar ? '' : 'none';
    $('#meProf').hidden = !cfg.bar;
    $('#meImg').src = cfg.me || ''; if(!cfg.me) $('#meImg').removeAttribute('src');
  }
  $('#inAll').addEventListener('input', function(){ cfg.all = this.value; renderBasic() });
  $('#inNei').addEventListener('input', function(){ cfg.nei = this.value; renderBasic() });
  $('#inMore').addEventListener('input', function(){ cfg.more = this.value; renderBasic() });
  $('#barOn').addEventListener('change', function(){ cfg.bar = this.checked; renderBasic(); fit() });
  $('#iMe').addEventListener('change', function(){ readFile(this, function(url){ cfg.me = url; renderBasic() }) });

  /* 게시글 탭 */
  function feedHTML(){
    return cfg.posts.map(function(p){
      return '<article class="mn-feed"><div class="mn-who">'
        + (p.av ? '<img class="mn-av" src="' + esc(p.av) + '" alt="">' : '<span class="mn-av"></span>')
        + '<div><small>' + esc(p.label) + '</small><b>' + esc(p.author) + '</b></div>'
        + '<button class="mn-follow" type="button">이웃추가</button></div>'
        + '<h2 class="mn-title">' + esc(p.title) + '</h2>'
        + '<p class="mn-desc">' + esc(p.desc) + '</p>'
        + '<div class="mn-thumb">' + (p.th ? '<img src="' + esc(p.th) + '" alt="">' : '') + '<span class="mn-count">' + esc(p.count) + '</span></div>'
        + '</article>';
    }).join('');
  }
  function renderFeed(){ $('#feed').innerHTML = feedHTML(); fit() }

  function postsEditor(){
    $('#posts').innerHTML = cfg.posts.map(function(p, i){
      return '<div class="pe" data-i="' + i + '"><b>게시글 ' + (i + 1) + '</b>'
        + FIELDS.map(function(f){
            return f[0] === 'title' || f[0] === 'desc'
              ? '<label>' + f[1] + '<textarea rows="2" data-k="' + f[0] + '">' + esc(p[f[0]]) + '</textarea></label>'
              : '<label>' + f[1] + '<input data-k="' + f[0] + '" value="' + esc(p[f[0]]) + '"' + (f[2] ? ' maxlength="' + f[2] + '"' : '') + '></label>';
          }).join('')
        + '<label>작성자 사진<input type="file" accept="image/*" data-f="av"></label>'
        + '<label>본문 사진<input type="file" accept="image/*" data-f="th"></label>'
        + (cfg.posts.length > 1 ? '<button type="button" class="xb" data-del="' + i + '">이 게시글 삭제</button>' : '')
        + '</div>';
    }).join('');
  }
  $('#posts').addEventListener('input', function(e){
    var t = e.target, i = t.closest('.pe') && +t.closest('.pe').dataset.i, k = t.dataset.k;
    if(isNaN(i) || !k) return;
    cfg.posts[i][k] = t.value; renderFeed();
  });
  $('#posts').addEventListener('change', function(e){
    var t = e.target, i = t.closest('.pe') && +t.closest('.pe').dataset.i, f = t.dataset.f;
    if(isNaN(i) || !f) return;
    readFile(t, function(url){ cfg.posts[i][f] = url; renderFeed() }, function(){ cfg.posts[i][f] = ''; renderFeed() });
  });
  $('#posts').addEventListener('click', function(e){
    var d = e.target.dataset.del;
    if(d == null) return;
    cfg.posts.splice(+d, 1); postsEditor(); renderFeed();
  });
  $('#addPost').addEventListener('click', function(){
    cfg.posts.push(JSON.parse(JSON.stringify(POST))); cfg.posts[cfg.posts.length - 1].title = '새 게시글'; cfg.posts[cfg.posts.length - 1].desc = '';
    postsEditor(); renderFeed();
  });

  function readFile(input, ok, none){
    var f = input.files && input.files[0];
    if(!f){ if(none) none(); return }
    var r = new FileReader(); r.onload = function(){ ok(r.result) }; r.readAsDataURL(f);
  }

  /* 탭 전환 */
  var tb = document.querySelectorAll('.ps-seg button'), pn = document.querySelectorAll('.ps-pn');
  tb.forEach(function(b, i){ b.onclick = function(){ tb.forEach(function(x, k){ x.classList.toggle('on', k === i); pn[k].hidden = k !== i }) } });

  $('#reset').addEventListener('click', function(){
    cfg = JSON.parse(JSON.stringify(DEF));
    $('#inAll').value = cfg.all; $('#inNei').value = cfg.nei; $('#inMore').value = cfg.more; $('#barOn').checked = true;
    postsEditor(); renderBasic(); renderFeed();
  });

  /* 휴대폰 화면을 창 폭에 맞춰 줄이고, 게시글이 늘면 프레임도 길어짐 */
  function fit(){
    var frame = $('.ps-frame'), s = $('#screen');
    var k = Math.min(1, frame.clientWidth / 390), H = s.offsetHeight;
    s.style.transformOrigin = 'top left';
    s.style.transform = k < 1 ? 'scale(' + k + ')' : '';
    frame.style.height = k < 1 ? (H * k) + 'px' : '';
  }
  window.addEventListener('resize', fit);

  $('#inAll').value = cfg.all; $('#inNei').value = cfg.nei; $('#inMore').value = cfg.more;
  postsEditor(); renderBasic(); renderFeed();
})();
