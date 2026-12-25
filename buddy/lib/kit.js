/* 모션을 그리는 공통 도구. 좌표 단위는 아이폰 pt, 시간 단위는 초. 모든 그림은 시간 t만으로 정해져서 언제 그려도 같은 장면이 나온다 */
(function(){
var O={lang:'ko',dark:false,touch:false,tbGray:true,edit:{},img:{}},used=null,box0=null,val={};
/* 내·상대 말풍선 기본 문구도 다른 문구처럼 바꿀 수 있다 */
[['me','오늘 저녁에 볼래?','Dinner tonight?'],['you','좋아! 7시 어때?','Sure! How about 7?']].forEach(function(q){Object.defineProperty(O,q[0],{enumerable:true,get:function(){return L(q[1],q[2])},set:function(v){O.edit[q[1]]=v}})});
var clips=[],x=document.createElement('canvas').getContext('2d'),pool=[],dep=0;
/* 이모지는 늘 아이폰 기본 모양: 애플 기기는 기기 글꼴, 나머지는 emoji/ 폴더의 글꼴 */
var APPLE=/Mac|iPhone|iPad|iPod/.test(navigator.userAgent),EMF=(APPLE?'"Apple Color Emoji"':'Emj,"Apple Color Emoji"'),FONT='Pretendard,"Apple SD Gothic Neo",'+EMF+',sans-serif,"Noto Color Emoji"';
/* ── 시간 ── */
function clamp(v,a,b){return v<a?a:v>b?b:v}
function lerp(a,b,k){return a+(b-a)*k}
/* 영상 길이 늘리기. X 늘어난 초, H 그 동안 머무는 자리(null이면 끝에서 이어짐) */
var X=0,H=null,cur=null,LEN=0;   // LEN 정한 영상 길이(free 모션은 이 길이를 보고 스스로 맞춤)
function mt(t){return H!=null&&t>H?(t<H+X?H:t-X):t}
function E(t,a,d){t=mt(t);var k=clamp((t-a)/d,0,1);return k*k*(3-2*k)}            // 부드러운 가감속
function Lin(t,a,d){return clamp((t-a)/d,0,1)}
function S(t,a,resp,damp){                                               // iOS 방식 스프링(response, dampingFraction)
  var u=mt(t)-a;if(u<=0)return 0;var w=2*Math.PI/(resp||.45),z=damp||.82;
  if(z>=1)return 1-Math.exp(-w*u)*(1+w*u);
  var wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*u)*(Math.cos(wd*u)+z*w/wd*Math.sin(wd*u));
}
function IO(t,a,b,r,d){return S(t,a,r,d)-S(t,b,r||.35,1)}                // 열렸다 닫힘
function rnd(s){var v=Math.sin(s*127.1+311.7)*43758.5453;return v-Math.floor(v)}
/* ── 색 ── */
function P(){return O.dark?{gray:'#262629',ink:'#fff',sub:'#98989f',glass:'rgba(46,46,50,.94)',line:'rgba(255,255,255,.12)',edge:'rgba(255,255,255,.22)',fill:'rgba(120,120,128,.32)',blue:'#0a84ff',card:'#1c1c1e'}
  :{gray:'#e9e9eb',ink:'#000',sub:'#8a8a8e',glass:'rgba(249,249,251,.94)',line:'rgba(60,60,67,.13)',edge:'rgba(255,255,255,.95)',fill:'rgba(120,120,128,.14)',blue:'#007aff',card:'#fff'}}
/* 영상에 나오는 모든 문구는 L을 거친다: 쓰인 문구를 기록하고, 사용자가 바꾼 값(O.edit)이 있으면 그것을 쓴다 */
function L(ko,en){if(Array.isArray(ko))return ko.map(function(v,i){return L(v,en[i])});var d=O.lang==='en'?en:ko;if(typeof ko!=='string')return d;
  if(used&&d.trim())used.t[ko]=d;var e=O.edit[ko];if(e==null||e===d)return d;e=e===''?' ':e;val[e]=1;return e}
function T(s){return L(s,s)}
/* ── 무엇이든 바꾸기 ── L·T로 쓰지 않은 글자, 이모지, 색도 그리는 순간에 바꾼다.
   글자는 O.edit['~'+글자], 색은 O.col['역할:색'] (역할 b 바탕·도형, t 글자, i 선·아이콘) */
var act=false,inT=0,rawOn=false,colOn=false,hot=null,CP=CanvasRenderingContext2D.prototype,GP=CanvasGradient.prototype;
O.col={};
function mark(){rawOn=Object.keys(O.edit).some(function(k){return k[0]==='~'});colOn=Object.keys(O.col).length>0}
function sub(s){if(!rawOn)return s;var e=O.edit['~'+s];if(e==null)return s;e=e===''?' ':e;val[e]=1;return e}
function seen(s){s=String(s);if(used&&s.trim()){var q=used.r[s]||(used.r[s]=[]);if(q[q.length-1]!==used.f)q.push(used.f)}}
/* 색에 새 색 입히기. 비치는 정도는 그대로 */
function paint(r,c){var e=O.col[r+':'+c];if(!e)return c;var m=/^rgba\(.*,\s*([\d.]+)\)$/.exec(c);return m?'rgba('+parseInt(e.slice(1,3),16)+','+parseInt(e.slice(3,5),16)+','+parseInt(e.slice(5,7),16)+','+m[1]+')':e}
function tint(r,c,v){if(used&&typeof c==='string'&&!/, 0\)$/.test(c)){var q=used.c[r+':'+c]||(used.c[r+':'+c]={v:0,f:0,n:-1});q.v+=v;if(q.n!==used.f){q.n=used.f;q.f++}}}
/* 그리기 직전에 색을 바꿔 끼움 */
function dye(c,prop,r,v,go){if(!act||!(used||colOn)||c.globalCompositeOperation!=='source-over')return go();var o=c[prop];
  if(typeof o==='string'){tint(r,o,v);if(!colOn)return go();var n=paint(r,o);if(n===o)return go();c[prop]=n;var z=go();c[prop]=o;return z}
  if(o&&o.st){o.st.forEach(function(q){tint(r,q[1],v*.12)});if(!colOn||!o.st.some(function(q){return O.col[r+':'+q[1]]}))return go();var g=o.mk[0].apply(c,o.mk[1]);o.st.forEach(function(q){g.addColorStop(q[0],paint(r,q[1]))});c[prop]=g;z=go();c[prop]=o;return z}
  return go()}
