/* 네이버블로그 공통: PNG 저장 + 애니메이션(스크롤만) 저장 */
(function(){
  var $ = function(s){ return document.querySelector(s) };

  /* 애니메이션은 스크롤만 쓴다: 페이드 인 버튼은 넣지 않음 (eanim.js가 읽기 전에 제거) */
  [].forEach.call(document.querySelectorAll('#anOv [data-m="appear"]'), function(b){ b.remove() });

  /* PNG 저장: 미리보기 화면을 축소 없이(원래 크기로) 찍는다 */
  $('#savePng').addEventListener('click', function(){
    var bt = this, tx = bt.textContent, s = $('#screen');
    var tr = s.style.transform, to = s.style.transformOrigin;
    bt.disabled = true; bt.textContent = '저장 중...';
    s.style.transform = ''; s.style.transformOrigin = '';
    html2canvas(s, { scale: 3, useCORS: true, backgroundColor: '#fff', logging: false })
      .then(function(c){
        c.toBlob(function(bl){
          var a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = 'naver-blog.png';
          document.body.appendChild(a); a.click(); a.remove();
        });
      })
      .catch(function(){ alert('PNG 저장에 실패했습니다.') })
      .then(function(){ s.style.transform = tr; s.style.transformOrigin = to; bt.disabled = false; bt.textContent = tx });
  });
})();
