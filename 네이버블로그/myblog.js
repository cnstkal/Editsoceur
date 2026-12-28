/* 내 블로그: 기본(블로그 이름·별명·방문수·프로필·커버·하단바) / 게시글(여러 개, 개수 제한 없음) */
(function(){
  var $ = function(s){ return document.querySelector(s) };

  var DEF = { title: '파워블로거 연습생', nick: '삼', nei: '2명의 이웃', today: '0', total: '120', bar: true,
    posts: [{ date: '2026. 12. 4. · 비공개', read: '0 읽음', title: '오늘의 기록', desc: '블로그를 시작했어요. 천천히 채워 갈게요.', th: '', likeOn: true, like: '0', cm: '0' }] };
  var cfg = JSON.parse(JSON.stringify(DEF));
  var ids = { inTitle:'title', inNick:'nick', inNei:'nei', inToday:'today', inTotal:'total' };

  function render(){
    $('#mbTitle').textContent = cfg.title;
    $('#mbNick').textContent = cfg.nick;
    $('#mbNei').textContent = cfg.nei;
    $('#mbStat').textContent = '오늘 ' + cfg.today + ' · 전체 ' + cfg.total;
    $('#feed').innerHTML = cfg.posts.map(function(p){
      return '<article class="mb-post"><div class="mb-meta"><span class="mb-date">' + esc(p.date) + '</span><span class="mb-read">' + esc(p.read) + '</span></div>'
        + '<h2 class="mb-ptitle">' + esc(p.title) + '</h2>'
        + (p.desc.trim() ? '<p class="mb-pdesc">' + esc(p.desc) + '</p>' : '')
        + '<div class="mb-thumb">' + (p.th ? '<img src="' + esc(p.th) + '" alt="">' : '') + '</div>'
        + '<div class="mb-react">' + (p.likeOn ? '<span class="mb-like">♡ <b>' + esc(p.like) + '</b></span>' : '') + '<span class="mb-cm">댓글 <b>' + esc(p.cm) + '</b></span></div></article>';
    }).join('');
    $('#tabsBar').style.display = cfg.bar ? '' : 'none';
    $('#meProf').hidden = !cfg.bar;
  }
  function esc(v){ return String(v == null ? '' : v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;') }
  function inp(label, k, v){ return '<label>' + label + '<input data-k="' + k + '" value="' + esc(v) + '"></label>' }
  function editor(){
    $('#posts').innerHTML = cfg.posts.map(function(p, i){
      return '<div class="xc" data-i="' + i + '">'
        + '<div class="dcr c2">' + inp('날짜', 'date', p.date) + inp('읽음 수', 'read', p.read) + '</div>'
        + inp('제목', 'title', p.title)
        + '<label>요약<textarea rows="3" data-k="desc">' + esc(p.desc) + '</textarea></label>'
        + '<label>사진<input type="file" accept="image/*" data-f="th"></label>'
        + '<div class="dcr c2">' + (p.likeOn ? inp('좋아요', 'like', p.like) : '') + inp('댓글', 'cm', p.cm) + '</div>'
        + '<div class="xks"><label class="xk"><input type="checkbox" data-c="likeOn"' + (p.likeOn ? ' checked' : '') + '> 좋아요 버튼 보이기</label></div>'
        + '<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>';
    }).join('');
  }
  function at(t){ var c = t.closest('.xc'); return c && cfg.posts[+c.dataset.i] }
  $('#posts').addEventListener('input', function(e){ var t = e.target, p = at(t); if(p && t.dataset.k){ p[t.dataset.k] = t.value; render(); fit() } });
  $('#posts').addEventListener('change', function(e){
    var t = e.target, p = at(t); if(!p) return;
    if(t.dataset.c){ p[t.dataset.c] = t.checked; editor(); render(); fit(); return }
    if(t.dataset.f){ var f = t.files && t.files[0]; p[t.dataset.f] = f ? URL.createObjectURL(f) : ''; render(); fit() }
  });
  $('#posts').addEventListener('click', function(e){
    var a = e.target.dataset.a; if(!a) return;
    var i = +e.target.closest('.xc').dataset.i, m = cfg.posts, j = a === 'u' ? i - 1 : i + 1;
    if(a === 'x') m.splice(i, 1); else { if(j < 0 || j >= m.length) return; var q = m[i]; m[i] = m[j]; m[j] = q }
    editor(); render(); fit();
  });
  $('#addPost').addEventListener('click', function(){
    cfg.posts.push({ date: '2026. 12. 4.', read: '0 읽음', title: '새 게시글', desc: '', th: '', likeOn: true, like: '0', cm: '0' });
    editor(); render(); fit();
  });
  function fill(){
    editor();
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
  photo($('#iMe'), [$('#meImg')]);

  /* 탭 전환 */
  var tb = document.querySelectorAll('.ps-seg button'), pn = document.querySelectorAll('.ps-pn');
  tb.forEach(function(b, i){ b.onclick = function(){ tb.forEach(function(x, k){ x.classList.toggle('on', k === i); pn[k].hidden = k !== i }) } });

  $('#reset').addEventListener('click', function(){
    cfg = JSON.parse(JSON.stringify(DEF)); fill(); render(); fit();
  });

  /* 휴대폰 화면을 창 폭에 맞춰 줄인다 */
  function fit(){
    var frame = $('.ps-frame'), s = $('#screen');
    var k = Math.min(1, frame.clientWidth / 390);
    s.style.transform = k < 1 ? 'scale(' + k + ')' : '';
    frame.style.height = k < 1 ? (s.offsetHeight * k) + 'px' : '';
  }
  window.addEventListener('resize', fit);

  fill(); render(); fit();
})();
