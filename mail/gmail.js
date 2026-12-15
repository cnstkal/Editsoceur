/* 지메일: 편집 패널 입력을 카드 미리보기에 바로 반영하고, 카드를 투명 PNG로 저장한다. */
(function(){
  var $ = function(i){ return document.getElementById(i) };
  var DEF = {theme:'light', sub:'Subject subject subject subject subject', from:"sender's name", to:'to me', time:'now', av:'', body:'add text here'};
  var D = JSON.parse(JSON.stringify(DEF));

  function render(){
    $('vSub').textContent = D.sub;
    $('vFrom').textContent = D.from;
    $('vTime').textContent = D.time;
    $('vBody').textContent = D.body;
    $('vTo').textContent = D.to + ' ⌄';
    $('card').classList.toggle('dark', D.theme === 'dark');
    var a = $('vAv');
    a.style.backgroundImage = D.av ? "url('" + D.av + "')" : '';
    a.classList.toggle('ph', !D.av);
  }
  [['iSub','sub'],['iFrom','from'],['iTo','to'],['iTime','time'],['iBody','body']].forEach(function(p){
    $(p[0]).addEventListener('input', function(){ D[p[1]] = this.value; render(); });
  });
  $('iTheme').addEventListener('change', function(){ D.theme = this.value; render(); });
  $('iAv').addEventListener('change', function(){
    var f = this.files && this.files[0]; if (!f) { D.av = ''; render(); return; }
    var r = new FileReader(); r.onload = function(){ D.av = r.result; render(); }; r.readAsDataURL(f);
  });

  // PNG 저장: 카드만 투명 배경으로 찍는다 (미리보기 확대 배율은 잠시 풀고 원래 크기로)
  $('savePng').addEventListener('click', function(){
    var b = this, label = b.textContent, cap = $('cap'), prev = cap.style.zoom;
    b.disabled = true; b.textContent = '저장 중...'; cap.style.zoom = '1';
    html2canvas($('card'), {scale: 3, useCORS: true, backgroundColor: null, logging: false}).then(function(c){
      cap.style.zoom = prev;
      c.toBlob(function(bl){
        var a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = 'gmail.png';
        document.body.appendChild(a); a.click(); a.remove();
        b.disabled = false; b.textContent = label;
      });
    }).catch(function(){ cap.style.zoom = prev; b.disabled = false; b.textContent = label; alert('PNG 저장 실패'); });
  });

  var tabs = document.querySelectorAll('#seg button'), pns = document.querySelectorAll('.editor>.pn');
  tabs.forEach(function(b, i){ b.onclick = function(){ tabs.forEach(function(x, j){ x.classList.toggle('on', i === j) }); pns.forEach(function(p, j){ p.hidden = i !== j }) } });

  function fill(){
    $('iTheme').value = D.theme; $('iSub').value = D.sub; $('iFrom').value = D.from; $('iTo').value = D.to; $('iTime').value = D.time; $('iBody').value = D.body;
    $('iAv').value = '';
    render();
  }
  $('reset').addEventListener('click', function(){ D = JSON.parse(JSON.stringify(DEF)); fill(); });
  fill();
})();
