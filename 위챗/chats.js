/* 위챗 위챗 채팅 목록: 편집 패널 입력을 미리보기에 바로 반영한다. */
(function(){
  var $ = function(s){ return document.querySelector(s) };

  var DEF = {title:'채팅', rows:'친구 이름|메시지 미리보기|오늘|2\n단톡방 이름|참고: 메시지를 입력하세요|토요일|86\n결제 알림|금액 안내|화요일|\n공식 계정|소식 미리보기|화요일|.\n또 다른 친구|[스티커]|12/7|1\n이름 5|메시지|11/12|\n이름 6|메시지|11/11|\n이름 7|[스티커]|11/5|'};
  var cfg = JSON.parse(JSON.stringify(DEF));
  var PAL = ['#f4a340','#07c160','#1485ee','#8e6ce0','#e8607a','#5aa8a0','#c58b4e'];
  function avatar(t, i){ return '<span class="av" style="background:' + PAL[i % PAL.length] + '">' + (t.charAt(0) || '?') + '</span>'; }

  function render(){
    $('#cTitle').textContent = cfg.title;
    $('#cList').innerHTML = cfg.rows.split('\n').filter(function(r){ return r.trim() }).map(function(r, i){
      var p = r.split('|'), bd = (p[3] || '').trim();
      return '<div class="cl-row">' + avatar(p[0] || '', i) + (bd === '.' ? '<i class="cl-bd dot"></i>' : bd ? '<i class="cl-bd">' + bd + '</i>' : '') +
        '<div class="cl-txt"><div class="cl-top"><b></b><small></small></div><div class="cl-sub"></div></div></div>';
    }).join('');
    var rows = $('#cList').children;
    cfg.rows.split('\n').filter(function(r){ return r.trim() }).forEach(function(r, i){
      var p = r.split('|');
      rows[i].querySelector('b').textContent = p[0] || '';
      rows[i].querySelector('small').textContent = p[2] || '';
      rows[i].querySelector('.cl-sub').textContent = p[1] || '';
    });
  }
  function fill(){ $('#inTitle').value = cfg.title; $('#inRows').value = cfg.rows }
  $('#inTitle').addEventListener('input', function(){ cfg.title = this.value; render() });
  $('#inRows').addEventListener('input', function(){ cfg.rows = this.value; render() });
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
