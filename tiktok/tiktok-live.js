(function(){
var $=function(i){return document.getElementById(i)};
var cv=$('snap'),g=cv.getContext('2d'),W=cv.width,H=cv.height;
var FONT='Pretendard,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
var GLASS='rgba(120,120,120,.5)';
var T={iName:'사용자 이름',iLikes:'3.7만',iView:'000',iRank:'쇼핑 순위',iFollow:'팔로우',iType:'입력하세요...',iShop:'21',
iC1n:'이름',iC1t:'댓글을 입력하세요',iC2n:'이름',iC2t:'댓글을 입력하세요',iC3n:'이름',iC3t:'댓글을 입력하세요',iJoin:'사용자 님이 입장했습니다',iColor:'#2f3034'};
var C={tRank:true,tFollow:true};
var FILES=['fBg','fAv','fV1','fV2','fA1','fA2','fA3'];
var S,img={};

function v(k){return S[k]}
function rr(x,y,w,h,r,fill){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();if(fill){g.fillStyle=fill;g.fill()}}
function dot(x,y,r,fill){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=fill;g.fill()}
function font(s,w){g.font=(w||400)+' '+s+'px '+FONT;if('letterSpacing' in g)g.letterSpacing=(-s*.01)+'px'}
function fit(t,max){if(g.measureText(t).width<=max)return t;var a=Array.from(t);while(a.length&&g.measureText(a.join('')+'…').width>max)a.pop();return a.join('')+'…'}
function text(t,x,y,s,w,col,max,align){font(s,w);g.fillStyle=col;g.textAlign=align||'left';t=max?fit(t,max):t;g.fillText(t,x,y);var m=g.measureText(t).width;g.textAlign='left';return m}
function width(t,s,w){font(s,w);return g.measureText(t).width}
function cover(im,x,y,w,h){var k=Math.max(w/im.width,h/im.height),sw=w/k,sh=h/k;g.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,x,y,w,h)}
function avatar(key,x,y,r){g.save();dot(x,y,r,'#b9bbc0');g.clip();
 if(img[key])cover(img[key],x-r,y-r,r*2,r*2);else{dot(x,y-r*.2,r*.36,'#eceef0');dot(x,y+r*.95,r*.7,'#eceef0')}g.restore()}
function line(pts,w,col){g.beginPath();pts.forEach(function(p,i){g[i?'lineTo':'moveTo'](p[0],p[1])});g.lineWidth=w;g.strokeStyle=col;g.lineCap='round';g.lineJoin='round';g.stroke()}
function heart(x,y,s){g.beginPath();g.moveTo(x,y+s*.45);g.bezierCurveTo(x-s*.9,y-s*.1,x-s*.4,y-s*.75,x,y-s*.25);g.bezierCurveTo(x+s*.4,y-s*.75,x+s*.9,y-s*.1,x,y+s*.45);g.fillStyle='#fff';g.fill()}

function header(){
 var nameW=Math.min(Math.max(width(v('iName'),43,700),width(v('iLikes'),33,500)+36),330);
 var fw=width(v('iFollow'),36,700)+98,fx=175+nameW+16;
 var end=C.tFollow?fx+fw+10:175+nameW+34;
 rr(30,45,end-30,112,56,GLASS);
 text(v('iName'),175,95,43,700,'#fff',330);
 heart(211,126,29);text(v('iLikes'),231,138,33,500,'#fff',280);
 if(C.tFollow){rr(fx,62,fw,80,40,'#f80a35');
  line([[fx+31,102],[fx+59,102]],6,'#fff');line([[fx+45,88],[fx+45,116]],6,'#fff');
  text(v('iFollow'),fx+74,115,36,700,'#fff')}
 avatar('fAv',93,101,60);
 g.beginPath();g.arc(93,101,66,0,Math.PI*2);g.lineWidth=7;g.strokeStyle='#e0275a';g.stroke();
 rr(64,146,62,27,7,'#f52b5c');text('LIVE',95,167,21,700,'#fff',0,'center');

 var vw=Math.max(width(v('iView'),32,500)+44,108),R=1032,vx=R-vw;
 rr(vx-40,69,vw+40,70,35,GLASS);text(v('iView'),vx+vw/2+4,115,32,500,'#fff',200,'center');
 avatar('fV2',vx-34,104,41);avatar('fV1',vx-100,104,41);
 g.beginPath();g.arc(1102,104,29,0,Math.PI*2);g.lineWidth=6;g.strokeStyle='#fff';g.stroke();
 line([[1089,99],[1102,112],[1115,99]],6,'#fff');
 line([[1169,86],[1207,124]],6,'#fff');line([[1207,86],[1169,124]],6,'#fff');

 if(C.tRank){var rw=Math.min(width(v('iRank'),32,500),700);
  rr(35,194,rw+110,72,22,GLASS);
  g.beginPath();g.arc(81,222,13,Math.PI,0);g.lineWidth=6;g.strokeStyle='#ffc20e';g.stroke();
  rr(59,221,44,36,7,'#ffc20e');dot(72,232,3.5,'#7a5a00');dot(90,232,3.5,'#7a5a00');
  text(v('iRank'),119,242,32,500,'#fff',700)}
}

function chat(){
 var off=290;
 g.save();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=6;g.shadowOffsetY=2;
 var rows=[1,2,3].filter(function(n){return v('iC'+n+'n')||v('iC'+n+'t')});
 var y=1610+(3-rows.length)*119+off;
 rows.forEach(function(n){
  text(v('iC'+n+'n'),163,y-17,35,700,'#fff',900);
  text(v('iC'+n+'t'),163,y+34,34,400,'#fff',1060);
  g.save();g.shadowColor='transparent';avatar('fA'+n,87,y,47);g.restore();
  y+=119});
 if(v('iJoin')){var jy=1965+off;
  dot(85,jy,39,'rgba(110,110,110,.6)');
  g.fillStyle='#fff';dot(91,jy+4,15,'#fff');dot(71,jy+8,9,'#fff');
  [[78,-10,86,-1],[90,-15,92,-3],[103,-11,99,-1]].forEach(function(p){line([[p[0],jy+p[1]],[p[2],jy+p[3]]],8,'#fff')});
  text(v('iJoin'),163,jy+13,34,400,'rgba(255,255,255,.85)',1000)}
 g.restore();
}

function bottom(){
 var Y=2445;
 rr(178,2393,646,103,51,'rgba(125,125,125,.55)');
 text(v('iType'),215,Y+14,39,400,'rgba(255,255,255,.8)',500);
 dot(768,Y,36,'#d4d4d4');dot(756,Y-9,5.5,'#777');dot(780,Y-9,5.5,'#777');
 g.beginPath();g.arc(768,Y+3,18,0,Math.PI);g.fillStyle='#777';g.fill();
 [90,903,1038,1173].forEach(function(x){dot(x,Y,51,'rgba(125,125,125,.65)')});
 /* 쇼핑백 */
 rr(59,2421,62,60,12,'#ff8a00');
 g.beginPath();g.arc(90,2442,17,.15*Math.PI,.85*Math.PI);g.lineWidth=7;g.strokeStyle='#fff';g.stroke();
 var s=v('iShop'),bw=Math.max(s?width(s,34,600)+32:58,58);
 rr(110-bw/2,2372,bw,46,23,'#fff');text(s,110,2407,34,600,'#f0325c',150,'center');
 /* 코인 */
 dot(901,Y-4,39,'#ffb400');dot(901,Y-4,28,'#f59a00');
 dot(893,Y+9,10,'#fff');line([[902,Y+9],[902,Y-26],[908,Y-15],[918,Y-12]],8,'#fff');
 dot(924,2468,23,'#f5326b');text('%',924,2479,31,700,'#fff',0,'center');
 /* 선물 */
 rr(1008,2436,60,45,5,'#ff2457');rr(1002,2420,72,21,5,'#ff4a74');
 line([[1038,2420],[1038,2479]],7,'#fff');
 line([[1038,2419],[1022,2405],[1018,2417],[1038,2419],[1054,2405],[1058,2417],[1038,2419]],5,'#fff');
 /* 공유 */
 g.beginPath();g.moveTo(1180,2415);g.lineTo(1210,2443);g.lineTo(1180,2471);g.lineTo(1180,2456);
 g.bezierCurveTo(1163,2455,1150,2461,1140,2473);g.bezierCurveTo(1141,2447,1156,2432,1180,2430);g.closePath();g.fillStyle='#e8e8e8';g.fill();
}

function draw(){
 g.textBaseline='alphabetic';
 g.fillStyle=v('iColor');g.fillRect(0,0,W,H);
 if(img.fBg){cover(img.fBg,0,0,W,H);
  var sh=g.createLinearGradient(0,1400,0,H);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.55)');
  g.fillStyle=sh;g.fillRect(0,1400,W,H-1400)}
 header();chat();bottom();
}
function init(){
 S={};img={};
 for(var k in T){S[k]=T[k];$(k).value=T[k]}
 for(var t in C){C[t]=true;$(t).checked=true}
 FILES.forEach(function(f){$(f).value=''});
 draw();
}
Object.keys(T).forEach(function(k){$(k).addEventListener('input',function(){S[k]=this.value;draw()})});
Object.keys(C).forEach(function(k){$(k).addEventListener('change',function(){C[k]=this.checked;draw()})});
FILES.forEach(function(k){$(k).addEventListener('change',function(){
 var f=this.files[0];if(!f){delete img[k];draw();return}
 var r=new FileReader();r.onload=function(){var i=new Image();i.onload=function(){img[k]=i;draw()};i.src=r.result};r.readAsDataURL(f);
})});
$('reset').onclick=init;
$('save').onclick=function(){
 draw();var a=document.createElement('a');a.download='tiktok-live.png';a.href=cv.toDataURL('image/png');a.click();
};
init();
if(document.fonts){
 Promise.all([400,500,600,700,800].map(function(w){return document.fonts.load(w+' 40px Pretendard')})).then(draw,draw);
 document.fonts.ready.then(draw);
}
})();