var nrm=document.createElement('canvas').getContext('2d'),NC={};
function hex(c){if(NC[c])return NC[c];nrm.fillStyle='#000';nrm.fillStyle=c;return NC[c]=nrm.fillStyle}
['createLinearGradient','createRadialGradient'].forEach(function(n){var f=CP[n];CP[n]=function(){var g=f.apply(this,arguments);if(act){g.mk=[f,arguments];g.st=[]}return g}});
(function(){var ad=GP.addColorStop,fl=CP.fill,st=CP.stroke,fr=CP.fillRect,ft=CP.fillText,sx=CP.strokeText,ms=CP.measureText;
GP.addColorStop=function(a,c){if(this.st)this.st.push([a,hex(c)]);return ad.call(this,a,c)};
CP.fill=function(){var c=this,a=arguments;return dye(c,'fillStyle',a[0]&&typeof a[0]==='object'?'i':'b',area,function(){return fl.apply(c,a)})};
CP.stroke=function(){var c=this,a=arguments;return dye(c,'strokeStyle','i',60,function(){return st.apply(c,a)})};
CP.fillRect=function(X,Y,w,h){var c=this;return dye(c,'fillStyle','b',Math.min(Math.abs(w*h),334836),function(){return fr.call(c,X,Y,w,h)})};
function word(f){return function(s,X,Y,m){var c=this,a=arguments;if(act&&!inT){seen(s);s=sub(s);if(hot)spot(c,s,X,Y)}return dye(c,f===sx?'strokeStyle':'fillStyle','t',200,function(){return a.length>3?f.call(c,s,X,Y,m):f.call(c,s,X,Y)})}}
CP.fillText=word(ft);CP.strokeText=word(sx);
CP.measureText=function(s){return ms.call(this,act&&!inT?sub(s):s)}})();
var area=80;   // 지금 칠하는 도형의 넓이(rr·cir가 알려 줌)
/* 글자가 그려진 자리 기억(눌러서 고치기) */
function spot(c,s,X,Y){var w=c.measureText(s).width,z=parseFloat((/(\d+(\.\d+)?)px/.exec(c.font)||[0,16])[1]),m=c.getTransform(),l=c.textAlign,a=X-(l==='center'?w/2:l==='right'||l==='end'?w:0),b=c.textBaseline==='middle'?Y-z*.6:Y-z*.95,P=[[a,b],[a+w,b+z*1.25]].map(function(q){return[m.a*q[0]+m.c*q[1]+m.e,m.b*q[0]+m.d*q[1]+m.f]});hot.push([String(s),Math.min(P[0][0],P[1][0]),Math.min(P[0][1],P[1][1]),Math.max(P[0][0],P[1][0]),Math.max(P[0][1],P[1][1])])}
function hits(c,ctx,t,o){hot=[];render(ctx,c,t,o);var h=hot;hot=null;return h}
/* 스캔에서 모은 것 정리: 이미 문구로 등록된 글자, 치는 중인 글자, 계속 바뀌는 숫자는 뺀다 */
var EJ=/\p{Extended_Pictographic}/u;
function tidy(r,n){var reg=Object.keys(r.t).map(function(k){return O.edit[k]==null?r.t[k]:O.edit[k]||' '}),raw={},emo=[],grp={};
  Object.keys(r.r).forEach(function(s){var f=r.r[s],one=Array.from(s).length;if(EJ.test(s)&&one<=8&&!/[가-힣A-Za-z]/.test(s)){if(!reg.some(function(v){return v.indexOf(s)>=0})&&f.length>2)emo.push(s);return}
    if(one<2||f.length<4)return;var h=s.slice(0,-1);if(reg.some(function(v){return v.length>1&&s.indexOf(v)>=0||v.indexOf(s)>=0||v.indexOf(h)===0&&h}))return;var k=s.replace(/\d+/g,'#');(grp[k]=grp[k]||[]).push([s,f])});
  Object.keys(grp).forEach(function(k){var g=grp[k];if(k.indexOf('#')>=0&&g.length>2){var c={},m=0;g.forEach(function(e){e[1].forEach(function(i){m=Math.max(m,c[i]=(c[i]||0)+1)})});if(m<2)return}g.forEach(function(e){raw[e[0]]=e[1]})});
  r.raw=Object.keys(raw);r.emo=emo;r.col={b:[],t:[],i:[]};Object.keys(r.c).forEach(function(k){var q=r.c[k];if(q.f>2)r.col[k[0]].push([k.slice(2),q.v])});['b','t','i'].forEach(function(k){r.col[k]=r.col[k].sort(function(a,b){return b[1]-a[1]}).map(function(e){return e[0]})})}
/* 바꿀 수 있는 사진 자리: 쓰인 자리를 기록하고, 넣은 사진이 있으면 돌려준다 */
function slot(k,label){if(used)used.p[k]=label;hit[k]=1;return O.img[k]}
/* 화면 맨 위 시간·아일랜드·신호 표시. 그려도 되면 true */
function sbar(){if(used)used.bar=1;return !O.nobar}
var hit={};
/* 스크롤을 영상 길이만큼 이어 감. t 시각, p 원래 자리, st 한 번에 가는 거리, mx·mn 끝(닿으면 되돌아옴), o {pg 한 쪽씩, x 옆으로, y 손가락 자리} */
function roll(t,p,st,mx,mn,o){if(!cur)return p;cur.roll=1;var n=X>.6?Math.max(1,Math.round(X/1.7)):0;if(!n)return p;o=o||{};if(mx==null)mx=1/0;if(mn==null)mn=0;
  var end=o.p0==null?null:o.p0,d=st<0?-1:1,a=Math.abs(st),q=end==null?p:end,pr=X/n,i,T0=cur.dur-.2;if(end!=null)p=p-end;else p=0;var base=q;
  for(i=0;i<n;i++){var s=T0+i*pr,u;if(d>0&&q>=mx-1e-3)d=-1;else if(d<0&&q<=mn+1e-3)d=1;var z=clamp(q+d*a,mn,mx),L0=t-s;if(L0<=0)break;var w=Math.min(1,pr/1.5);
    if(o.pg)u=S(t,s+.1,.5*w,.96);else{var v=clamp(L0/(.55*w),0,1);v=v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2;u=.6*v+.4*E(t,s+.42*w,.85*w)}
    p+=(z-q)*u;var f=clamp(L0/(.5*w),0,1),e=IO(t,s-.1,s+.5*w,.12),g=((o.y||600)-(d>0?1:-1)*(f-.5)*200*(f*f*(3-2*f)>0?1:1));if(o.x)touch(196-d*(f-.5)*180,o.y||600,e);else touch(200,g,e);q=z}
  return base+p}
