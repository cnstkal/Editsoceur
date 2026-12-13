/* 위챗 위챗 대화방: 편집 패널 입력을 미리보기에 바로 반영한다. */
(function(){
  var $ = function(s){ return document.querySelector(s) };

  var DEF = {name:'대화 상대', badge:'105', ph:'길게 눌러 텍스트로 변환', msgs:'시간:11/12 오후 4:39\n나:안녕하세요.\n안내:위에 표시된 인사말\n상대:반가워요! 함께 채팅해요.\n상대:어느 그룹이에요?\n나:메시지를 입력하세요.'};
  var cfg = JSON.parse(JSON.stringify(DEF));
  function render(){
    $('#cName').textContent = cfg.name;
    var bd = $('#cBadge'); bd.textContent = cfg.badge; bd.style.display = cfg.badge.trim() ? '' : 'none';
    $('#cPh').textContent = cfg.ph;
    var box = $('#cMsgs'); box.innerHTML = '';
    var me = $('#iMe').dataset.src || '', peer = $('#iPeer').dataset.src || '';
    cfg.msgs.split('\n').filter(function(l){ return l.trim() }).forEach(function(l){
      var k = l.indexOf(':'), who = k < 0 ? '상대' : l.slice(0, k).trim(), txt = k < 0 ? l : l.slice(k + 1).trim(), d = document.createElement('div');
      if(who === '시간' || who === '안내'){ d.className = 'ch-t'; d.textContent = txt; }
      else {
        var mine = who === '나'; d.className = 'ch-m' + (mine ? ' me' : '');
        d.innerHTML = (mine ? (me ? '<img src="' + me + '" alt="">' : '<span class="ph"></span>') : (peer ? '<img src="' + peer + '" alt="">' : '<span class="ph"></span>')) + '<div class="ch-b"></div>';
        d.querySelector('.ch-b').textContent = txt;
      }
      box.appendChild(d);
    });
  }
  function fill(){ $('#inName').value = cfg.name; $('#inBadge').value = cfg.badge; $('#inMsgs').value = cfg.msgs; $('#inPh').value = cfg.ph }
  [['inName','name'],['inBadge','badge'],['inMsgs','msgs'],['inPh','ph']].forEach(function(p){
    $('#' + p[0]).addEventListener('input', function(){ cfg[p[1]] = this.value; render() });
  });
  ['iMe','iPeer'].forEach(function(id){
    $('#' + id).addEventListener('change', function(){
      var f = this.files && this.files[0]; this.dataset.src = f ? URL.createObjectURL(f) : ''; render();
    });
  });
  $('#reset').addEventListener('click', function(){ cfg = JSON.parse(JSON.stringify(DEF)); fill(); render() });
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
