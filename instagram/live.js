(function(){
  var $=function(i){return document.getElementById(i)};
  var DEF={user:'username',view:'1,020',ph:'Add a comment...',live:true,hearts:true,
    cm:[{t:'j',n:'username',x:''},{t:'c',n:'username',x:'안녕하세요!'},{t:'c',n:'username',x:'오늘도 라이브 잘 보고 있어요'}]};
  var S,av,bg,ratio=1,T={x:0,y:0,s:1};
  var live=$('live'),AVX='<svg viewBox="0 0 58 58"><rect width="58" height="58" fill="#dcdcdc"/><circle cx="29" cy="23" r="10" fill="#fff"/><path d="M8 58c1-13 10-19 21-19s20 6 21 19z" fill="#fff"/></svg>';
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function unit(){live.style.setProperty('--u',(live.clientWidth/675)+'px')}
  function place(){var w=live.clientWidth,h=live.clientHeight,p=$('lvBg');if(!bg||!w)return;
    var bh=Math.max(h,w/ratio*(ratio<w/h?1:1)),bw=bh*ratio;if(bw<w){bw=w;bh=w/ratio}
    p.style.width=bw+'px';p.style.height=bh+'px';
    p.style.transform='translate(-50%,-50%) translate('+T.x*w+'px,'+T.y*w+'px) scale('+T.s+')'}
  function hearts(){var u=live.clientWidth/675;
    [].forEach.call($('lvHearts').children,function(el){var a=el.dataset.p.split(',');
      el.style.left=a[0]*u+'px';el.style.top=a[1]*u+'px';el.style.width=a[2]*u+'px';if(el.classList.contains('fire'))el.style.fontSize=a[2]*.86*u+'px'});
    $('lvHearts').style.display=S.hearts?'':'none'}
  function render(){
    unit();
    $('lvNm').textContent=S.user;$('lvVw').textContent=S.view;$('lvPh').textContent=S.ph;
    $('lvLive').style.display=S.live?'':'none';
    var a=$('lvAv');if(av){var im=a.querySelector('img');if(!im){im=document.createElement('img');im.alt='';a.innerHTML='';a.appendChild(im)}if(im.getAttribute('src')!==av)im.src=av}else a.innerHTML='';
    var b=$('lvBg');b.style.display=bg?'':'none';if(bg){if(b.getAttribute('src')!==bg)b.src=bg;place()}
    $('lvCm').innerHTML=S.cm.map(function(c){
      var j=c.t==='j';
      return '<div class="lv-r"><div class="lv-ca">'+AVX+'</div><div class="lv-t'+(j?' j':'')+'">'+
        (j?'<b>'+esc(c.n)+' joined</b>':'<b>'+esc(c.n)+'</b><span>'+esc(c.x)+'</span>')+'</div></div>'}).join('');
    hearts()}
  function cmEd(){
    $('cmList').innerHTML=S.cm.map(function(c,i){
      return '<div class="cr" data-i="'+i+'"><select data-k="t"><option value="c"'+(c.t==='c'?' selected':'')+'>댓글</option><option value="j"'+(c.t==='j'?' selected':'')+'>입장</option></select>'+
        '<input data-k="n" placeholder="아이디" value="'+esc(c.n)+'">'+
        '<button type="button" data-d="1">✕</button>'+
        '<input data-k="x" placeholder="내용" value="'+esc(c.x)+'"'+(c.t==='j'?' disabled':'')+'></div>'}).join('')}
  function set(){$('iUser').value=S.user;$('iView').value=S.view;$('iPh').value=S.ph;$('iLive').checked=S.live;$('iHearts').checked=S.hearts;cmEd()}
  function load(){S=JSON.parse(JSON.stringify(DEF));av=bg=null;T={x:0,y:0,s:1};$('iZoom').value=100;$('iAv').value='';$('iPhoto').value='';set();render()}
  function read(){S.user=$('iUser').value;S.view=$('iView').value;S.ph=$('iPh').value;S.live=$('iLive').checked;S.hearts=$('iHearts').checked}
  ['iUser','iView','iPh'].forEach(function(k){$(k).addEventListener('input',function(){read();render()})});
  ['iLive','iHearts'].forEach(function(k){$(k).addEventListener('change',function(){read();render()})});
  $('cmList').addEventListener('input',function(e){var k=e.target.dataset.k;if(!k)return;S.cm[+e.target.closest('.cr').dataset.i][k]=e.target.value;render()});
  $('cmList').addEventListener('change',function(e){if(e.target.dataset.k==='t'){cmEd()}});
  $('cmList').addEventListener('click',function(e){var b=e.target.closest('[data-d]');if(!b)return;S.cm.splice(+b.closest('.cr').dataset.i,1);cmEd();render()});
  $('cmAdd').onclick=function(){if(S.cm.length>=8)return;S.cm.push({t:'c',n:'username',x:''});cmEd();render()};
  function rd(f,cb){var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsDataURL(f)}
  $('iAv').onchange=function(){if(this.files[0])IGImg.read(this.files[0],function(d){av=d;render()})};
  $('iPhoto').onchange=function(){if(this.files[0])rd(this.files[0],function(d){var im=new Image();im.onload=function(){ratio=im.width/im.height;bg=d;T={x:0,y:0,s:1};$('iZoom').value=100;render()};im.src=d})};
  $('photoDel').onclick=function(){bg=null;$('iPhoto').value='';render()};
  $('posReset').onclick=function(){T={x:0,y:0,s:1};$('iZoom').value=100;place()};
  function setS(s){T.s=Math.max(.2,Math.min(5,s));$('iZoom').value=Math.round(T.s*100);place()}
  $('iZoom').oninput=function(){T.s=this.value/100;place()};
  var P={},last=null;
  function dist(){var a=Object.values(P);return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}
  function mid(){var a=Object.values(P);return{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}}
  live.addEventListener('pointerdown',function(e){live.setPointerCapture(e.pointerId);P[e.pointerId]={x:e.clientX,y:e.clientY};last=Object.keys(P).length===2?{d:dist(),m:mid()}:null});
  live.addEventListener('pointermove',function(e){if(!P[e.pointerId]||!bg)return;var w=live.clientWidth,n=Object.keys(P).length;
    if(n===1){T.x+=(e.clientX-P[e.pointerId].x)/w;T.y+=(e.clientY-P[e.pointerId].y)/w;P[e.pointerId]={x:e.clientX,y:e.clientY}}
    else if(n===2){P[e.pointerId]={x:e.clientX,y:e.clientY};var d=dist(),m=mid();if(last){T.x+=(m.x-last.m.x)/w;T.y+=(m.y-last.m.y)/w;setS(T.s*d/last.d)}last={d:d,m:m}}
    place()});
  function up(e){delete P[e.pointerId];last=null}
  live.addEventListener('pointerup',up);live.addEventListener('pointercancel',up);
  live.addEventListener('wheel',function(e){if(!bg)return;e.preventDefault();setS(T.s*Math.exp(-e.deltaY*.0015))},{passive:false});
  window.addEventListener('resize',function(){unit();hearts();place()});
  if(window.ResizeObserver)new ResizeObserver(function(){unit();hearts();place()}).observe(live);
  $('reset').onclick=load;
  $('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
    (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){
      return IGImg.capture(live,{scale:8,backgroundColor:null,logging:false})}).then(function(c){
      c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='instagram-live.png';
        document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t},'image/png')
    }).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장에 실패했습니다.')})};
  document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
  load();
})();