function cover(im,a,b,w,h){var s=Math.max(w/im.width,h/im.height);x.drawImage(im,a+(w-im.width*s)/2,b+(h-im.height*s)/2,im.width*s,im.height*s)}
/* 투명 PNG는 통째로, 일반 사진은 둥글게 잘라서 */
function put(im,a,b,s,r){if(im.alpha){var k=s/Math.max(im.width,im.height);x.drawImage(im,a-im.width*k/2,b-im.height*k/2,im.width*k,im.height*k)}else clip(a-s/2,b-s/2,s,s,s*r,function(){cover(im,a-s/2,b-s/2,s,s)})}
/* 이 모션에 쓰이는 문구와 사진 자리 모으기 */
/* 한 장면씩 살피며 글자·사진·색을 모음. scanA는 화면이 멈추지 않게 잘게 나눠서 함 */
function sc0(c){c.roll=0;var v=document.createElement('canvas').getContext('2d');v.canvas.width=48;v.canvas.height=96;return{c:c,v:v,i:0,F:[],r:{t:{},p:{},r:{},c:{},f:0}}}
function sc1(q){used=q.r;q.r.f=q.i;rawOn=colOn=false;try{render(q.v,q.c,q.c.dur*q.i/36,{exit:false})}finally{used=null;mark()}q.F.push(q.v.getImageData(0,0,48,96).data);return ++q.i>36}
function sc2(q){tidy(q.r);still(q.c,q.F,q.v);return q.r}
function scan(c){var q=sc0(c);while(!sc1(q));return sc2(q)}
function scanA(c,cb){var q=sc0(c),off=false;(function go(){if(off)return;var n=performance.now();do{if(sc1(q)){cb(sc2(q));return}}while(performance.now()-n<7);setTimeout(go,4)})();return function(){off=true}}
/* 화면이 열릴 때 하나씩 올라오는 등장 효과. f 움직임(S·E), a 시작, g 차례만큼 늦는 시간. 끄면 처음부터 놓여 있음 */
function en(f,t,a,g){if(used)used.en=1;return O.still?(t>=a-.35?1:0):f.apply(null,[t,a+g].concat([].slice.call(arguments,4)))}
function dif(a,b){var s=0,i;for(i=0;i<a.length;i+=4){var p=a[i+3]/255,q=b[i+3]/255;s+=Math.abs(a[i]*p-b[i]*q)+Math.abs(a[i+1]*p-b[i+1]*q)+Math.abs(a[i+2]*p-b[i+2]*q)+Math.abs(a[i+3]-b[i+3])}return s/a.length/255}
/* 길이를 늘릴 때 머물 자리 찾기: 사라지거나 처음으로 돌아가는 모션은 한가운데, 나머지는 끝 */
function still(c,F,v){c.hold=null;c.live=0;c.str=STR[c.id];c.loop=/^effect_(ball|conf|fire|cele|shoot|laser|love|echo|spot)/.test(c.id);if(c.free||c.roll||c.str||c.loop)return;var n=F.length-1,m=0,i,al=function(d){var s=0;for(var j=3;j<d.length;j+=4)s+=d[j];return s},A=F.map(al),mx=Math.max.apply(0,A),df=F.map(function(f){return dif(f,F[0])});m=Math.max.apply(0,df);
  if(!(A[n]<mx*.35||m>.012&&df[n]<m*.25))return;
  var b=null,bs=-1;for(i=2;i<n-1;i++){var z=dif(F[i],F[i-1])+dif(F[i],F[i+1]),s=(A[n]<mx*.35?A[i]/mx:df[i]/m)-z/Math.max(m,.01)*1.5+(c.parts&&i/n*c.dur>=c.parts[0]&&i/n*c.dur<=c.parts[1]?.15:0)+i/n*.05;if(s>bs){bs=s;b=i}}
  if(b==null)return;c.hold=c.dur*b/n;
  /* 머무는 동안 시계·파형이 계속 움직여도 되는 모션인지 확인 */
  var bad=0;c.live=1;[b/n*c.dur+.02].concat([.35,.7,1].map(function(k){return c.hold+(c.dur-c.hold)*k})).forEach(function(t,j){render(v,c,t,{exit:false});var a=v.getImageData(0,0,48,96).data;render(v,c,j?t+3:t+1.5,{exit:false,x:3});if(dif(a,v.getImageData(0,0,48,96).data)>.02)bad=1});if(bad)c.live=0}
