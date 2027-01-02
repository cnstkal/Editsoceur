(function(){
  var $=function(i){return document.getElementById(i)};
  var DEF={ratio:'9:16',green:false,foot:true,user:'username',time:'1일',badge:true,seg:3,cur:2,pct:30,ph:'메시지 보내기...',cmt:false,ctx:'댓글을 입력하세요',post:false,pmi:true,pid:'username',mus:false,mti:'곡 제목',mar:'아티스트',mlb:'Music',msub:'play on apple music'};
  var S,av,cav,pimg,mimg,photo,grad,T,ratio=1,rot=0,raw=0;
  function set(){$('iUser').value=S.user;$('iTime').value=S.time;$('iPh').value=S.ph;
    $('iSeg').value=S.seg;$('iCur').value=S.cur;$('iPct').value=S.pct;$('iBadge').checked=S.badge;
    $('iRatio').value=S.ratio;$('iGreen').checked=S.green;$('iFoot').checked=S.foot;$('iCmt').checked=S.cmt;$('iCtx').value=S.ctx;$('iPost').checked=S.post;$('iPmi').checked=S.pmi;$('iPid').value=S.pid;$('iMus').checked=S.mus;$('iMti').value=S.mti;$('iMar').value=S.mar;$('iMlb').value=S.mlb;$('iMsub').value=S.msub}
  function read(){S.user=$('iUser').value;S.time=$('iTime').value;S.ph=$('iPh').value;
    S.seg=Math.max(1,Math.min(30,parseInt($('iSeg').value)||1));S.cur=Math.max(1,Math.min(S.seg,parseInt($('iCur').value)||1));S.pct=Math.max(0,Math.min(100,parseFloat($('iPct').value)||0));S.badge=$('iBadge').checked;
    S.ratio=$('iRatio').value;S.green=$('iGreen').checked;S.foot=$('iFoot').checked;S.cmt=$('iCmt').checked;S.ctx=$('iCtx').value;S.post=$('iPost').checked;S.pmi=$('iPmi').checked;S.pid=$('iPid').value;S.mus=$('iMus').checked;S.mti=$('iMti').value;S.mar=$('iMar').value;S.mlb=$('iMlb').value;S.msub=$('iMsub').value}
  function load(){S=JSON.parse(JSON.stringify(DEF));av=cav=pimg=mimg=photo=grad=null;$('iMimg').value='';rot=raw=0;$('iCmtIn').value='show';$('cmtFilm').hidden=true;$('iCav').value='';$('iPimg').value='';$('iRot').value=0;$('rotVal').textContent='0°';T={x:0,y:0,s:1};$('iZoom').value=100;$('iPhoto').value='';$('iAv').value='';$('iPhoto').value='';set();render()}
  function render(){
    var st=$('story').classList;st.toggle('wide',S.ratio==='16:9');st.toggle('green',S.green);st.toggle('nofoot',!S.foot);st.toggle('cmt-on',S.cmt);st.toggle('post-on',S.post&&!S.mus);st.toggle('mus-on',S.mus);$('vMti').textContent=S.mti;$('vMar').textContent=S.mar;$('vMlb').textContent=S.mlb;$('vMsub').textContent=S.msub;$('vMart').style.backgroundImage=mimg?'url('+mimg+')':'';$('vPid').textContent='@'+S.pid;$('vPmi').style.display=S.pmi&&pimg?'':'none';$('vPost').style.backgroundImage=pimg?'url('+pimg+')':'';blurBg();$('vCtx').textContent=S.ctx;$('vNm').textContent=S.user;$('vTm').textContent=S.time;$('vPh').textContent=S.ph;
    var vc=$('vCav');if(cav){var ci=vc.querySelector('img');if(!ci){ci=document.createElement('img');ci.alt='';vc.innerHTML='';vc.appendChild(ci)}if(ci.getAttribute('src')!==cav)ci.src=cav}else vc.innerHTML='';
    $('vBadge').style.display=S.badge?'':'none';
    var va=$('vAv');if(av){var ai=va.querySelector('img');if(!ai){ai=document.createElement('img');ai.alt='';va.innerHTML='';va.appendChild(ai)}if(ai.getAttribute('src')!==av)ai.src=av;va.style.backgroundImage='none'}else{va.innerHTML='';va.style.backgroundImage=''}  // 프로필은 <img>로 그려야 저장 때 원본 화질이 유지됨
    var b='';for(var i=0;i<S.seg;i++)b+='<span><i style="width:'+(i<S.cur-1?100:i===S.cur-1?S.pct:0)+'%"></i></span>';
    $('bars').innerHTML=b;
    var f=$('frame'),p=$('photo');
    $('empty').style.display=photo?'none':'';p.style.display=photo?'':'none';
    if(photo){p.src=photo;place()}
    var g=grad||['#8f9a8c','#2d3a2b'];
    f.style.background=photo?'linear-gradient('+g[0]+','+g[1]+')':'';
    if(photo)place()}
  /* html2canvas는 CSS blur를 못 그려서, 흐린 배경을 캔버스로 미리 만들어 둠 */
  var bkey='';
  function blurBg(){var im=$('vPbg'),f=$('frame');
    if(!S.post||S.mus||!photo){im.removeAttribute('src');bkey='';return}
    var w=f.clientWidth,h=f.clientHeight,key=photo.length+':'+photo.slice(-40)+':'+w+'x'+h;if(key===bkey)return;bkey=key;
    var src=new Image();src.onload=function(){
      var k=Math.max(w/src.width,h/src.height),sw=w/k,sh=h/k,sx=(src.width-sw)/2,sy=(src.height-sh)/2;
      var cw=Math.max(8,Math.round(w/14)),ch=Math.max(8,Math.round(cw*h/w)),c=document.createElement('canvas');c.width=cw;c.height=ch;
      var x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(src,sx,sy,sw,sh,0,0,cw,ch);
      var cur=c;for(var s=2;cur.width*2<=w*2;s*=2){var n=document.createElement('canvas');n.width=Math.min(cur.width*2,w*2);n.height=Math.round(n.width*h/w);var nx=n.getContext('2d');nx.imageSmoothingQuality='high';nx.drawImage(cur,0,0,n.width,n.height);cur=n;if(n.width>=w*2)break}
      im.src=cur.toDataURL('image/png')};src.src=photo}
  function snapRot(a){var n=Math.round(a/90)*90,d=a-n,ad=Math.abs(d),Z=10,H=3;if(ad>=Z)return a;if(ad<=H)return n;var t=(ad-H)/(Z-H);return n+d*t*t*(3-2*t)}
  var bd=document.createElement('div'),bt;bd.style.cssText='position:fixed;left:50%;top:18px;transform:translateX(-50%);background:rgba(0,0,0,.75);color:#fff;font:600 15px Pretendard,sans-serif;padding:7px 14px;border-radius:16px;z-index:99;display:none;pointer-events:none';document.body.appendChild(bd);
  function rotSet(a,show){raw=a;rot=snapRot(a);var d=rot%360;if(d<0)d+=360;if(!d&&raw>0)d=360;d=Math.round(d*10)/10;
    $('iRot').value=d;$('rotVal').textContent=d+'°';
    if(show){bd.textContent=d+'°';bd.style.display='';clearTimeout(bt);bt=setTimeout(function(){bd.style.display='none'},900)}place()}
  function place(){var f=$('frame'),w=f.clientWidth,h=f.clientHeight,p=$('photo');if(!photo||!w)return;
    var a=rot*Math.PI/180,c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a)),bh=Math.max((w*c+h*s)/ratio,w*s+h*c),bw=bh*ratio;p.style.width=bw+'px';p.style.height=bh+'px';
    p.style.transform='translate(-50%,-50%) translate('+T.x*w+'px,'+T.y*w+'px) rotate('+rot+'deg) scale('+T.s+')'}
  function colors(src){var im=new Image();im.onload=function(){
    var w=24,h=Math.max(2,Math.round(w*im.height/im.width)),c=document.createElement('canvas');c.width=w;c.height=h;
    var x=c.getContext('2d');x.drawImage(im,0,0,w,h);var n=Math.max(1,Math.round(h*.15));
    function avg(y){var d=x.getImageData(0,y,w,n).data,r=0,g=0,b=0,k=d.length/4;
      for(var i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2]}return'rgb('+Math.round(r/k)+','+Math.round(g/k)+','+Math.round(b/k)+')'}
    grad=[avg(0),avg(h-n)];render()};im.src=src}
  function rd(f,cb){var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsDataURL(f)}
  /* 16:9 저장(html2canvas)은 object-fit 을 몰라 사진이 늘어남 → 넣을 때 가운데 정사각형으로 자름 */
  function square(src,cb){var im=new Image();im.onload=function(){var w=im.naturalWidth,h=im.naturalHeight,n=Math.min(w,h);if(w===h)return cb(src);
    var c=document.createElement('canvas');c.width=c.height=n;c.getContext('2d').drawImage(im,(w-n)/2,(h-n)/2,n,n,0,0,n,n);cb(c.toDataURL('image/png'))};im.onerror=function(){cb(src)};im.src=src}
  $('iAv').onchange=function(){if(this.files[0])IGImg.read(this.files[0],function(d){square(d,function(s){av=s;render()})})};
  $('iCav').onchange=function(){if(this.files[0])IGImg.read(this.files[0],function(d){square(d,function(s){cav=s;render()})})};
  $('iPimg').onchange=function(){if(this.files[0])IGImg.read(this.files[0],function(d){pimg=d;render()})};
  $('iMimg').onchange=function(){if(this.files[0])IGImg.read(this.files[0],function(d){mimg=d;render()})};
  $('iPhoto').onchange=function(){if(this.files[0])rd(this.files[0],function(d){var im=new Image();im.onload=function(){ratio=im.width/im.height;photo=d;T={x:0,y:0,s:1};$('iZoom').value=100;colors(d);render()};im.src=d})};
  function setS(s){T.s=Math.max(.2,Math.min(5,s));$('iZoom').value=Math.round(T.s*100);place()}
  $('iZoom').oninput=function(){T.s=this.value/100;place()};
  $('posReset').onclick=function(){T={x:0,y:0,s:1};$('iZoom').value=100;rotSet(0,false)};
  $('iRot').oninput=function(){rotSet(+this.value,true)};
  var P={},fr=$('frame'),last=null;
  function dist(){var a=Object.values(P);return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}
  function angle(){var a=Object.values(P);return Math.atan2(a[1].y-a[0].y,a[1].x-a[0].x)*180/Math.PI}
  function mid(){var a=Object.values(P);return{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}}
  fr.addEventListener('pointerdown',function(e){fr.setPointerCapture(e.pointerId);P[e.pointerId]={x:e.clientX,y:e.clientY};
    last=Object.keys(P).length===2?{d:dist(),m:mid(),a:angle()}:null});
  fr.addEventListener('pointermove',function(e){if(!P[e.pointerId]||!photo)return;var w=fr.clientWidth,n=Object.keys(P).length;
    if(n===1){T.x+=(e.clientX-P[e.pointerId].x)/w;T.y+=(e.clientY-P[e.pointerId].y)/w;P[e.pointerId]={x:e.clientX,y:e.clientY}}
    else if(n===2){P[e.pointerId]={x:e.clientX,y:e.clientY};var d=dist(),m=mid();
      if(last){T.x+=(m.x-last.m.x)/w;T.y+=(m.y-last.m.y)/w;setS(T.s*d/last.d);var da=angle()-last.a;rotSet(raw+((da+540)%360)-180,true)}last={d:d,m:m,a:angle()}}
    place()});
  function up(e){delete P[e.pointerId];last=null}
  fr.addEventListener('pointerup',up);fr.addEventListener('pointercancel',up);
  fr.addEventListener('wheel',function(e){e.preventDefault();setS(T.s*Math.exp(-e.deltaY*.0015))},{passive:false});
  window.addEventListener('resize',place);
  document.querySelectorAll('.editor input:not([type=file]):not([type=range]),#iRatio').forEach(function(e){
    e.addEventListener('input',function(){read();render()});e.addEventListener('change',function(){read();render()})});

  $('iCmtIn').addEventListener('change',function(){$('cmtFilm').hidden=this.value!=='type'});
  $('cmtFilm').addEventListener('click',function(){if(S.ratio==='16:9')alert('9:16에서만 돼요.')});
  $('reset').onclick=load;
  // 프로필·아이디는 두고 사진만 비움(스토리 목록의 "새 스토리")
  window.storyNew=function(){photo=grad=null;T={x:0,y:0,s:1};$('iZoom').value=100;$('iPhoto').value='';rotSet(0,false);render()};
  $('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
    (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){
      return IGImg.capture($('story'),{scale:S.ratio==='16:9'?3440/$('story').offsetWidth:8,backgroundColor:null,logging:false})}).then(function(c){
      c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='instagram-story.png';
        document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t},'image/png')
    }).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장에 실패했습니다.')})};
  document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
  load();
})();
