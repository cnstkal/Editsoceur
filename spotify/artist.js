(function(){
var $=function(i){return document.getElementById(i)};
var cv=$('snap'),g=cv.getContext('2d');
/* 좌표는 334x724 기준, 4배 크기로 저장 */
var W=334,H=724,K=4;
var FONT='Pretendard,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
var T={iName:'아티스트 이름',iListen:'월간 청취자 1,770만 명',iFollow:'팔로우',iTab1:'음악',iTab2:'클립',iPop:'인기',iHead:'#5b5e66',iTone:'#4a3842'};
for(var n=1;n<=6;n++){T['iS'+n]='노래 제목';T['iP'+n]='8,812,740'}
var FILES=['fHead','fSmall','fA1','fA2','fA3','fA4','fA5','fA6'];
var S={},img={};

function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function dot(x,y,r,c){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=c;g.fill()}
function line(p,w,c){g.beginPath();p.forEach(function(q,i){g[i?'lineTo':'moveTo'](q[0],q[1])});g.lineWidth=w;g.strokeStyle=c;g.lineCap='round';g.lineJoin='round';g.stroke()}
function font(s,w){g.font=w+' '+s+'px '+FONT;if('letterSpacing' in g)g.letterSpacing=(-s*.01)+'px'}
function fit(t,max){if(g.measureText(t).width<=max)return t;var a=Array.from(t);while(a.length&&g.measureText(a.join('')+'…').width>max)a.pop();return a.join('')+'…'}
function text(t,x,y,s,w,c,max){font(s,w);g.fillStyle=c;t=max?fit(t,max):t;g.fillText(t,x,y);return g.measureText(t).width}
function cover(im,x,y,w,h){var k=Math.max(w/im.width,h/im.height),sw=w/k,sh=h/k;g.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,x,y,w,h)}
function art(key,x,y,w,h,r){g.save();rr(x,y,w,h,r);g.clip();
 if(img[key])cover(img[key],x,y,w,h);else{g.fillStyle='#34353a';g.fillRect(x,y,w,h);
  var cx=x+w/2,cy=y+h/2,u=w/41;dot(cx-5*u,cy+7*u,4*u,'#80828a');line([[cx-2*u,cy+7*u],[cx-2*u,cy-9*u],[cx+8*u,cy-6*u]],2*u,'#80828a')}
 g.restore()}
function dots(x,y,c){[-6,0,6].forEach(function(d){dot(x,y+d,1.7,c)})}

function header(){
 g.fillStyle=S.iHead;g.fillRect(0,0,W,231);
 if(img.fHead){cover(img.fHead,0,0,W,231);
  var s=g.createLinearGradient(0,150,0,231);s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=s;g.fillRect(0,150,W,81)}
 dot(33,42,20.5,'rgba(0,0,0,.5)');
 line([[42,42],[25,42]],1.8,'#fff');line([[32,35],[25,42],[32,49]],1.8,'#fff');
 var size=48;font(size,800);while(size>24&&g.measureText(S.iName).width>308){size-=2;font(size,800)}
 text(S.iName,13,216,size,800,'#fff',308);
}
function controls(){
 var gr=g.createLinearGradient(0,231,0,310);gr.addColorStop(0,S.iTone);gr.addColorStop(1,'#121212');
 g.fillStyle=gr;g.fillRect(0,231,W,80);
 text(S.iListen,12,256,11.5,500,'#e4e4e4',300);
 art('fSmall',15,268,23,30,3);rr(14,267,26,32,5);g.lineWidth=1.6;g.strokeStyle='#8d8d90';g.stroke();
 var bw=Math.min(Math.max(55,(font(12.5,600),g.measureText(S.iFollow).width+22)),150);
 rr(62,271,bw,25,3);g.lineWidth=1;g.strokeStyle='#8b8b8e';g.stroke();
 g.textAlign='center';text(S.iFollow,62+bw/2,288,12.5,600,'#fff',bw-8);g.textAlign='left';
 dots(62+bw+34,283,'#a7a7a7');
 /* 셔플 */
 g.beginPath();g.moveTo(251,276);g.lineTo(254,276);g.bezierCurveTo(260,276,260,288,267,288);g.lineTo(268,288);
 g.moveTo(251,288);g.lineTo(254,288);g.bezierCurveTo(260,288,260,276,267,276);g.lineTo(268,276);g.lineWidth=1.7;g.strokeStyle='#b3b3b3';g.stroke();
 line([[265,272.500],[269,276],[265,279.500]],1.7,'#b3b3b3');line([[265,284.500],[269,288],[265,291.500]],1.7,'#b3b3b3');
 dot(303,281,20.500,'#1ed760');
 g.beginPath();g.moveTo(297,273);g.lineTo(311,281);g.lineTo(297,289);g.closePath();g.fillStyle='#000';g.fill();
}
function songs(){
 var w1=text(S.iTab1,14,328,13,700,'#fff',90);
 text(S.iTab2,14+w1+23,328,13,600,'#fff',90);
 g.fillStyle='#1ed760';g.fillRect(14,343,w1,2.500);
 text(S.iPop,14,380,15,800,'#fff',300);
 for(var i=0;i<6;i++){
  var n=i+1,y=399+i*54;
  g.textAlign='center';text(String(n),21,y+25,11.500,500,'#d0d0d0');g.textAlign='left';
  art('fA'+n,41,y,41,41,0);
  text(S['iS'+n],92,y+17,13.500,700,'#fff',200);
  text(S['iP'+n],92,y+34,11.500,500,'#d6d6d6',200);
  dots(317,y+19,'#e0e0e0');
 }
 /* 아래로 갈수록 어두워짐 */
 var f=g.createLinearGradient(0,648,0,H);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(.35,'rgba(0,0,0,.55)');f.addColorStop(1,'#000');
 g.fillStyle=f;g.fillRect(0,648,W,H-648);
}
function draw(){
 g.setTransform(K,0,0,K,0,0);g.textBaseline='alphabetic';g.textAlign='left';
 g.fillStyle='#121212';g.fillRect(0,0,W,H);
 header();controls();songs();
}
function init(){
 img={};for(var k in T){S[k]=T[k];$(k).value=T[k]}
 FILES.forEach(function(f){$(f).value=''});draw();
}
Object.keys(T).forEach(function(k){$(k).addEventListener('input',function(){S[k]=this.value;draw()})});
FILES.forEach(function(k){$(k).addEventListener('change',function(){
 var f=this.files[0];if(!f){delete img[k];draw();return}
 var r=new FileReader();r.onload=function(){var i=new Image();i.onload=function(){img[k]=i;draw()};i.src=r.result};r.readAsDataURL(f);
})});
$('reset').onclick=init;
$('save').onclick=function(){draw();var a=document.createElement('a');a.download='spotify-artist.png';a.href=cv.toDataURL('image/png');a.click()};
init();
if(document.fonts){
 Promise.all([500,600,700,800].map(function(w){return document.fonts.load(w+' 40px Pretendard')})).then(draw,draw);
 document.fonts.ready.then(draw);
}
})();
