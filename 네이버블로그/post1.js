/* 블로그 게시글 (하나): 기본 탭(블로그·카테고리·제목·작성자/날짜/공개·프로필) / 내용 탭(문단·사진 블록, 위아래 이동, 사진은 옆 사진과 나란히 가능) */
(function(){
  var $ = function(s){ return document.querySelector(s) };
  var esc = function(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;') };
  var clone = function(o){ return JSON.parse(JSON.stringify(o)) };

  var DEF = {
    blog: '파워블로거 연습생', cat: '[블챌] 주간일기 챌린지', title: '아무것도한게없음',
    name: '삼', date: '2026. 12. 4. 18:31', open: '전체공개', av: '',
    blocks: [ { t: 'p', v: '동생생일기념..' }, { t: 'img', src: '', pair: false } ]
  };
  var cfg = clone(DEF);

  /* 기본 탭 */
  function renderHead(){
    $('#p1Blog').textContent = cfg.blog;
    $('#p1Cat').textContent = cfg.cat;
    $('#p1Title').textContent = cfg.title;
    $('#p1Name').textContent = cfg.name;
    $('#p1Date').textContent = cfg.date + ' · ' + cfg.open;
    if(cfg.av) $('#p1Av').src = cfg.av; else $('#p1Av').removeAttribute('src');
  }
  function fillHead(){
    $('#inBlog').value = cfg.blog; $('#inCat').value = cfg.cat; $('#inTitle').value = cfg.title;
    $('#inName').value = cfg.name; $('#inDate').value = cfg.date; $('#inOpen').value = cfg.open;
  }
  [['#inBlog','blog'],['#inCat','cat'],['#inTitle','title'],['#inName','name'],['#inDate','date']].forEach(function(p){
    $(p[0]).addEventListener('input', function(){ cfg[p[1]] = this.value; renderHead() });
  });
  $('#inOpen').addEventListener('change', function(){ cfg.open = this.value; renderHead() });
  $('#iAv').addEventListener('change', function(){ readFile(this, function(u){ cfg.av = u; renderHead() }, function(){ cfg.av = ''; renderHead() }) });

  function readFile(input, ok, none){
    var f = input.files && input.files[0];
    if(!f){ if(none) none(); return }
    var r = new FileReader(); r.onload = function(){ ok(r.result) }; r.readAsDataURL(f);
  }

  /* 내용 탭: 블록은 DOM 노드를 그대로 옮겨서 올린 사진이 사라지지 않게 함 */
  var box = $('#blocks');
  function idx(b){ return cfg.blocks.indexOf(b) }
  function renumber(){
    var p = 0, im = 0;
    cfg.blocks.forEach(function(b){ var lab = b.el.querySelector(':scope > b'); lab.textContent = b.t === 'p' ? '문단 ' + (++p) : '사진 ' + (++im) });
  }
  function makeBlock(b){
    var d = document.createElement('div'); d.className = 'pe'; b.el = d;
    if(b.t === 'p'){
      d.innerHTML = '<b></b><label>내용<textarea rows="3"></textarea></label>';
      var ta = d.querySelector('textarea'); ta.value = b.v;
      ta.addEventListener('input', function(){ b.v = ta.value; renderContent() });
    } else {
      d.innerHTML = '<b></b><label>사진<input type="file" accept="image/*"></label><label class="chk">옆 사진과 나란히<input type="checkbox"></label>';
      var inp = d.querySelector('input[type=file]'), cb = d.querySelector('input[type=checkbox]');
      cb.checked = !!b.pair;
      inp.addEventListener('change', function(){ readFile(inp, function(u){ b.src = u; renderContent() }, function(){ b.src = ''; renderContent() }) });
      cb.addEventListener('change', function(){ b.pair = cb.checked; renderContent() });
    }
    var row = document.createElement('div'); row.className = 'row';
    row.innerHTML = '<button type="button" class="ps-ghost" data-mv="-1">↑ 위로</button><button type="button" class="ps-ghost" data-mv="1">↓ 아래로</button><button type="button" class="xb" data-del="1">삭제</button>';
    d.appendChild(row);
    row.addEventListener('click', function(e){
      var t = e.target; if(!t.dataset) return;
      var i = idx(b);
      if(t.dataset.mv){
        var j = i + (+t.dataset.mv);
        if(j < 0 || j >= cfg.blocks.length) return;
        var other = cfg.blocks[j];
        cfg.blocks[j] = b; cfg.blocks[i] = other;
        if(+t.dataset.mv < 0) other.el.before(d); else other.el.after(d);
        renumber(); renderContent();
      } else if(t.dataset.del){
        cfg.blocks.splice(i, 1); d.remove(); renumber(); renderContent();
      }
    });
    return d;
  }
  function buildBlocks(){
    box.innerHTML = '';
    cfg.blocks.forEach(function(b){ box.appendChild(makeBlock(b)) });
    renumber();
  }
  function addBlock(b){ cfg.blocks.push(b); box.appendChild(makeBlock(b)); renumber(); renderContent() }
  $('#addText').addEventListener('click', function(){ addBlock({ t: 'p', v: '' }) });
  $('#addPhoto').addEventListener('click', function(){ addBlock({ t: 'img', src: '', pair: false }) });

  function renderContent(){
    var out = '', i = 0, bl = cfg.blocks;
    function ph(b){ return '<div class="p1-ph">' + (b.src ? '<img src="' + esc(b.src) + '" alt="">' : '') + '</div>' }
    while(i < bl.length){
      var b = bl[i];
      if(b.t === 'p'){ out += '<p class="p1-body">' + esc(b.v) + '</p>'; i++ }
      else if(b.pair && i + 1 < bl.length && bl[i + 1].t === 'img'){ out += '<div class="p1-pair">' + ph(b) + ph(bl[i + 1]) + '</div>'; i += 2 }
      else { out += '<div class="p1-ph p1-one">' + (b.src ? '<img src="' + esc(b.src) + '" alt="">' : '') + '</div>'; i++ }
    }
    $('#content').innerHTML = out;
  }

  /* 탭 전환 */
  var tb = document.querySelectorAll('.ps-seg button'), pn = document.querySelectorAll('.ps-pn');
  tb.forEach(function(b, i){ b.onclick = function(){ tb.forEach(function(x, k){ x.classList.toggle('on', k === i); pn[k].hidden = k !== i }) } });

  $('#reset').addEventListener('click', function(){
    cfg = clone(DEF); fillHead(); renderHead(); buildBlocks(); renderContent(); $('#iAv').value = '';
  });

  /* 화면을 창 폭에 맞추고, 내용이 길어지면 프레임도 길어짐 */
  function fit(){
    var frame = $('.ps-frame'), s = $('#screen');
    var k = Math.min(1, frame.clientWidth / 390), H = s.offsetHeight;
    s.style.transformOrigin = 'top left';
    s.style.transform = k < 1 ? 'scale(' + k + ')' : '';
    frame.style.height = k < 1 ? (H * k) + 'px' : '';
  }
  window.addEventListener('resize', fit);

  fillHead(); renderHead(); buildBlocks(); renderContent(); fit();
})();
