/* 틴더: Edit_video 틴더의 카드·넘기기·반응 단추·매치·대화방. 위 탭과 '내가 찾는 관계'는 고정, 관계 목표에 맞춰 이모지가 바뀜.
   영상(9:16): 담은 프로필을 머무는 시간만큼 보여 주고 밀거나 단추를 눌러 넘김 → 라이크면 매치 → 새 대화방 */
(function(){var d=VW.d,T=TD,K=d.K,O=K.O,W='#fff',VH=(VW.d.VH||393*16/9),CUT=808-VH; /* 영상은 아래쪽 것들이 CUT 만큼 올라옴 */
var EM={'진지한 연애':'love','장기적인 관계':'long','진지한 관계를 원하지만 가벼운 만남도 괜찮음':'open','가벼운 만남을 원하지만 진지한 관계도 괜찮음':'short','가벼운 만남':'fun','새로운 친구':'friend','아직 잘 모르겠음':'think'};
/* 관계 목표 이모지는 아이폰 이모지 그림(view/img/tinder) */
/* 이모지 뒤 빛 색 */
var GLOW={love:'235,70,190',long:'255,80,130',open:'255,70,70',short:'255,140,40',fun:'150,90,255',friend:'50,160,255',think:'240,200,50'};
function emoji(n){return d.pic(window.VIEW_ROOT+'img/tinder/'+n+'.png')}
Object.keys(EM).forEach(function(k){emoji(EM[k])});
var IDX={like:0,nope:1,super:2},BTN={like:3,nope:1,super:2},DIR={like:[1,0],nope:[-1,0],super:[0,-1]};
/* 단추·아래 메뉴 자리는 실제 틴더 화면을 잰 것 */
var BX=[44.7,120.5,196.3,272.5,348],BR=[24,31.5,23.5,31.5,23.5],BY=712.5,BG='#141111';
function clamp(k){return Math.max(0,Math.min(1,k))}
function out(k){return 1-Math.pow(1-clamp(k),3)}
function line(p,x,y,z,c,w,v){d.path(p,x,y,z,{c:c,w:w,vb:v})}
function glow(x,y,r,c){var g=K.c(),q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+',.8)');q.addColorStop(.45,'rgba('+c+',.45)');q.addColorStop(1,'rgba('+c+',0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
/* 카드 한 장. 화면 높이 H(미리보기 808, 영상 9:16). 아래 모서리만 둥글고, 끌릴 때(all)는 네 모서리 */
function card(p,H,all){
 var off=H-808,B=760+off,im=p.img?d.pic(p.img):null,ph=B-44;
 K.clip(0,all?44:4,393,all?ph:B-4,34,function(){K.rr(0,0,393,B,0,K.grad(0,44,0,B,['#a99e8c','#8d8372']));
  if(im){var z=(p.zoom||100)/100,k=Math.max(393/im.naturalWidth,ph/im.naturalHeight)*z,w=im.naturalWidth*k,h=im.naturalHeight*k;K.c().drawImage(im,(393-w)*p.posX/100,44+(ph-h)*p.pos/100,w,h)}
  K.rr(0,44,393,100,0,K.grad(0,44,0,144,['rgba(0,0,0,.45)','rgba(0,0,0,0)']));
  K.rr(0,B-285,393,285,0,K.grad(0,B-285,0,B,['rgba(18,15,15,0)','rgba(18,15,15,.66)','rgba(18,15,15,.95)','rgba(18,15,15,.97)']))});
 var Y=600+off;
 if(p.badge){var s='내가 받은 LIKE',sw=K.tw(s,13.5,500)+31;K.rr(16,Y-56.5,sw,25,12.5,'#eebd0a');K.txt(s,24,Y-39.3,13.5,500,'#191300');line('M9 5l7 7-7 7',16+sw-12,Y-44,12,'#191300',2.6)}
 var n=d.cut(p.name,270,29,500);K.txt(n,17,Y,29,500,W);K.txt(p.age,17+K.tw(n,29,500)+11,Y,29,400,W);
 K.cir(21,Y+21.5,4.8,null,W,1.9);line('M24.6 25.1l3.4 3.4',24,Y+24,48,W,3.8,48);K.txt('내가 찾는 관계',36,Y+28,15.5,400,W);
 var cy=Y+54,e=emoji(EM[p.goal]||'love');glow(32,cy,27,GLOW[EM[p.goal]||'love']);if(e)K.c().drawImage(e,32-13,cy-13,26,26);
 var gz=Math.min(20,20*322/K.tw(p.goal,20,500));K.txt(p.goal,57,Y+61,gz,500,W); /* 긴 목표는 글자를 줄여 다 보이게 */
 var uy=590+off;K.cir(361.5,uy,16,'rgba(16,13,13,.82)','rgba(255,255,255,.08)',1);line('M12 20V5M5.5 11.5 12 5l6.5 6.5',361.5,uy,21,W,3.6)}
/* 더 볼 카드가 없을 때 */
function none(){K.rr(0,44,393,808,0,BG);var y=44+VH*.46;K.cir(196.5,y,96,'rgba(255,60,90,.14)');K.cir(196.5,y,58,'rgba(255,60,90,.24)');K.cir(196.5,y,36,W);T.flame(196.5,y,44);d.mid('근처에 있는 사람을 찾는 중...',196.5,y+140,16,600,'rgba(255,255,255,.7)')}
/* 위 탭(고정) */
function tabs(){
 line('M11 6h10M3 18h10',28,83.5,27,W,2.2);K.cir(21,76.5,4,null,W,2.2);K.cir(35,90.5,4,null,W,2.2);
 K.rr(54,67,91,33.5,16.75,'rgba(16,13,13,.82)');d.mid('FOR YOU',99.5,89,15,500,W);
 d.mid('더블 데이트',198.5,89,15.5,400,W);d.mid('별자리',283.5,89,15.5,400,W);K.clip(330,66,13,36,0,function(){K.txt('두근두근',332,89,15.5,400,'rgba(255,255,255,.4)')});
 d.path('M13.5 2 4.5 13.8h6L9.5 22 19.5 9.8h-6z',361,83.5,25,{f:'#ff9be4',c:'#ff9be4',w:1.2})}
/* 반응 단추. act={p:{번호:눌림},k:{번호:켜짐}} */
function buttons(y,act){act=act||{};var on=['#f5b921','#ff4458','#3f8cff','#ea1a10','#3f8cff'];
 BX.forEach(function(x,i){var p=(act.p||{})[i]||0,k=(act.k||{})[i]||0,r=BR[i],lit=k>.3&&k<.85;
  K.G({s:1-.12*p+.12*Math.sin(Math.PI*clamp(k)),x:x,y:y},function(){K.cir(x,y,r,lit?on[i]:'rgba(20,17,17,.96)','rgba(255,255,255,.09)',1);
   if(i===0)line('M4 4v6h6M5.2 14.5A7.8 7.8 0 1 0 6.8 6.8L4 10',x,y,24,W,3);
   else if(i===1)line('M5.5 5.5l13 13M18.5 5.5l-13 13',x,y,33,W,4.2);
   else if(i===2)d.path('m12 2.5 2.9 6.2 6.6.7-5 4.5 1.5 6.6L12 17.1l-6 3.4 1.5-6.6-5-4.5 6.6-.7z',x,y,28,{f:lit?W:'#9db9ea',c:lit?W:'#9db9ea',w:1.6});
   else if(i===3)d.path('M12 21s-9-5.6-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.4-9 12-9 12z',x,y+1,36,{f:lit?W:'#ea1a10'});
   else d.path('M21 3 3 10.2l7.3 2.7 2.9 7.3z',x,y,27,{f:'#9db9ea',c:'#9db9ea',w:1.6})})})}
/* 아래 메뉴(홈 막대 없음) */
function nav(dy){var x=[62,129,196,264,332],y=793+dy;
 K.rr(22,770+dy,349,60,30,'#171414','rgba(255,255,255,.12)',1);K.rr(25,773+dy,74,54,27,'#343030');
 d.path('M12 2c.6 4.3 6.5 6.4 6.5 12.3a6.5 6.5 0 0 1-13 0c0-2.6 1.3-4.3 2.6-5.6.2 1.700.9 2.800 1.9 3.200C9.400 7.800 10.200 4.300 12 2z',x[0],y,24,{f:W});
 K.cir(x[1],y,9.5,null,W,1.8);d.path('m16 8-2.3 5.700L8 16l2.3-5.700z',x[1],y,21,{f:W});
 line('M12 20s-8.5-5.3-8.5-11.2A4.7 4.7 0 0 1 12 6a4.7 4.7 0 0 1 8.5 2.8C20.5 14.7 12 20 12 20z',x[2],y,24,W,1.9);
 line('M12 3.5c5 0 9 3.400 9 7.800s-4 7.8-9 7.8c-1 0-2-.1-2.9-.4L4 21l1.3-4.2C3.900 15.400 3 13.500 3 11.300 3 6.900 7 3.500 12 3.500z',x[3],y,23,W,1.9);
 K.cir(x[4],y-5,4.3,null,W,1.8);line('M4.5 20.500v-1.200c0-3 3.2-4.800 7.5-4.800s7.500 1.800 7.500 4.800v1.200z',x[4],y+1,23,W,1.8);
 ['스와이프','둘러보기','LIKE','채팅','프로필'].forEach(function(t,i){d.mid(t,x[i],819+dy,10.5,500,W)});
 var bw=K.tw('99+',10.5,500)+11;K.rr(x[2]+4,778+dy,bw,16,8,'#d0140c');d.mid('99+',x[2]+4+bw/2,789.8+dy,10.5,500,W)}
function chrome(H,act){var off=H-808;tabs();buttons(BY+off,act);nav(off)}
/* 매치·대화방의 이름과 사진을 담은 것으로 바꿔 그림 */
function as(p,fn){var E=O.edit,I=O.img,keys=[['지우',p.name],['12월 18일에 매치되었어요','']],old=keys.map(function(k){return E[k[0]]}),o1=I.tdp1,o0=I.tdp0;
 E['지우']=p.name||' ';I.tdp1=p.img?d.pic(p.img):null;I.tdp0=window.TDME?d.pic(window.TDME):null;
 try{fn()}finally{if(old[0]===undefined)delete E['지우'];else E['지우']=old[0];I.tdp1=o1;I.tdp0=o0}}
/* 차례 → 시간표 */
function plan(){var l=TDLIST().length?TDLIST():[TDNOW()],t=0;return{l:l.map(function(p){var hold=Math.max(.5,Math.min(30,+p.hold||3)),o={p:p,a:t,go:t+hold};t=o.go+1.2;
  if(p.match&&p.act!=='nope'){o.m=t;t+=2.8;var msg=(p.chat||[]).filter(function(m){return m.t.trim()});o.c=t;var u=.8;o.msg=msg.map(function(m){var x={me:m.me,t:m.t,ty:m.me?null:u,at:u+(m.me?.3:.9)};u=x.at+.8;return x});t+=u+1}
  o.end=t;return o}),sec:0}}
function video(){var q=plan(),sec=q.l[q.l.length-1].end+(q.l[q.l.length-1].m==null?.8:0);return{sec:sec,at:function(u){return{u:u,q:q}}}}
/* 넘기기: 밀기(손가락) 또는 반응 단추 */
function swipe(o,next,t){var p=o.p,a=o.go,v=DIR[p.act]||DIR.like,btn=p.how==='button',h=btn?0:out((t-a)/.55),f=Math.pow(clamp((t-a-(btn?.35:.65))/.45),1.7),
  dx=v[0]*(145*h+560*f),dy=v[1]*(170*h+1000*f)+(v[0]?26*h+60*f:0),k=clamp(Math.hypot(dx,dy)/260),act=null;
 if(t>a-.1){if(btn){act={p:{},k:{}};act.p[BTN[p.act]]=K.press(t,a);act.k[BTN[p.act]]=clamp((t-a)/.6)}else if(t>a+.65){act={k:{}};act.k[BTN[p.act]]=clamp((t-a-.65)/.5)}}
 if(k>.003){if(next){K.rr(0,44,393,808,0,BG);K.G({s:.92+.08*k,x:196.5,y:44+VH/2},function(){card(next.p,VH)});K.rr(0,44,393,808,0,'rgba(0,0,0,'+(.45*(1-k))+')')}else none()}
 if(f<1)K.G({dx:dx,dy:dy,r:dx/393*.26,x:196.5,y:800},function(){card(p,VH,k>.003);
  var s=btn?out((t-a-.05)/.3):clamp((Math.hypot(dx,dy)-22)/90);if(s>0)T.stamp(s,IDX[p.act],p.act==='super'?{y:430}:undefined)});
 chrome(VH,act);
 if(btn){var B=BX[BTN[p.act]],fa=K.IO(t,a-.2,a+.25,.1);if(fa>0)K.touch(B,BY-CUT,fa)}
 else{var fb=K.IO(t,a-.12,a+.66,.12);if(fb>0)K.touch(196.5+v[0]*145*h,(v[1]?520:420)+v[1]*170*h,fb)}}
function matchScreen(o,t){var m=o.m,p=o.p;as(p,function(){K.G({a:clamp((t-m)/.25)},function(){K.rr(0,44,393,808,0,T.WN)});
  K.G({dy:-55,s:.87,x:196.5,y:450},function(){T.match({mc:0,b:K.S(t,m,.45,1),a:K.S(t,m+.2,.65,.7),w:K.S(t,m+.6,.5,.6),ap:T.seq(t,m+1,.09),u:t})});
  K.G({dy:-55},function(){T.spark(t-m-.65)})});
 var f=K.IO(t,m+2.35,m+2.75,.1);if(f>0&&o.msg.length)K.touch(160,450+(708-450)*.87-55,f)}
function roomScreen(o,t){var u=t-o.c,M=[],ty=0;o.msg.forEach(function(x){if(x.ty!=null&&u>=x.ty&&u<x.at)ty=Math.min(1,(u-x.ty)/.15);if(u>=x.at)M.push([x.me?1:0,x.t,out((u-x.at)/.3)])});
 as(o.p,function(){T.room({u:1,m:M,b:44+VH-66,intro:0,ty:ty,t:t});var day=new Date();if(M.length<5)d.mid((day.getMonth()+1)+'월 '+day.getDate()+'일에 매치되었어요',196.5,176,14,500,T.sb())})}
function film(an){var t=an.u,l=an.q.l,i=0;while(i<l.length-1&&t>=l[i].end)i++;var o=l[i],next=l[i+1];
 if(o.m!=null&&t>=o.m){/* 까맣게 끊기지 않게 넘기던 화면 위로 매치가 떠오름 */if(t<o.m+.26){K.rr(0,44,393,808,0,BG);swipe(o,next,t)}if(o.msg.length&&t>=o.c){var k=out((t-o.c)/.35);if(k<1)matchScreen(o,o.c);K.G({dx:393*(1-k)},function(){K.rr(0,44,393,808,0,T.bgc());roomScreen(o,t)})}else matchScreen(o,t);return}
 K.rr(0,44,393,808,0,BG);if(t<o.go-.1){card(o.p,VH);chrome(VH)}else swipe(o,next,t);
 /* 매치·대화방에서 다음 사람으로: 대화방은 오른쪽으로 닫히고 매치 화면은 사라짐 */
 var b=i&&l[i-1],q=b&&b.m!=null?(t-o.a)/.4:1;if(q<1){if(b.msg.length)K.G({dx:393*out(q)},function(){K.rr(0,44,393,808,0,T.bgc());roomScreen(b,b.end)});else K.G({a:1-clamp(q)},function(){matchScreen(b,b.end)})}}
VW.page({el:'#fit',name:'tinder',vw:1080,vh:VH,bg:'#000',video:video,draw:function(){var an=d.anim;
 if(an&&an.q){film(an);return 852}
 K.rr(0,44,393,808,0,BG);card(TDNOW(),808);chrome(808);return 852}});
/* 사진을 끌어 위치 맞추기 */
var cv=VW.cv,drag=null,$=function(i){return document.getElementById(i)};
cv.addEventListener('pointerdown',function(e){if(!window.TDIMG)return;drag={x:e.clientX,y:e.clientY,px:+$('iPosX').value,py:+$('iPos').value};cv.setPointerCapture(e.pointerId);e.preventDefault()});
cv.addEventListener('pointermove',function(e){if(!drag)return;var r=cv.getBoundingClientRect(),c=function(n){return Math.max(0,Math.min(100,n))};$('iPosX').value=c(drag.px-(e.clientX-drag.x)*100/r.width);$('iPos').value=c(drag.py-(e.clientY-drag.y)*100/r.height);VW.redraw()});
['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){drag=null})});
new MutationObserver(function(){cv.style.touchAction=window.TDIMG?'none':'pan-y'}).observe(cv,{attributes:true,attributeFilter:['width','height']})})();
