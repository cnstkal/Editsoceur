(function(){
  var $=function(i){return document.getElementById(i)},STORE='kakao_friends_v2';
  /* 이름, 상태 메시지, 색, 묶음(f 즐겨찾기, b 생일, a 친구), 업데이트 줄에 보임 */
  var D=[['민지','커피 마시는 중',5,'f',1],['서연','여행 가고 싶다',1,'f',1],['지우','오늘',2,'b',0],['현우','',7,'a',0],['다은','집에 가는 중',8,'a',1],['도윤','시험 기간',9,'a',1],['준호','운동 끝!',2,'a',1],['유나','새해 복 많이 받아',6,'a',1]];
  var DEF={me:'하루',mp:'',cnt:'128',unread:'12',up:true,bd:true,fav:true,r:D.map(function(a){return{n:a[0],m:a[1],c:a[2],g:a[3],up:!!a[4],img:''}})};
  var GR=[['f','즐겨찾는 친구'],['b','생일인 친구'],['a','친구']],S,DN='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8b8f96" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 9 7 7 7-7"/></svg>';
  function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function av(x,s){return '<i class="av c'+x.c+'"'+(x.img?' style="background-image:url('+x.img+')"':'')+'>'+(s||'')+'</i>'}
  function sec(t,n){return '<div class="fs">'+t+'<small>'+esc(n)+'</small>'+DN+'</div>'}
  function av(x,i,y,r){var im=KV.pic(x.img);if(im)K.clip(39-r,y-r,2*r,2*r,r*.8,function(){K.cover(im,39-r,y-r,2*r,2*r)});else K.quiet(function(){KK.av(1+(x.c%9),39,y,r)})}
  function paint(){var A=KK,L=K.L,sb=A.sb(),y=154-offset();A.bg();
    var head=function(t,n){A.sec(t,y+24,{n:K.T(String(n)),f:1});y+=44};
    var u=S.r.filter(function(x){return x.up});
    if(S.up&&u.length){head('업데이트 프로필',u.length);u.slice(0,5).forEach(function(x,i){var X=45+i*74,im=KV.pic(x.img);if(im)K.clip(X-28,y,56,56,22,function(){K.cover(im,X-28,y,56,56)});else K.quiet(function(){KK.av(1+(x.c%9),X,y+28,28)});K.txt(x.n,X,y+74,12.5,400,null,'center')});y+=92}
    GR.forEach(function(g){if((g[0]==='f'&&S.fav===false)||(g[0]==='b'&&S.bd===false))return;var l=S.r.filter(function(x){return x.g===g[0]});if(!l.length)return;
      head(g[1],g[0]==='a'?S.cnt:l.length);l.forEach(function(x,i){if(y<780&&y>60){av(x,i,y+33,24);K.txt(x.n,75,y+(x.m?30:39),16,500);if(x.m)K.txt(x.m,75,y+50,13.5,400,sb);if(g[0]==='b'){K.rr(308,y+18,69,30,15,null,A.LN(),1);K.txt('선물하기',342.5,y+38,12.5,500,null,'center')}}y+=66})});
    K.rr(-2,-2,397,160,0,A.bgc());
    var me=KV.pic(S.mp);A.hd('',{ic:['find','uaddk','gift','set']});
    K.rr(12,62,40,40,0,A.bgc());if(me)K.clip(15,63,34,34,14,function(){K.cover(me,15,63,34,34)});else K.quiet(function(){A.av(0,32,80,17)});
    K.txt(S.me,57,86.5,18.5,700);
    A.chips(110,[['친구'],['소식']],0);var un=String(S.unread==null?'12':S.unread).trim();A.nav(0,{a:1,b:{1:un&&un!=='0'?K.T(un):0}});
    var an=KV.anim;if(an&&window.TOUCH)TOUCH.scroll(K.c(),{u:an.u,a:1,T:moving(far(),an.speed),off:offset()},393,620,154)}
  /* 영상은 스크롤만: 처음 1초 멈춤 → 끝까지 내림 → 1초 멈춤. 빠르기는 미리보기 창에서 고름 */
  var SPEED={slow:110,mid:240,fast:460};
  function far(){var h=0;if(S.up&&S.r.some(function(x){return x.up}))h+=136;GR.forEach(function(g){if((g[0]==='f'&&S.fav===false)||(g[0]==='b'&&S.bd===false))return;var n=S.r.filter(function(x){return x.g===g[0]}).length;if(n)h+=44+66*n});return Math.max(0,154+h-760)}
  function moving(d,sp){return d?Math.max(.8,d/SPEED[sp]):0}
  function offset(){var an=KV.anim;if(!an)return 0;var d=far(),m=moving(d,an.speed);if(!m)return 0;
    var k=Math.min(1,Math.max(0,(an.u-1)/m)),r=.12,v=1/(1-r); /* 처음과 끝만 살짝 천천히, 가운데는 같은 빠르기 */
    return d*(k<r?v*k*k/(2*r):k>1-r?1-v*(1-k)*(1-k)/(2*r):v*(k-r/2))}
  function video(){var d=far(),pics=S.r.map(function(x){return x.img}).concat(S.mp).filter(Boolean);
    return{pick:'mid',picks:[['slow','느리게'],['mid','보통'],['fast','빠르게']],
      make:function(sp){return{sec:Math.round((d?1+moving(d,sp)+1:2)*30)/30,name:'kakao-friends-scroll-'+sp,anim:function(u){return{u:u,speed:sp}}}},
      ready:new Promise(function(ok){var t=Date.now();(function w(){if(pics.every(function(p){return KV.pic(p)})||Date.now()-t>6000)ok();else setTimeout(w,60)})()})}}
  function render(){paint.on?KV.redraw():KV.draw(paint);paint.on=1}
  function list(){
    $('el').innerHTML=S.r.map(function(x,i){
      return '<div class="pe" data-i="'+i+'"><label class="fl"><span>이름</span><input style="flex:1 1 0!important;width:0!important;min-width:0!important" data-f="n" value="'+esc(x.n)+'"></label><label class="fl"><span>상태 메시지</span><input style="flex:1 1 0!important;width:0!important;min-width:0!important" data-f="m" value="'+esc(x.m)+'"></label>'+
      '<label class="fl"><span>분류</span><select style="flex:1 1 0!important;width:0!important;min-width:0!important" data-f="g">'+GR.map(function(g){return '<option value="'+g[0]+'"'+(g[0]===x.g?' selected':'')+'>'+g[1]+'</option>'}).join('')+'</select></label>'+
      '<div class="fl"><span>이미지</span><label class="file">사진<input type="file" accept="image/*" data-f="img"></label></div>'+
      '<label class="tg">업데이트 줄에 보이기<input type="checkbox" data-f="up"'+(x.up?' checked':'')+'></label>'+
      '<div class="row"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>'}).join('')}
  function load(reset){
    if(reset){try{localStorage.removeItem(STORE)}catch(e){}S=null}
    else{try{S=JSON.parse(localStorage.getItem(STORE))}catch(e){S=null}}
    if(!S||!Array.isArray(S.r))S=JSON.parse(JSON.stringify(DEF));
    $('iMe').value=S.me;$('iCnt').value=S.cnt;$('iUnread').value=S.unread==null?'12':S.unread;$('iUp').checked=S.up;$('iBd').checked=S.bd!==false;$('iFav').checked=S.fav!==false;list();render()}
  function rd(f,cb){var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsDataURL(f)}
  [['iMe','me'],['iCnt','cnt'],['iUnread','unread']].forEach(function(a){$(a[0]).addEventListener('input',function(){S[a[1]]=this.value;persist();render()})});
  [['iUp','up'],['iBd','bd'],['iFav','fav']].forEach(function(a){$(a[0]).addEventListener('change',function(){S[a[1]]=this.checked;persist();render()})});
  $('iMeP').addEventListener('change',function(){var f=this.files[0];if(f)rd(f,function(d){S.mp=d;persist();render()});else{S.mp='';persist();render()}});
  var L=$('el'),ix=function(e){return +e.target.closest('.pe').dataset.i};
  L.addEventListener('input',function(e){var t=e.target,f=t.dataset.f;if(!f||t.type==='file'||t.type==='checkbox')return;S.r[ix(e)][f]=t.value;persist();render()});
  L.addEventListener('change',function(e){var t=e.target,f=t.dataset.f;if(!f)return;var o=S.r[ix(e)];
    if(t.type==='checkbox'){o[f]=t.checked;persist();render()}else if(f==='img'){if(t.files[0])rd(t.files[0],function(d){o.img=d;persist();render()});else{o.img='';persist();render()}}});
  L.addEventListener('click',function(e){var a=e.target.dataset.a;if(!a)return;var i=ix(e),m=S.r,j=a==='u'?i-1:i+1;
    if(a==='x')m.splice(i,1);else if(m[j]){var t=m[i];m[i]=m[j];m[j]=t}
    persist();list();render()});
  VIDEO(video);
  $('addR').onclick=function(){S.r.push({n:'이름',m:'',c:0,g:'a',up:false,img:''});persist();list();render()};
  $('reset').onclick=function(){load(true)};
  $('savePng').onclick=function(){KV.png('kakao-friends',this)};
  document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
  load(false);
})();