/* 진행 막대나 길 안내처럼 천천히 이어지는 모션: 길이에 맞춰 늘어남 */
var STR={'maps-navigation-drive':1,'maps-walking-navigation':1,'dynamic-island-maps-progress':1,'airdrop-progress':1,'airdrop-accept-progress':1,'safari-download-progress':1,'safari-asset-page':1,'calendar-now-line':1,'safari-download-list':1,'ig-story-auto':1,'ig-asset-progress':1};
/* ── 그룹: 투명도·크기·이동을 묶음 전체에 한 번에 적용 ── */
function G(o,fn){
  var a=o.a==null?1:clamp(o.a,0,1);if(a<=.003||o.s===0)return;
  function tf(c){c.translate((o.dx||0)+(o.x||0),(o.dy||0)+(o.y||0));if(o.r)c.rotate(o.r);var s=o.s==null?1:Math.max(.0001,o.s);c.scale(s*(o.sx||1),s*(o.sy||1));c.translate(-(o.x||0),-(o.y||0))}
  if(a>=.997&&!o.mask){x.save();tf(x);fn();x.restore();return}
  var cv=x.canvas,l=pool[dep];if(!l){l=pool[dep]=document.createElement('canvas').getContext('2d',{willReadFrequently:!!K.soft})}
  if(l.canvas.width!==cv.width||l.canvas.height!==cv.height){l.canvas.width=cv.width;l.canvas.height=cv.height}
  l.save();l.setTransform(1,0,0,1,0,0);l.clearRect(0,0,cv.width,cv.height);l.setTransform(x.getTransform());
  var p=x;x=l;dep++;x.save();tf(x);fn();x.restore();if(o.mask){x.globalCompositeOperation='destination-in';o.mask(x);x.globalCompositeOperation='source-over'}
  dep--;x=p;l.restore();
  x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=a;x.drawImage(l.canvas,0,0);x.restore();
}
/* 위아래 가장자리가 부드럽게 사라지는 스크롤 영역 */
function fade(x0,y0,w,h,f,fn){G({mask:function(c){var g=c.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(f/h,'#000');g.addColorStop(1-f/h,'#000');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x0,y0,w,h);}},function(){clip(x0,y0,w,h,0,fn)})}
function clip(a,b,w,h,r,fn){x.save();x.beginPath();x.roundRect(a,b,w,h,r||0);x.clip();fn();x.restore()}
/* ── 도형 ── */
function rr(a,b,w,h,r,f,st,lw){if(w<=0||h<=0)return;area=Math.min(w*h,334836);x.beginPath();x.roundRect(a,b,w,h,Math.min(r,w/2,h/2));if(f){x.fillStyle=f;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw||1;x.stroke()}area=80}
function cir(a,b,r,f,st,lw){if(r<=0)return;area=Math.min(3*r*r,334836);x.beginPath();x.arc(a,b,r,0,7);if(f){x.fillStyle=f;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw||1;x.stroke()}area=80}
function line(p,c,lw,cap){x.beginPath();p.forEach(function(q,i){i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.strokeStyle=c;x.lineWidth=lw;x.lineCap=cap||'round';x.lineJoin='round';x.stroke()}
function grad(a,b,c,d,cs){var g=x.createLinearGradient(a,b,c,d);cs.forEach(function(q,i){g.addColorStop(i/(cs.length-1),q)});return g}
function shade(b,dy,c,fn){var s=x.getTransform().a;x.save();x.shadowColor=c;x.shadowBlur=b*s;x.shadowOffsetY=dy*s;fn();x.restore()}
function glass(a,b,w,h,r,k){var p=P();shade(22,6,'rgba(0,0,0,'+(k==null?.16:k)+')',function(){rr(a,b,w,h,r,p.glass)});rr(a+.5,b+.5,w-1,h-1,r,null,grad(a,b,a,b+h,[p.edge,'rgba(255,255,255,.15)',p.edge]),1)}
/* ── 글자 ── */
function font(s,w,it){return (it?'italic ':'')+(w||400)+' '+s+'px '+FONT}
/* 글자는 전부 Pretendard, 자간 -20(글자 크기의 -2%) */
var LS='letterSpacing' in x;
function setf(s,w,it){x.font=font(s,w,it);if(LS)x.letterSpacing=(-.02*s)+'px'}
function tw(s,z,w,it){if(act)s=sub(s);inT++;x.save();setf(z,w,it);var r=x.measureText(s).width-(LS?0:.02*z*Array.from(String(s)).length);x.restore();inT--;return r}
function txt(s,a,b,z,w,c,al,it){if(act){seen(s);s=sub(s)}
  if(val[s]&&box0){var m=box0-10,lim=al==='center'?2*Math.min(a,box0-a)-16:al==='right'?a-10:m-a,q=tw(s,z,w,it);if(lim>30&&q>lim)z*=lim/q}   // 바꾼 문구가 길면 자리에 맞게 줄임
  inT++;x.save();setf(z,w,it);x.fillStyle=c||P().ink;if(hot){x.textAlign=al||'left';spot(x,s,a,b);x.textAlign='left'}
  if(LS){x.textAlign=al||'left';x.fillText(s,a,b)}
  else{var X=a-(al==='center'?tw(s,z,w,it)/2:al==='right'?tw(s,z,w,it):0);Array.from(String(s)).forEach(function(q){x.fillText(q,X,b);X+=x.measureText(q).width-.02*z})}
  x.restore();inT--}
function wrap(s,max,z,w){
  var out=[];String(s).split('\n').forEach(function(par){var cur='';par.split(/(\s+)/).forEach(function(wd){
    if(tw(cur+wd,z,w)<=max){cur+=wd;return}
    if(cur.trim())out.push(cur.trim());cur='';
    for(var i=0,cs=Array.from(wd.trim());i<cs.length;i++){if(tw(cur+cs[i],z,w)>max&&cur){out.push(cur);cur=''}cur+=cs[i]}
  });out.push(cur.trim())});return out;
}
/* ── 말풍선 ── */
var LH=22;
function bub(s,max){var ls=wrap(s,(max||250)-26,17),w=0;ls.forEach(function(l){w=Math.max(w,tw(l,17))});return{ls:ls,w:Math.max(w+26,40),h:ls.length*LH+14}}
function blue(y,h){return grad(0,y,0,y+h,['#2b94ff','#007aff'])}
/* side: 1=오른쪽(나) 0=왼쪽(상대). tail 0~1 */
function shape(a,b,w,h,me,tail,f){
  rr(a,b,w,h,Math.min(18.5,h/2),f);
  if(tail>.01){var X=me?a+w:a,g=me?1:-1,u=function(v){return X+g*(-6+tail*(v+6))},q=function(v){return b+h+v*tail},T=[[0,-1,4.2,0,4.2,0],[0,.6,-4.2,-.9,-7,-4],[-11,0,-15,0,-18,0]];
    x.beginPath();x.moveTo(u(-18),q(0));x.lineTo(u(0),q(-19));x.lineTo(u(0),q(-11));T.forEach(function(p){x.bezierCurveTo(u(p[0]),q(p[1]),u(p[2]),q(p[3]),u(p[4]),q(p[5]))});x.fillStyle=f;x.fill()}
}
/* 말풍선 하나. edge=바깥쪽 x, y=위쪽. o:{tail,s(크기),a,dx,dy,r,f(채움),body(함수: 안쪽을 직접 그림),w,h} */
function msg(s,me,edge,y,o){
  o=o||{};var m=o.w?{w:o.w,h:o.h,ls:[]}:bub(s,o.max),a=me?edge-m.w-4:edge+4,f=o.f||(me?blue(y,m.h):P().gray);
  m.x=a;m.y=y;
  G({a:o.a,s:o.s,x:o.cx!=null?o.cx:me?a+m.w:a,y:o.cy!=null?o.cy:y+m.h,dx:o.dx,dy:o.dy,r:o.r},function(){
    if(o.behind)o.behind(m);shape(a,y,m.w,m.h,me,o.tail==null?1:o.tail,f);
    if(o.body)o.body(m);else if(!o.notext)m.ls.forEach(function(l,i){txt(l,a+13,y+7+LH*i+16.5,17,400,o.col||(me?'#fff':P().ink))});
    if(o.over)o.over(m);
  });return m;
}
/* 아래쪽 기준으로 쌓이는 대화. list:[{t,s,me}] → 새 말풍선이 오면 위로 밀리고 꼬리는 묶음의 마지막에만 남음 */
function stack(t,list,xl,xr,bottom,gap){
  var y=bottom,i,m,k,res=[];
  for(i=list.length-1;i>=0;i--){
    m=list[i];k=m.t<0?1:S(t,m.t,.42,.8);var z=bub(m.s,m.max),n=list[i+1],same=n&&!!n.me===!!m.me;
    var tail=same?1-clamp(S(t,n.t,.3,1),0,1):1;if(n&&n.t<0&&same)tail=0;
    y-=z.h*clamp(k,0,1.2);
    if(k>0)res[i]=msg(m.s,m.me,m.me?xr:xl,y,{max:m.max,tail:tail,s:m.t<0?1:lerp(.55,1,k),a:m.t<0?1:Lin(t,m.t,.12),dy:m.t<0?0:(1-k)*18,over:m.over,behind:m.behind});
    if(i)y-=(same||(list[i-1]&&!!list[i-1].me===!!m.me)?(gap||2.5):9)*clamp(k,0,1);
  }return res;
}
/* ── 아이콘(24×24) ── */
var IC={
heart:'F M12 21C5 15.500 2.500 12 2.500 8.300 2.500 5.300 4.800 3.200 7.400 3.200c1.900 0 3.600 1 4.600 2.800 1-1.800 2.700-2.800 4.600-2.800 2.600 0 4.900 2.100 4.900 5.100C21.500 12 19 15.500 12 21z',
up:'F M1 21h4V9H1v12zm22-11c0-1.100-.9-2-2-2h-6.310l.95-4.570.03-.32c0-.41-.17-.79-.44-1.060L14.170 1 7.590 7.590C7.220 7.950 7 8.450 7 9v10c0 1.100.9 2 2 2h9c.83 0 1.540-.5 1.840-1.220l3.020-7.050c.09-.23.14-.47.14-.73v-2z',
reply:'M10 5L4 11l6 6M4 11h9c4 0 7 2.500 7 8',copy:'M9 8h11v13H9zM15 8V3H4v13h5',translate:'M3 5h10M8 3v2M11 5c-1 5-4 8-8 10M5 8c1 3 4 5 7 6M12 21l4.500-11L21 21M13.700 17h5.600',
more:'F M5 10a2 2 0 100 4 2 2 0 000-4zM12 10a2 2 0 100 4 2 2 0 000-4zM19 10a2 2 0 100 4 2 2 0 000-4z',edit:'M4 20l1-5L16.500 3.500l4 4L9 19zM14 6l4 4',undo:'M12 3a9 9 0 11-9 9M12 7v8M8.500 11.500L12 15l3.500-3.500',
trash:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7',plus:'M12 4v16M4 12h16',mic:'M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3zM5 11c0 4 3 7 7 7s7-3 7-7M12 18v4',
play:'F M7 4l14 8-14 8z',pause:'F M6 4h4v16H6zM14 4h4v16h-4z',stop:'F M6 6h12v12H6z',search:'M10.500 4a6.500 6.500 0 100 13 6.500 6.500 0 000-13zM15.500 15.500L21 21',
camera:'M3 7h4l2-3h6l2 3h4v13H3zM12 9.500a4 4 0 100 8 4 4 0 000-8z',photo:'M3 4h18v16H3zM3 17l5-6 4 5 3-3 6 6M15.500 8.500h.1',pinloc:'F M12 2a7.500 7.500 0 00-7.500 7.500C4.500 15 12 22 12 22s7.500-7 7.500-12.500A7.500 7.500 0 0012 2zm0 5a2.500 2.500 0 110 5 2.500 2.500 0 010-5z',
clock:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3.500 2',check:'M4 12.500l5.500 5.500L20 6.500',pin:'M9 3h6l-1 7 4 4H6l4-4zM12 14v7',person:'F M12 3a4.500 4.500 0 100 9 4.500 4.500 0 000-9zM3.500 21c0-5 4-7.500 8.500-7.500s8.500 2.500 8.500 7.500z',
bell:'M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21.500h4',link:'M10 14a4 4 0 006 0l4-4a4 4 0 00-6-6l-1.500 1.500M14 10a4 4 0 00-6 0l-4 4a4 4 0 006 6l1.500-1.500',doc:'M6 2.500h8l5 5v14H6zM14 2.500v5h5',x:'M5 5l14 14M19 5L5 19',
note:'F M9 4l12-2.500V16a3.200 3.200 0 11-2-3V7L11 8.700V19a3.200 3.200 0 11-2-3z',poll:'M4 6h16M4 12h10M4 18h13',chev:'M9 5l7 7-7 7',arrow:'M12 20V5M5.500 11.500L12 5l6.500 6.500',catchup:'M5 12l7-7 7 7M5 19l7-7 7 7',
sticker:'M20 12V7a3 3 0 00-3-3H7a3 3 0 00-3 3v10a3 3 0 003 3h5zM20 12h-5a3 3 0 00-3 3v5',brush:'M4 20c4 1 6-1 6-4l9-11-1-1-11 9c-3 0-3 3-3 7z',info:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v6M12 7.500v.1',people:'F M8 5a3.500 3.500 0 100 7 3.500 3.500 0 000-7zM1.500 19c0-4 3-6 6.500-6s6.500 2 6.500 6zM16.500 6a3 3 0 100 6 3 3 0 000-6zM16 19h6.500c0-3.500-2.500-5.500-6-5.500-.5 0-1 0-1.400.1 1 1.300 1.300 3 1.300 5.400z',
call:'F M6.600 10.800c1.400 2.800 3.800 5.100 6.600 6.600l2.200-2.200c.3-.3.7-.4 1-.2 1.100.4 2.300.6 3.600.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.600 21 3 13.400 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.3 0 .7-.2 1z',
wave:'M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4',mute:'M6 17V11a6 6 0 0110-4.500M18 11v6l2 2H8M3 3l18 18',flag:'M5 21V4h13l-3 4.500 3 4.500H5',fx:'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.500 2.500M15.500 15.500L18 18M18 6l-2.500 2.500M8.500 15.500L6 18',refresh:'M20 11a8 8 0 10-2 6M20 5v6h-6'};
var PC={};
function ic(n,a,b,s,c,lw){var d=IC[n];if(!d)return;var p=PC[n]||(PC[n]=new Path2D(d.replace(/^F /,'')));x.save();x.translate(a-s/2,b-s/2);x.scale(s/24,s/24);if(d[0]==='F'){x.fillStyle=c;x.fill(p,'evenodd')}else{x.strokeStyle=c;x.lineWidth=lw||2;x.lineCap=x.lineJoin='round';x.stroke(p)}x.restore()}
/* ── Tapback ── */
var TB=['heart','up','down','haha','bang','q'];
var TP={cuff:new Path2D('M5.3 9.9C3.300 10.300 2 12.400 2.100 15.100c.1 2.500 1.400 4.500 3.300 4.800.6.1 1-.4.7-1-.6-1.200-.9-2.500-.9-4 0-1.500.3-2.800.9-3.900.3-.6-.1-1.200-.8-1.100z'),hand:new Path2D('M7 14.700c0-2.700 1-4.200 2.700-6 1.300-1.400 2-2.600 2.300-4.500.2-1.600 1.100-2.400 2.200-2.300 1.700.1 2.600 1.600 2.500 3.500-.1 1.300-.5 2.300-.9 3.200h3.400c1.600 0 2.600.9 2.600 2.200 0 .7-.3 1.300-.8 1.700.6.4.9 1 .9 1.700 0 .9-.5 1.600-1.300 1.900.3.300.4.700.4 1.200 0 .9-.6 1.600-1.500 1.800.1.200.1.500.1.700 0 1.200-1 1.900-2.500 1.900h-4.100C9.300 21.700 7 19.100 7 14.700z'),bang:new Path2D('M-3.200-8.500C-3.200-10.400-1.700-11.500 0-11.500s3.200 1.100 3.200 3c0 .9-.9 5.900-1.300 8.200C1.700.9 1 1.700 0 1.700S-1.700.9-1.900-.3C-2.300-2.600-3.200-7.600-3.200-8.500z')};
/* 탭백 아이콘: 한 가지 색의 도톰한 모양 */
function fat(s,a,b,z,r,c){x.save();x.translate(a,b);x.rotate(r);setf(z,900);x.textAlign='center';x.fillStyle=x.strokeStyle=c;x.lineWidth=z*.1;x.lineJoin='round';x.strokeText(s,0,0);x.fillText(s,0,0);x.restore()}
function tap(n,a,b,s,c){c=c||'#858589';
  if(n==='heart')ic('heart',a,b+s*.03,s,c);
  else if(n==='up'||n==='down'){x.save();x.translate(a,b);x.rotate(n==='down'?Math.PI-.06:-.06);x.scale(s/22,s/22);x.translate(-12,-11.8);x.fillStyle=c;x.fill(TP.cuff);x.fill(TP.hand);x.restore()}
  else if(n==='haha'){var z=s*.52;fat('H',a-s*.27,b-s*.04,z,-.07,c);fat('A',a+s*.17,b-s*.05,z,.09,c);fat('H',a-s*.13,b+s*.45,z*.88,.05,c);fat('A',a+s*.25,b+s*.45,z*.88,-.07,c)}
  else if(n==='bang'){[[-.2,-.05],[.2,.15]].forEach(function(q){x.save();x.translate(a+q[0]*s,b+s*.08);x.rotate(q[1]);x.scale(s/21,s/21);x.fillStyle=c;x.fill(TP.bang);x.beginPath();x.arc(0,6.2,2.7,0,7);x.fill();x.restore()})}
  else fat('?',a,b+s*.36,s*.95,0,c);
}
function tapc(n,mine){return n==='heart'?'#ff5a8c':mine?'#fff':(O.dark?'#c7c7cc':'#7d7d82')}
/* 말풍선 오른쪽 위 모서리에 붙는 반응: 동그라미 + 오른쪽 아래로 이어지는 작은 방울 둘. k=스프링 값 */
function badge(n,a,b,k,mine,flip){if(k<=0)return;var f=mine?'#1f7cf6':(O.dark?'#3a3a3d':'#e4e4e7');
  G({s:k,x:a+6,y:b+12,a:Math.min(1,k*3)},function(){cir(a+9.5,b+13.5,5,f);cir(a+15,b+22,2.4,f);cir(a,b,16.5,f);if(flip)flip();else tap(n,a,b,18,tapc(n,mine))})}
/* 반응 고르는 막대: 흰 알약 + 회색 아이콘 6개 + 말풍선 쪽으로 이어지는 방울 둘. tx=방울 위치 */
function tapbar(a,b,k,t,t0,sel,ks,tx){if(k<=0)return;var w=292,h=48,f=O.dark?'#3a3a3d':'#fff',X=clamp(tx==null?a+54:tx,a+34,a+w-34),d=X<a+w/2?1:-1;
  G({s:lerp(.3,1,k),a:clamp(k*2,0,1),x:X,y:b+h+10},function(){shade(20,5,'rgba(0,0,0,.14)',function(){rr(a,b,w,h,h/2,f)});cir(X,b+h+1,7,f);cir(X+d*8,b+h+13.5,3.7,f);
    TB.forEach(function(n,i){var kk=S(t,t0+.05+i*.03,.4,.62),cx=a+31+i*46,on=sel===i?clamp(ks,0,1.15):0;if(on>0)cir(cx,b+24,19.5*on,'#1f7cf6');G({s:kk*(1+.08*on),x:cx,y:b+24},function(){tap(n,cx,b+24,22,on>.5?tapc(n,1):O.dark?'#c7c7cc':'#858589')})})})}
/* 메뉴. items:[[아이콘,글자,빨강?]] */
function menu(a,b,w,items,k,sel,ks,ax,ay){if(k<=0)return;var h=items.length*44+12,p=P();
  G({s:lerp(.35,1,k),a:clamp(k*1.8,0,1),x:ax==null?a+w:ax,y:ay==null?b:ay},function(){glass(a,b,w,h,24);
    items.forEach(function(m,i){var y=b+6+i*44,c=m[2]?'#ff3b30':p.ink;if(sel===i&&ks>0)G({a:ks},function(){rr(a+6,y,w-12,44,18,p.fill)});ic(m[0],a+30,y+22,19,c,1.8);txt(m[1],a+54,y+28,17,400,c)})});return h}
function msgMenu(){return[['reply',L('답장','Reply')],['sticker',L('스티커 추가','Add Sticker')],['copy',L('복사','Copy')],['translate',L('번역','Translate')],['more',L('더 보기…','More…')]]}
/* 입력창(유리) */
function field(a,b,w,s,ph,t,o){o=o||{};var p=P(),h=o.h||38;glass(a,b,w,h,19,.1);var ix=a+15+(o.pad||0);
  if(s)txt(s,ix,b+h/2+6,17,400,o.col||p.ink);else txt(ph||T('iMessage'),ix,b+h/2+6,17,400,p.sub);
  if(o.caret!==false&&t!=null&&(t*1.8%1)<.62)rr(ix+(s?tw(s,17)+1.5:-1),b+h/2-10,2,20,1,p.blue)}
function sendBtn(a,b,k,press){G({s:k*(1-.12*(press||0)),x:a,y:b,a:k*2},function(){cir(a,b,14.5,P().blue);ic('arrow',a,b,17,'#fff',2.8)})}
function type(s,t,a,cps){return Array.from(s).slice(0,Math.floor(clamp((t-a)*(cps||12),0,1e3))).join('')}
/* 손가락 위치 표시(기본 꺼짐) */
function touch(a,b,k){if(O.touch&&k>0)G({a:k*.55},function(){cir(a,b,17*lerp(1.3,1,k),'rgba(140,140,150,.75)','rgba(255,255,255,.9)',1.5)})}
function press(t,a,d){return S(t,a,.2,1)-S(t,a+(d||.16),.3,.9)}
/* ── 그림 소재 ── */
var SK=[['#ff9a6b','#ffd9a0','#5b4a8a'],['#4aa3ff','#c5ecff','#2f8f63'],['#243b72','#8f79c9','#101a38'],['#ffcf5c','#fff0c2','#d9843b'],['#7fd6c2','#e3fbf0','#2a7f86'],['#f48fb1','#ffe3ec','#a34e86'],['#8ec5ff','#fdfbfb','#6a8dc7'],['#b8d86b','#f5fbd7','#4d8a3c'],['#ff7a7a','#ffd0b0','#7a2f4f']];
function pic(i,a,b,w,h,r,o){clip(a,b,w,h,r||0,function(){
  var im=slot('pic'+i%9,'사진 '+(i%9+1));if(im){cover(im,a,b,w,h);return}
  var c=SK[i%9],u=Math.max(w,h);x.fillStyle=grad(0,b,0,b+h,[c[0],c[1]]);x.fillRect(a-1,b-1,w+2,h+2);cir(a+w*(.25+.5*rnd(i+3)),b+h*.36,u*.09,'rgba(255,255,255,.85)');
  for(var j=0;j<3;j++){x.globalAlpha=.45+.27*j;x.fillStyle=c[2];x.beginPath();x.moveTo(a,b+h);for(var q=0;q<=20;q++){var v=q/20;x.lineTo(a+w*v,b+h*(.58+.13*j)-h*.1*Math.sin(v*(4+j)+i*1.7+j*2)-h*.04*Math.sin(v*11+i))}x.lineTo(a+w,b+h);x.fill()}x.globalAlpha=1;
  if(o)o()})}
/* 꽃(스티커·사진 속 대상). 중심 a,b 크기 s */
var FP=[];for(var fi=0;fi<11;fi++)FP.push(fi*Math.PI*2/11-Math.PI/2);
function flwPath(a,b,s){var q=new Path2D(),cy=b-.17*s;FP.forEach(function(r){var p=new Path2D(),X=a+Math.cos(r)*.215*s,Y=cy+Math.sin(r)*.215*s;q.moveTo(X+Math.cos(r)*.13*s,Y+Math.sin(r)*.13*s);q.ellipse(X,Y,.13*s,.066*s,r,0,7)});q.moveTo(a+.17*s,cy);q.arc(a,cy,.17*s,0,7);
  q.moveTo(a-.02*s,b);q.lineTo(a+.02*s,b);q.lineTo(a+.022*s,b+.5*s);q.lineTo(a-.022*s,b+.5*s);q.closePath();
  var y=b+.35*s;q.moveTo(a,y);q.bezierCurveTo(a+.05*s,y-.15*s,a+.2*s,y-.18*s,a+.29*s,y-.16*s);q.bezierCurveTo(a+.26*s,y-.04*s,a+.14*s,y+.03*s,a,y);y=b+.42*s;q.moveTo(a,y);q.bezierCurveTo(a-.14*s,y+.03*s,a-.26*s,y-.04*s,a-.29*s,y-.16*s);q.bezierCurveTo(a-.2*s,y-.18*s,a-.05*s,y-.15*s,a,y);return q}
function flw(a,b,s,o){o=o||{};var im=slot('cat','스티커 그림');if(im){put(im,a,b,s,.16);return}var q=flwPath(a,b,s),cy=b-.17*s;x.lineJoin='round';
  if(o.out>0)shade(8*o.out,3*o.out,'rgba(0,0,0,.28)',function(){x.strokeStyle='#fff';x.lineWidth=s*.09*o.out;x.stroke(q)});
  x.save();x.clip(q);x.fillStyle=grad(0,b,0,b+.5*s,['#58b368','#2f8a4a']);x.fillRect(a-s,b-.02*s,2*s,s);[-1,1].forEach(function(d){var y=b+(d<0?.42:.35)*s;line([[a+d*.02*s,y-.02*s],[a+d*.24*s,y-.14*s]],'rgba(255,255,255,.35)',s*.008)});x.restore();
  [0,1].forEach(function(l){FP.forEach(function(r,i){if(i%2!==l)return;var X=a+Math.cos(r)*.215*s,Y=cy+Math.sin(r)*.215*s;x.save();x.translate(X,Y);x.rotate(r);x.fillStyle=grad(-.13*s,0,.13*s,0,l?['#ffb84d','#ffe08a']:['#ff9f3d','#ffd166']);var g=x.createLinearGradient(-.13*s,0,.13*s,0);g.addColorStop(0,l?'#ffab3d':'#f79327');g.addColorStop(1,l?'#ffe08a':'#ffd06a');x.fillStyle=g;x.beginPath();x.ellipse(0,0,.13*s,.066*s,0,0,7);x.fill();x.restore()})});
  cir(a,cy,.125*s,'#7a4a24');cir(a,cy,.095*s,'#93602f');for(var i=0;i<26;i++){var r=i*2.4,d=.021*s*Math.sqrt(i);cir(a+Math.cos(r)*d,cy+Math.sin(r)*d,.0085*s,i%2?'#5c3517':'#c58a4a')}
  if(o.shine!=null){x.save();x.clip(q);var h=a-s+2*s*o.shine,g=x.createLinearGradient(h-.25*s,b-.1*s,h+.25*s,b+.1*s);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(a-s,b-s,2*s,2*s);x.restore()}}
/* 얼굴 그림. o:{blink 0~1,mouth 0~1,smile -1~1,brow,tilt,look,hair,skin} */
function face(a,b,s,o){o=o||{};var im=slot('face','얼굴');if(im){G({x:a,y:b,r:o.tilt||0},function(){put(im,a,b,s,.5)});return}x.save();x.translate(a,b);x.rotate(o.tilt||0);x.scale(s,s);var sk=o.skin||'#ffd3ae',hr=o.hair||'#4a2f27',lk=(o.look||0)*.03;
  x.fillStyle=hr;x.beginPath();x.ellipse(0,-.08,.46,.47,0,0,7);x.fill();cir(-.4,.06,.075,sk);cir(.4,.06,.075,sk);
  x.fillStyle=grad(0,-.4,0,.5,[sk,'#f3b288']);x.beginPath();x.ellipse(0,.06,.385,.43,0,0,7);x.fill();
  x.save();x.beginPath();x.ellipse(0,.02,.41,.43,0,0,7);x.clip();x.fillStyle=hr;x.beginPath();x.moveTo(-.5,-.02);x.bezierCurveTo(-.36,-.2,-.1,-.14,.08,-.28);x.bezierCurveTo(.2,-.16,.36,-.14,.5,-.02);x.lineTo(.5,-.6);x.lineTo(-.5,-.6);x.fill();x.restore();
  G({a:.35},function(){cir(-.24,.17,.07,'#ff8f8f');cir(.24,.17,.07,'#ff8f8f')});
  [-1,1].forEach(function(d){var e=1-(o.blink||0);x.fillStyle='#fff';x.beginPath();x.ellipse(d*.155+lk,.04,.068,.068*Math.max(.05,e),0,0,7);x.fill();if(e>.12){x.fillStyle='#3c2a20';x.beginPath();x.ellipse(d*.155+lk*1.8,.04,.043,.05*e,0,0,7);x.fill();cir(d*.155+lk*1.8+.014,.024,.012,'#fff')}else line([[d*.155-.06,.045],[d*.155,.06],[d*.155+.06,.045]],'#3c2a20',.018);
    line([[d*.09,-.085-(o.brow||0)*.05],[d*.155,-.105-(o.brow||0)*.06],[d*.225,-.08-(o.brow||0)*.04]],hr,.026)});
  line([[-.02,.14],[.0,.155],[.025,.14]],'#dc9468',.02);var m=o.mouth||0,sm=o.smile==null?.7:o.smile;
  x.beginPath();x.moveTo(-.12,.25);x.quadraticCurveTo(0,.25+.09*sm+.04*m,.12,.25);
  if(m>.05){x.quadraticCurveTo(0,.25+.1*sm+.3*m,-.12,.25);x.fillStyle='#8c2f39';x.fill();x.save();x.clip();x.fillStyle='#ff8c94';x.beginPath();x.ellipse(0,.3+.17*m,.08,.05,0,0,7);x.fill();x.restore()}else{x.strokeStyle='#a4523f';x.lineWidth=.026;x.lineCap='round';x.stroke()}
  x.restore()}
var AV=[['#a5c8ff','#5b8def'],['#ffc6a8','#f0855b'],['#c9b8ff','#8a6cf0'],['#b6ecc4','#4bb36b'],['#ffb8d2','#e8608f']];
function avatar(i,a,b,r,s){if(r<=0)return;var im=slot('av'+i%5,'프로필 사진 '+(i%5+1));if(im){clip(a-r,b-r,2*r,2*r,r,function(){cover(im,a-r,b-r,2*r,2*r)});return}cir(a,b,r,grad(0,b-r,0,b+r,AV[i%5]));if(s)txt(s,a,b+r*.34,r*.95,600,'#fff','center');else ic('person',a,b+r*.08,r*1.3,'#fff')}
function wave(a,b,w,h,n,prog,c1,c2,seed,amp){var st=w/n;for(var i=0;i<n;i++){var v=(.18+.82*Math.abs(Math.sin(i*.9+(seed||1))*Math.sin(i*.37+(seed||1)*2)+.25*(rnd(i+(seed||1))-.5)))*(amp?amp(i):1);v=clamp(v,.1,1)*h;rr(a+i*st,b-v/2,st*.55,v,st*.3,i/n<prog?c1:c2)}}
/* 문구 길이에 맞춘 폭 */
function fitw(k,pad,min){return function(){return clamp(bub(O[k]).w+pad,min||190,320)}}
/* ── 등록 ── */
var FOLD=['','01_Basic_Bubbles','02_Tapbacks','03_Message_Effects','04_Text_Effects','05_Photos_Videos','06_Stickers','07_Audio_DigitalTouch','08_Message_Management','09_iMessage_Apps','10_Group_Conversation'];
/* D(폴더, 기능번호, 파일명, 이름, [폭,높이], 길이, '요소|순서|등장|유지|퇴장', 그리기, 옵션)  옵션: own=퇴장이 이미 포함됨, full=화면 전체 효과 */
function D(f,no,id,name,box,dur,spec,draw,o){spec=spec.split('|');o=o||{};clips.push({f:f,no:no,id:id,name:name,box:box,dur:dur,own:o.own,full:o.full,spec:{el:spec[0],steps:spec[1],enter:spec[2],hold:spec[3],exit:spec[4]},draw:draw})}
var OUT=.3;
function total(c,exit,x){return c.dur+(x||0)+(exit!==false&&!c.own?OUT:0)}
/* 한 장면 그리기 */
function render(ctx,c,t,o){
  var xx=o.x||0;LEN=c.dur+xx;X=0;H=null;cur=c;hit={};
  var W=ctx.canvas.width,H=ctx.canvas.height;x=ctx;dep=0;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);
  O.key=!!o.bg;if(o.bg){x.fillStyle=o.bg;x.fillRect(0,0,W,H)}
  var w=typeof c.box[0]==='function'?c.box[0]():c.box[0],h=c.box[1],s;
  if(c.full){s=Math.min(W,H)/393;w=W/s;h=H/s}else s=Math.min(W*.9/w,H*.9/h,Math.min(W,H)/180);
  box0=w;var k=o.exit!==false&&!c.own?E(t,c.dur+xx,OUT):0,cx=w/2,cy=h/2;
  x.setTransform(s,0,0,s,(W-w*s)/2,(H-h*s)/2);
  G({a:1-k,s:1-.05*k,x:cx,y:cy},function(){var q=Math.min(t,c.dur+xx);if(xx&&!c.free){if(c.loop){var T=c.dur+xx,m=Math.max(1,Math.round(T/c.dur));q=q>=T?c.dur:q/T*m*c.dur%c.dur}else if(STR[c.id])q*=c.dur/(c.dur+xx);else if(c.hold==null)X=xx;else if(c.live){X=xx;H=c.hold}else q=q<c.hold?q:q<c.hold+xx?c.hold:q-xx}
    act=true;inT=0;try{c.draw(q,w,h)}finally{act=false;X=0;H=null}});c.hit=hit;
  x.setTransform(1,0,0,1,0,0);
}
/* 이 안에서 그린 색·글자는 수정 탭 목록에 넣지 않음(기본 그림용) */
function quiet(f){var a=act;act=false;try{return f()}finally{act=a}}
/* 소리용: 그리기 코드가 K.at('이름',초)로 알려 주는 시각과, 모션 안 시각 a 가 늘린 영상(xx초 더 긴)에서 나타나는 시각들 */
function when(c,xx,a){if(!xx||c.free)return[a];var T=c.dur+xx;if(c.loop){var m=Math.max(1,Math.round(T/c.dur)),r=[];for(var j=0;j<m;j++)r.push((a/c.dur+j)*T/m);return r}if(STR[c.id])return[a*T/c.dur];return[c.hold!=null&&a>c.hold?a+xx:a]}
window.K={en:en,still:function(){if(used)used.en=1;return O.still},scanA:scanA,at:function(k,v){if(window.K.marks)window.K.marks[k]=v},when:when,quiet:quiet,mark:mark,hits:hits,len:function(){return LEN},flwPath:flwPath,APPLE:APPLE,EMF:EMF,T:T,slot:slot,roll:roll,sbar:sbar,cover:cover,scan:scan,fitw:fitw,O:O,clips:clips,FOLD:FOLD,D:D,render:render,total:total,c:function(){return x},on:function(c,f){var o=x;x=c;try{f(c)}finally{x=o}},soft:false,
clamp:clamp,lerp:lerp,E:E,Lin:Lin,S:S,IO:IO,rnd:rnd,P:P,L:L,G:G,fade:fade,clip:clip,rr:rr,cir:cir,line:line,grad:grad,shade:shade,glass:glass,txt:txt,tw:tw,wrap:wrap,setf:setf,bub:bub,blue:blue,msg:msg,stack:stack,ic:ic,TB:TB,tap:tap,tapc:tapc,badge:badge,tapbar:tapbar,menu:menu,msgMenu:msgMenu,field:field,sendBtn:sendBtn,type:type,touch:touch,press:press,pic:pic,flw:flw,face:face,avatar:avatar,wave:wave};
})();
