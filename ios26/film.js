/* 여러 화면 페이지 공용 '영상' 탭(사용자 요청): 화면을 담아 순서대로 이어붙여 저장. shell.js 바로 앞에 불러온다.
   화면마다 저장해 둔 설정 그대로 따로 그린 뒤 한 캔버스에 잇는다. 마우스가 있는 화면은 다음 화면으로 가는 곳을 눌러 넘어가고, 폰 화면은 부드럽게 바뀐다.
   값은 S.fm. 그림은 shell.js 의 draw 가 s.film 을 부름. */
(function(){
var A=window.SCR,S={fm:{}},el=function(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
/* ── 다음 화면으로 가려고 누를 자리(화면 가로·세로 비율). go(다음) 이 없으면 rest ── */
var TOUCH={chollian:1,blind:1,calendar:1,map:1,facetime:1};/* 마우스 없는 화면(천리안은 키보드) */
var GO={
  yahoo:function(a,b){if(/^yh-(kids|tale)$/.test(a)){if(b==='yh-tale')return[.54,.19];if(b==='yh-kids')return[.19,.19];return[.19,.04]}
    var nav={'yh-news':.025,'yh-shop':.18,'yh-auction':.215,'yh-game':.55,'yh-kids':.76};
    if(b==='yh-home')return[.06,.09];if(b==='yh-mail')return[.855,.015];if(b==='yh-my')return[.925,.015];if(b==='yh-search')return[.6,.11];if(b==='yh-chat')return[.585,.185];if(b==='yh-tale')return[.76,.185];return[nav[b]||.06,.185]},
  pc2004:function(a,b){var icon={'mr-open':[.045,.63],'mr-login':[.125,.05],'mr-chat':[.125,.05],'mr-memo':[.125,.17],'mr-web':[.045,.39],'mr-music':[.125,.39],'mr-paint':[.125,.51]};
    if(a==='mr-login'&&b==='mr-chat')return[.82,.33];if(b==='mr-start')return[.035,.975];if(b==='mr-boot')return[.035,.975];return icon[b]||[.035,.975]},
  buddy:function(a,b){if(a==='bd-main-open')return b==='bd-note-in'?[.14,.975]:b==='bd-chat-room'?[.62,.22]:b==='bd-hompy-open'?[.8,.4]:b==='bd-login-open'?[.95,.025]:[.3,.45];
    if(a==='bd-login-open')return[.82,.76];return[.96,.035]},
  'blind-pc':function(a,b){return b==='bl-pc-post'?[.4,.4]:[.1,.07]}};
var MOVE=1.15,FADE=.4,OPEN=.55;
function screens(){return IOS26.ALL}
function byKey(k){return screens().filter(function(s){return s.k===k})[0]}
function list(){var L=(S.fm.film||screens().slice(0,3).map(function(s){return s.k})).filter(byKey);return L}
function mouseOn(){return !TOUCH[A.key]&&S.fm.mouse!=='n'}
function size(c){var b=typeof c.box==='function'?c.box():c.box;return b.map(function(v){return typeof v==='function'?v():v})}
/* 화면 하나를 영상 모드로 그릴 때의 길이 */
var probe=document.createElement('canvas'),off=document.createElement('canvas');
function info(s){var c=s.c,keep=c.dur,d,b;s.vid=1;try{IOS26.draw(probe,s,0,.2);d=c.plan?c.plan():c.dur;b=size(c)}finally{s.vid=0;c.dur=keep}return{d:d,w:b[0],h:b[1]}}
/* 마우스: 끝 자리를 기억하고, 다음 화면은 누른 자리에서 시작 */
var FROM=null,CAP=null,HIT=false,CUR=null,ON=false;
/* 버디버디: 창마다 크기가 달라서 마우스는 창 안이 아니라 영상 위에 그림(잘리거나 튀지 않게) */
window.FILMCUR=function(x,y,k,c){if(!ON||!c.getTransform)return false;var r=c.getTransform().transformPoint(new DOMPoint(x,y));HIT=true;CUR={x:r.x,y:r.y,k:k,cw:c.canvas.width,ch:c.canvas.height};return true};
/* 화면이 마우스를 그리기 직전에 거침: 시작 자리를 앞 화면에서 멈춘 자리로 바꾸고, 멈춘 자리를 기억 */
window.FILMHOOK=function(p){if((FROM||CAP)&&p&&p.length){var x=K.c(),M=x.getTransform?x.getTransform():null;if(M){var cw=x.canvas.width,ch=x.canvas.height;HIT=true;
    if(FROM){var q=M.inverse().transformPoint(new DOMPoint(FROM.fx*FROM.W+(cw-FROM.W)/2,FROM.fy*FROM.H+(ch-FROM.H)/2)),o0=p[0],s=o0[0];
      /* 처음 자리에서 기다리던 점은 빼야 마우스가 그리로 되돌아가지 않음 */
      p=[[s,q.x,q.y]].concat(p.filter(function(k){return k[0]>s&&!(!k[3]&&k[1]===o0[1]&&k[2]===o0[2])}))}
    if(CAP){var z=p[p.length-1],r=M.transformPoint(new DOMPoint(z[1],z[2]));CAP.p={x:r.x,y:r.y,cw:cw,ch:ch}}}}
  return p};
if(window.K&&K.mouse){var m0=K.mouse;K.mouse=function(t,p){var a=[t,window.FILMHOOK(p)].concat([].slice.call(arguments,2));return m0.apply(this,a)}}
/* 화면 s 를 t 초 모습으로 off 에 그림. px = 가로 1pt 픽셀 */
function paint(T,t,px,bg,from,hide,cap){var s=T.s,c=s.c,keep=c.dur,o=S.all.opt[s.k],had=o&&'mc'in o,old=had&&o.mc;
  if(hide){o=S.all.opt[s.k]=o||{};o.mc='n'}s.vid=1;c.dur=T.d;
  var nw=T.chain||T.isBack;if(nw){o=S.all.opt[s.k]=o||{};o.nowin=true}window.FILMWHO=T.who||null;
  /* 창 화면은 뜨기 전 빈 곳에 바탕색이 보이게 */if(A.key==='buddy')bg=undefined;
  FROM=from?{fx:from[0],fy:from[1],W:Math.round(T.w*px),H:Math.round(T.h*px)}:null;CAP=cap||null;
  CUR=null;ON=true;
  try{IOS26.draw(off,s,Math.min(t,T.d),px,bg)}finally{if(nw)delete o.nowin;window.FILMWHO=null;ON=false;/* 닫히는 창을 그리면 off 크기가 바뀌므로 이때의 크기를 남김 */if(CUR){CUR.ow=off.width;CUR.oh=off.height}FROM=CAP=null;s.vid=0;c.dur=keep;if(hide){if(had)o.mc=old;else delete o.mc}}}
function plan(){var L=list().map(byKey),T=[],at=0;L.forEach(function(s,i){var chain=chained(s,L[i+1]),n=info(s,chain),move=i<L.length-1?(chain?0:s.c.id==='bd-login-open'?OPEN:mouseOn()&&GO[A.key]?MOVE:FADE):0;var w=(+(S.fm.hold||[])[i]||0)*rate();T.push({s:s,at:at,d:n.d,wait:w,w:n.w,h:n.h,move:move,chain:chain});at+=n.d+w+move});
  if(A.key==='buddy')stack(T);
  var W=Math.max.apply(null,T.map(function(q){return q.w}).concat(1)),H=Math.max.apply(null,T.map(function(q){return q.h}).concat(1));return{T:T,total:at,W:W,H:H}}
var P=null;
/* ── 버디버디(사용자 요청): 친구 목록은 뒤에 그대로 두고, 그 뒤 화면은 목록 위에 창으로 열리고 닫힘 ── */
var WIN={'bd-talk-chat':1,'bd-note-in':1,'bd-chat-room':1,'bd-friend-info':1,'bd-hompy-open':1,'bd-toast':1,'bd-friend-ask':1},POPIN=.2,CLOSE=.16;
function optOf(s){return S.all.opt[s.k]||{}}
/* 친구 목록의 '오른쪽 클릭'으로 여는 창이 바로 다음 화면이면 두 번 띄우지 않고 그 창으로 이어짐 */
function chained(s,n){if(A.key!=='buddy'||!n||s.c.id!=='bd-main-open')return false;var o=optOf(s);return!!o.cx&&{talk:'bd-talk-chat',note:'bd-note-in',info:'bd-friend-info'}[o.ca||'talk']===n.c.id}
function stack(T){var base=null;T.forEach(function(q,i){var id=q.s.c.id;if(id==='bd-main-open'){base=i;return}if(id==='bd-login-open'){base=null;return}if(base===null||!WIN[id])return;
  var b=T[base],name={'bd-talk-chat':'talk','bd-note-in':'note'}[id];q.base=base;q.k=1;/* 대화창은 제 크기 그대로(영상 폭이 넉넉함) */
  if(name){var F=((S.all.buddy||{}).friends||BD.defaults().friends).map(function(f){return f.n}),d=S.all[name]||{},at=F.indexOf(d.name);
    if(at<0)at=Math.max(0,Math.min(F.length-1,+(optOf(b.s).cf||0)));if(!d.name||d.name===BD[name+'Def']().name)q.who=F[at];if(i===base+1)b.friend=at}})}
/* 화면 i 에서 다음으로 갈 때 누를 자리 */
function goTo(i){var q=P.T[i],n=P.T[i+1];return q.friend!=null&&BD.friendPoint(q.friend)||GO[A.key](q.s.c.id,n.s.c.id)}
/* 뒤에 남는 친구 목록(마우스 없는 마지막 모습)을 그림 */
function back(x,cv,q,px){if(q.base==null)return;var b=P.T[q.base];
  if(b.px!==px){var ch=b.chain;b.isBack=true;b.chain=false;paint(b,b.d,px,undefined,null,true);b.isBack=false;b.chain=ch;
    var c=b.img=b.img||document.createElement('canvas');c.width=off.width;c.height=off.height;c.getContext('2d').drawImage(off,0,0);b.px=px}
  x.drawImage(b.img,(cv.width-b.img.width)/2,(cv.height-b.img.height)/2)}
/* 방금 그린 창(off)을 z 배·투명도 a 로 */
function put(x,cv,q,px,z,a){var r=rect(q),cx=(r.x+r.w/2)*px,cy=(r.y+r.h/2)*px;x.save();x.globalAlpha=a;x.translate(cx,cy);x.scale(z,z);x.translate(-cx,-cy);var o=place(x,cv,q,px);x.restore();return o}
/* 마우스 자리는 영상 전체 좌표(pt)로 이어 감 */
function rect(q){var g=geo();if(q.base!=null){var b=rect(P.T[q.base]),w=q.w*q.k,h=q.h*q.k;return{x:b.x+(b.w-w)/2,y:b.y+(b.h-h)/2,w:w,h:h}}return{x:(g[0]-q.w)/2,y:(g[1]-q.h)/2,w:q.w,h:q.h}}
function clicky(){return mouseOn()&&GO[A.key]}
function fromOf(i){if(!i||!clicky())return null;var e=endOf(i-1),r=rect(P.T[i]),c=function(v){return A.key==='buddy'?v:Math.max(0,Math.min(.97,v))};return[c((e[0]-r.x)/r.w),c((e[1]-r.y)/r.h)]}
/* i 번째 화면에서 다음으로 넘어갈 때 마우스가 있는 자리 */
function endOf(i){var q=P.T[i];if(q.end)return q.end;var r=rect(q),n=P.T[i+1],f=fromOf(i);
  if(q.s.c.id==='bd-login-open'||q.chain){var cap={};paint(q,q.d,1,undefined,f,false,cap);
    if(cap.p)return q.end=[r.x+r.w*(cap.p.x-(cap.p.cw-off.width)/2)/off.width,r.y+r.h*(cap.p.y-(cap.p.ch-off.height)/2)/off.height]}
  var to=n?goTo(i):[.55,.7];return q.end=[r.x+r.w*to[0],r.y+r.h*to[1]]}
function rate(){return({slow:.75,mid:1,fast:1.35})[(S.all.opt[FILM.k]||{}).spd]||1}
/* 크기가 다른 화면은 가운데에. 창 화면(버디버디)은 바탕색 둘레를 둠 */
function geo(){var m=A.key==='buddy'?1.25:1;return[Math.round(P.W*m),Math.round(P.H*m)]}
function place(x,cv,T,px){if(T.base!=null){var r=rect(T),pw=off.width*T.k,ph=off.height*T.k,px0=(r.x+r.w/2)*px-pw/2,py0=(r.y+r.h/2)*px-ph/2;x.drawImage(off,px0,py0,pw,ph);return{x:px0,y:py0,w:pw,h:ph}}var k=Math.min(1,cv.width/(T.w*px),cv.height/(T.h*px)),w=off.width*k,h=off.height*k;x.drawImage(off,(cv.width-w)/2,(cv.height-h)/2,w,h);return{x:(cv.width-w)/2,y:(cv.height-h)/2,w:w,h:h}}
function arrow(x,px,py,k,z){x.save();x.translate(px,py);z*=(window.CURSOR_K?CURSOR_K():1)*(1-.3*Math.max(0,Math.min(1,k||0)));if(k>0&&k<1&&A.key!=='buddy'){x.strokeStyle='rgba(0,0,0,'+(1-k)+')';x.lineWidth=1.4*z;x.beginPath();x.arc(0,0,4*z+14*z*k,0,7);x.stroke()}x.scale(z,z);x.beginPath();(A.key==='buddy'?[[0,0],[0,16.5],[3.8,13],[6.3,19],[9,17.9],[6.5,12],[11.6,12]]:[[0,0],[0,16],[1,16],[4,13],[5,13],[7,18],[9,18],[9,17],[7,12],[11,12],[11,11]]).forEach(function(p,i){i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])});x.closePath();x.fillStyle='#fff';x.fill();x.lineWidth=A.key==='buddy'?1:1.2;x.strokeStyle='#000';x.stroke();x.restore()}
function ease(v){return v<.5?2*v*v:1-Math.pow(-2*v+2,2)/2}
/* 터치 표시(touch.js, 기본 꺼짐): 폰 화면은 다음 화면으로 넘어가기 직전에 누름 */
function tap(a,b){if(A.key==='facetime')return a==='facetime-incoming'?[.8,.87]:[.5,.5];
  if(A.key==='blind'){if(a==='bl-scroll'&&b==='bl-open')return[.45,.45];if(a==='bl-open'&&b==='bl-comment')return[.45,.93]}return[.5,.5]}
function film(cv,t,px,bg){film0(cv,t,px,bg);if(!TOUCH[A.key]||A.key==='chollian'||!window.TOUCH||!window.TOUCH.on())return;
  var x=cv.getContext('2d'),now=Math.min(t*rate(),P.total),g=geo();P.T.forEach(function(q,i){var n=P.T[i+1];if(!n)return;var p=tap(q.s.c.id,n.s.c.id),r=rect(q);window.TOUCH.hit(x,now,q.at+q.d+q.wait-.03,(r.x+r.w*p[0])*px,(r.y+r.h*p[1])*px,px)})}
/* ── 지도(사용자 요청: 실제 앱의 움직임) ── 지도는 뒤에 그대로 있고 아래 판만 내려가거나 올라오고, 판에서 판으로는 높이가 바뀌며 이어짐. 안내 카드는 위에서 내려옴.
   [처음 판 위치, 끝 판 위치, 안내 카드(1 안내 중)]: 0 은 판 없음. 좌표는 lib/maps 의 sheet·eta·guide */
var HO=770,ETA=752,MY={launch:[0,HO],'layer-change':[HO,HO],satellite:[HO,HO],'3d-view':[HO,HO],'overlay-toggle':[HO,HO],'current-location':[HO,HO],'search-open':[HO,58],'search-type':[58,58],'search-result':[0,440],'search-pins':[0,0],'pin-select':[0,0],'place-card-open':[0,560],'place-card-expand':[560,64],'place-share':[560,420],'saved-places':[0,64],'directions-open':[560,402],'directions-input':[402,64],'route-alternatives':[0,0],'route-traffic':[402,402],'stop-add':[402,352],'route-mode':[402,446],'route-options':[402,400],'navigation-drive':[ETA,ETA,1,1],'navigation-turn':[ETA,ETA,1,1],'navigation-overview':[ETA,ETA,1,1],'navigation-recalculate':[ETA,ETA,1,1],'navigation-arrival':[ETA,650,1,1],'walking-navigation':[446,ETA,0,1],'transit-route':[0,446],'transit-steps':[0,330],'transit-board':[0,0]};
function mapGo(x,cv,q,n,u,px,bg){
  var id=function(z){return z.s.c.id.replace('maps-','')},a=MY[id(q)],b=MY[id(n)],W=cv.width,H=cv.height,g=W/393,h=H/g,D=window.K&&K.O&&K.O.dark;u=Math.max(0,Math.min(1,u));
  var cA=mapGo.a=mapGo.a||document.createElement('canvas'),cB=mapGo.b=mapGo.b||document.createElement('canvas');
  [[cA,q,q.d],[cB,n,0]].forEach(function(o){paint(o[1],o[2],px,bg,null,true);o[0].width=W;o[0].height=H;place(o[0].getContext('2d'),o[0],o[1],px)});
  var sm=u*u*(3-2*u),k=u===1?1:1-(1+9*u)*Math.exp(-9*u);
  if(!a||!b||id(n)==='launch'){x.drawImage(cA,0,0);x.globalAlpha=sm;x.drawImage(cB,0,0);x.globalAlpha=1;return}
  var ya=a[1],yb=b[0],na=a[3],nb=b[2],morph=ya&&yb&&!!na===!!nb,mix=function(p,r){return p+(r-p)*k};
  var shape=function(y,nav){var f=nav?0:Math.max(0,Math.min(1,(150-y)/60)),l=nav?9:7-7*f,r=nav?40:42-6*f,bt=nav?845:845+55*f;return[l,y,393-2*l,bt-y,r]};
  var box=function(r){x.roundRect(r[0]*g,r[1]*g,r[2]*g,Math.max(0,r[3]*g),r[4]*g)},part=function(r,f,sh){x.save();if(sh){x.save();x.shadowColor='rgba(0,0,0,.16)';x.shadowBlur=18*g;x.shadowOffsetY=3*g;x.fillStyle=D?'#1f2024':'#f5f5f8';x.beginPath();box(r);x.fill();x.restore()}x.beginPath();box(r);x.clip();f();x.restore()};
  var GD=[9,56,375,104,32];
  /* 바탕: 앞 지도 위에 다음 지도를 겹침. 따로 올라올 판·안내 카드 자리는 빼고 겹침 */
  x.drawImage(cA,0,0);x.save();x.beginPath();x.rect(0,0,W,H);if(yb&&!ya)box(shape(yb,nb));if(nb&&!na)box(GD);x.clip('evenodd');x.globalAlpha=sm;x.drawImage(cB,0,0);x.restore();
  if(morph){if(ya!==yb||na){var y=mix(ya,yb),sp=shape(y,na);part(shape(ya,na),function(){x.drawImage(cB,0,0)});
      part(sp,function(){x.globalAlpha=1-Math.min(1,u*1.8);x.drawImage(cA,0,(y-ya)*g);x.globalAlpha=Math.min(1,Math.max(0,u*1.8-.3));x.drawImage(cB,0,(y-yb)*g);x.globalAlpha=1},1)}}
  else{if(ya){/* 앞 판은 아래로 내려감 */part(shape(ya,na),function(){x.drawImage(cB,0,0)});var dy=(h-ya+20)*k,s0=shape(ya,na);s0[1]+=dy;part(s0,function(){x.drawImage(cA,0,dy*g)})}
    else if(yb){var d1=(h-yb+20)*(1-k),s1=shape(yb,nb);s1[1]+=d1;part(s1,function(){x.drawImage(cB,0,d1*g)})}}
  if(!!na!==!!nb){var gy=-190*(na?k:1-k),gr=[GD[0],GD[1]+gy,GD[2],GD[3],GD[4]],src=na?cA:cB;if(na)part(GD,function(){x.drawImage(cB,0,0)});part(gr,function(){x.drawImage(src,0,gy*g)},1)}}
function film0(cv,t,px,bg){if(!P)P=plan();var g=geo(),W=Math.round(g[0]*px),H=Math.round(g[1]*px);cv.width=W;cv.height=H;var x=cv.getContext('2d');
  if(bg!=='none'){x.fillStyle=A.key==='buddy'?'#3a6ea5':bg||'#000';x.fillRect(0,0,W,H)}var T=P.T;if(!T.length)return;
  var now=Math.min(t*rate(),P.total),i=0;while(i<T.length-1&&now>=T[i].at+T[i].d+T[i].wait+T[i].move)i++;
  var q=T[i],u=now-q.at,go=GO[A.key],click=mouseOn()&&go,hide=!mouseOn()&&!TOUCH[A.key],from=fromOf(i),size=A.key==='buddy'?1:1.25;
  /* 마우스를 그리지 않는 화면에서도 앞에서 온 자리에 남김 */
  back(x,cv,q,px);
  function still(){var was=i&&T[i-1].base!=null&&u<CLOSE?T[i-1]:null;
    function shut(){var v0=Math.max(0,u/CLOSE);paint(was,was.d,px,bg,null,true);put(x,cv,was,px,1-.08*v0,1-v0)}
    /* 앞의 창은 닫히며 사라지고, 새 창은 톡 커지며 열림 */
    if(was&&q.base!=null)shut();
    HIT=false;paint(q,Math.min(u,q.d),px,bg,from,hide);var pop=q.base!=null&&u<POPIN?Math.max(0,u/POPIN):1,r=put(x,cv,q,px,.9+.1*pop,Math.min(1,.2+pop*1.4));
    if(was&&q.base==null){var keep=CUR,hit=HIT;shut();CUR=keep;HIT=hit}
    if(CUR)arrow(x,r.x+(CUR.x-(CUR.cw-CUR.ow)/2)*r.w/CUR.ow,r.y+(CUR.y-(CUR.ch-CUR.oh)/2)*r.h/CUR.oh,0,px*(1-.1*Math.max(0,Math.min(1,CUR.k))));
    else if(from&&!HIT)arrow(x,r.x+r.w*from[0],r.y+r.h*from[1],0,size*px)}
  if(!q.move||u<=q.d+q.wait){still();return}
  var v=u-q.d-q.wait,n=T[i+1];
  /* 버디버디 로그인 다음: 로그인 창이 사라지며 다음 창이 톡 커지며 열림(로그인 단추를 또 누르지 않음) */
  if(q.s.c.id==='bd-login-open'){var m1=Math.min(1,v/OPEN),e=1-Math.pow(1-m1,3),at=click?endOf(i):null;
    paint(q,q.d,px,bg,from,click||hide);x.globalAlpha=Math.max(0,1-m1*2);place(x,cv,q,px);
    paint(n,0,px,bg,null,click||hide);var z=.86+.14*e;x.save();x.globalAlpha=Math.min(1,m1*1.6);x.translate(W/2,H/2);x.scale(z,z);x.translate(-W/2,-H/2);place(x,cv,n,px);x.restore();x.globalAlpha=1;
    if(at)arrow(x,at[0]*px,at[1]*px,0,size*px);return}
  /* 아이폰 앱(블라인드·캘린더): 글은 오른쪽에서 밀려 들어오고 목록으로는 반대로 돌아가며, 아래 탭은 바로 바뀜(사용자 요청: 실제 앱의 움직임) */
  if(!click&&(A.key==='blind'||A.key==='calendar')){var ia=q.s.c.id,ib=n.s.c.id,root=function(k){return/^bl-(scroll|corp|alarm)$/.test(k)},all=screens(),rk=all.indexOf(n.s)<all.indexOf(q.s),bk=A.key==='blind'?root(ib):rk;
    if(!(ia==='bl-open'&&ib==='bl-comment')){if(A.key==='blind'&&root(ib)&&(root(ia)||ia==='bl-write'/* 등록하면 이미 피드로 돌아와 있음 */)){/* 아래 탭: 툭 끊기지 않게 짧게 겹침 */var s0=Math.min(1,v/.24);paint(q,q.d,px,bg,from,hide);place(x,cv,q,px);paint(n,0,px,bg,null,hide);x.globalAlpha=s0*s0*(3-2*s0);place(x,cv,n,px);x.globalAlpha=1;return}
      var g1=Math.min(1,v/q.move),k1=g1===1?1:1-(1+9*g1)*Math.exp(-9*g1),e1=bk?1-k1:k1,lo=bk?n:q,hi=bk?q:n;
      if(hi.s.c.id==='bl-write'){/* 글쓰기는 아래에서 올라오고 아래로 닫힘 */paint(lo,bk?0:lo.d,px,bg,null,hide);place(x,cv,lo,px);x.fillStyle='rgba(0,0,0,'+.35*e1+')';x.fillRect(0,0,W,H);paint(hi,bk?hi.d:0,px,bg,null,hide);x.save();x.translate(0,H*(1-e1));place(x,cv,hi,px);x.restore();return}
      paint(lo,bk?0:lo.d,px,bg,null,hide);x.save();x.translate(-W*.3*e1,0);place(x,cv,lo,px);x.restore();x.fillStyle='rgba(0,0,0,'+.12*e1+')';x.fillRect(0,0,W,H);
      paint(hi,bk?hi.d:0,px,bg,null,hide);x.save();x.translate(W*(1-e1),0);place(x,cv,hi,px);x.restore();return}}
  if(A.key==='map'){mapGo(x,cv,q,n,v/q.move,px,bg);return}
  if(!click){paint(q,q.d,px,bg,from,hide);place(x,cv,q,px);var a=Math.min(1,v/q.move);paint(n,0,px,bg,null,hide);x.globalAlpha=a;place(x,cv,n,px);x.globalAlpha=1;return}
  /* 앞 화면의 마우스가 멈춘 자리를 알아낸 뒤, 마우스 없는 끝 모습 위에서 다음 곳을 누름 */
  var cap={},end=q.d;paint(q,end,px,bg,from,false,cap);var ow=off.width,oh=off.height,st=cap.p?[(cap.p.x-(cap.p.cw-ow)/2)/ow,(cap.p.y-(cap.p.ch-oh)/2)/oh]:from||[.55,.7];
  paint(q,end,px,bg,from,true);var r=place(x,cv,q,px),to=goTo(i),m=ease(Math.min(1,v/.75));
  if(A.key!=='buddy')st=[Math.max(0,Math.min(1,st[0])),Math.max(0,Math.min(1,st[1]))];
  arrow(x,r.x+r.w*(st[0]+(to[0]-st[0])*m),r.y+r.h*(st[1]+(to[1]-st[1])*m),(v-.8)/.35,size*r.w/q.w)}
var FILM={k:'film@film',o:{video:1,fps:30},t:0,n:'이어붙인 영상',film:film,c:{id:'film',dur:8,plan:function(){P=plan();return Math.max(1,P.total/rate())},box:function(){if(!P)P=plan();return geo()}}};
/* ── 편집칸 ── */
var acts=document.querySelector('.ps-acts'),btn=document.getElementById('saveMp4'),made=!btn;
if(made){btn=el('button','', '영상 저장');btn.id='saveMp4';btn.type='button';btn.hidden=true;var r=document.getElementById('reset');acts.insertBefore(btn,r)}
var pane=el('div','ps-pn');pane.setAttribute('data-t','영상');var box=el('div');box.id='fmVid';pane.append(box);
var set=document.querySelector('.ps-side .ps-pn[data-t="설정"]');if(set)set.before(pane);else document.querySelector('.ps-side .ps-pn').parentNode.append(pane);
var css=el('style');css.textContent='#fmVid .sc-grid button canvas{width:100%;height:auto;aspect-ratio:4/3;object-fit:contain}.bd-pv{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.75)}.bd-pv-card{width:min(420px,100%);max-height:100%;overflow:auto;padding:14px;border-radius:18px;background:#fff}.bd-pv canvas{display:block;margin:0 auto;max-width:100%;max-height:56vh;width:auto!important;height:auto!important}.bd-pv-info{margin:8px 0;text-align:center;font-size:13px;color:#6f6f76}.bd-pv-t{display:block;font-size:13px;font-weight:700;color:#6f6f76;margin-bottom:6px}.bd-pv .sc-seg{display:flex}.bd-pv .sc-seg button{flex:1}.bd-pv-bar{display:flex;gap:8px;margin-top:12px}.bd-pv-bar button{flex:1;height:48px;border:0;border-radius:14px;font:inherit;font-size:15px;font-weight:700;background:#f2f3f5;color:#222;cursor:pointer}.bd-pv-bar button.on{background:#e8457a;color:#fff}';document.head.append(css);
function onTab(){var b=document.querySelector('.ps-side .ps-seg button.on');return!!b&&b.textContent==='영상'}
var shownWas=null;
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.ps-side .ps-seg button');if(!b)return;setTimeout(function(){
  if(onTab()){if(shownWas===null)shownWas=btn.hidden;btn.hidden=false;render()}else if(shownWas!==null){btn.hidden=shownWas;shownWas=null}},0)},true);
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#saveMp4');if(!b||!onTab()||!list().length)return;e.stopImmediatePropagation();e.preventDefault();P=null;IOS26.clip(FILM)},true);
var API=null;
function render(){if(!API||!window.IOS26)return;var H=S.fm,keep=function(){API.keep()},again=function(){API.keep();P=null;render()};
  if(onTab())btn.hidden=false;
  box.innerHTML='';
  if(!TOUCH[A.key]){var l=el('label','','마우스 화살표'),se=el('select');se.setAttribute('data-nokeep','');[['','보이기'],['n','숨기기']].forEach(function(p){var o=el('option','',p[1]);o.value=p[0];se.append(o)});se.value=H.mouse||'';se.onchange=function(){H.mouse=se.value;keep();P=null};l.append(se);var card=el('div','xc');card.append(l);box.append(el('h4','','영상 설정'),card)}
  box.append(el('h4','','화면 담기'));var grid=el('div','sc-grid');box.append(grid);
  screens().forEach(function(s){var b=el('button'),cv=el('canvas');b.type='button';cv.width=cv.height=2;b.append(cv,'+ '+s.n);b.onclick=function(){var a=(H.hold||[]).slice(0,list().length);a[list().length]=0;H.hold=a;H.film=list().concat(s.k);again()};grid.append(b);thumb(cv,s)});
  var L=list(),T=[];/* 화면마다 원래 몇 초인지(사용자 요청) */try{T=plan().T}catch(e){console.error(e)}P=null;box.append(el('h4','','영상 순서 ('+L.length+')'));
  L.forEach(function(k,i){var d=el('div','xc'),ops=el('div','ops');[['u','↑'],['d','↓'],['x','✕ 삭제']].forEach(function(a){var x=el('button','xb',a[1]);x.type='button';x.setAttribute('data-a',a[0]);
      x.onclick=function(){var n=list();var h=list().map(function(_,q){return +(H.hold||[])[q]||0});if(a[0]==='x'){n.splice(i,1);h.splice(i,1)}else{var j=a[0]==='u'?i-1:i+1;if(j<0||j>=n.length)return;n[i]=n[j];n[j]=k;var t=h[i];h[i]=h[j];h[j]=t}H.film=n;H.hold=h;again()};ops.append(x)});d.append(el('b','',(i+1)+'. '+byKey(k).n+(T[i]?' · 기본 '+Math.round(T[i].d/rate()*10)/10+'초':'')),ops);{const hl=el('label','','머무는 시간(초)'),hs=el('input');hs.type='text';hs.inputMode='decimal';hs.autocomplete='off';hs.placeholder='0';hs.setAttribute('data-nokeep','');hs.value=(H.hold||[])[i]||'';hs.oninput=function(){const t=hs.value.replace(/[^\d.]/g,'');if(t!==hs.value)hs.value=t;const a=(H.hold||[]).slice();a[i]=Math.min(600,parseFloat(t)||0);H.hold=a;keep();P=null};hl.append(hs);d.append(hl)}box.append(d)});
  box.append(el('p','sc-hint',L.length?"이 탭에서 아래 '영상 저장'을 누르면 위 순서대로 이어서 저장돼요.":'화면을 눌러 담아 주세요.'))}
/* 작은 그림은 영상 탭을 볼 때만, 보이는 것부터 */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var s=e.target.s;IOS26.draw(e.target,s,s.t<0?-s.t*s.c.dur:s.t,.3)})});
function thumb(cv,s){cv.s=s;io.observe(cv)}
var prev=window.SCRP;
window.SCRP=function(api){API=api;if(prev)prev(api);P=null;if(onTab())render()};
window.SCRP.init=function(all){S.all=all;if(!all.fm)all.fm={};S.fm=all.fm;if(prev&&prev.init)prev.init(all)};
})();
