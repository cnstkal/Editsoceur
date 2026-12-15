/* 위챗 편집 화면 공통: 미리보기(#screen)를 PNG로 저장. 저장할 때만 화면 축소(transform)를 풀었다가 되돌린다. */
(function(){
  var btn = document.getElementById('savePng'); if (!btn) return;
  btn.onclick = function(){
    var b = this, label = b.textContent, scr = document.getElementById('screen'), prev = scr.style.transform;
    b.disabled = true; b.textContent = '저장 중...';
    scr.style.transform = 'none';
    html2canvas(scr, {scale: 3, useCORS: true, backgroundColor: '#fff', logging: false}).then(function(c){
      scr.style.transform = prev;
      c.toBlob(function(bl){
        var a = document.createElement('a'); a.href = URL.createObjectURL(bl);
        a.download = (document.body.dataset.file || 'wechat') + '.png';
        document.body.appendChild(a); a.click(); a.remove();
        b.disabled = false; b.textContent = label;
      });
    }).catch(function(){ scr.style.transform = prev; b.disabled = false; b.textContent = label; alert('PNG 저장 실패'); });
  };
})();
