(function(){
var $=function(i){return document.getElementById(i)};
var cv=$('snap'),g=cv.getContext('2d');
/* 좌표는 282x545 기준, 4배 크기로 저장 */
var W=282,H=545,K=4;
var T={z1:'100',x1:'50',y1:'50',z2:'100',x2:'50',y2:'50',cEmpty:'#2b2c30'};
var C=['tDown','tEnd','tFace','tTool','tBar'];
var img={};

function v(k){return $(k).value}
function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
/* 아이콘: 흰 선 */
function path(d){g.stroke(new Path2D(d))}
function icon(cx,cy,fn){g.save();g.translate(cx,cy);g.strokeStyle=g.fillStyle='#fff';g.lineWidth=1.5;g.lineCap='round';g.lineJoin='round';fn();g.restore()}
function circle(x,y,r){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.stroke()}
function star(x,y,r){g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x,y,x+r,y);g.quadraticCurveTo(x,y,x,y+r);g.quadraticCurveTo(x,y,x-r,y);g.quadraticCurveTo(x,y,x,y-r);g.fill();g.lineWidth=.6;g.stroke()}

function tile(n,y){
 var x=5,w=272,h=247;
 g.save();rr(x,y,w,h,9);g.clip();
 g.fillStyle=v('cEmpty');g.fillRect(x,y,w,h);
 var im=img['f'+n];
 if(im){var k=Math.max(w/im.width,h/im.height)*v('z'+n)/100,sw=w/k,sh=h/k;
  g.drawImage(im,(im.width-sw)*v('x'+n)/100,(im.height-sh)*v('y'+n)/100,sw,sh,x,y,w,h)}
 g.restore();
}
function overlay(){
 g.save();g.shadowColor='rgba(0,0,0,.3)';g.shadowBlur=6;
 if($('tDown').checked)icon(23,28,function(){path('M-7 -3.5 L0 3.5 L7 -3.5')});
 if($('tFace').checked){
  icon(21,201,function(){path('M-8 8 L-8 -1 C-8 -6 -4.500 -9 0 -9 C4.500 -9 8.500 -5.500 8.500 -.5 C8.500 4.500 4.500 8 0 8 Z');path('M-5 0 L5.500 0 C5 6 -4.500 6 -5 0 Z');path('M-3.500 -3.500 h1.500 M2.500 -3.500 h1.500')});
  icon(21,237,function(){star(-3,-3,5);star(5.500,1,3.500);star(-1,6,3.500)})}
 if($('tTool').checked){
  icon(21,274,function(){path('M-8 8 L-6.500 3.500 L4 -7 Q6 -9 8 -7 Q10 -5 8 -3 L-3.500 6.500 Z');path('M2 -5 L6 -1');star(-5,-5,3);star(7,5,2.500)});
  icon(21,310,function(){circle(0,-3.500,5);circle(-3.500,2.500,5);circle(3.500,2.500,5)});
  icon(21,347,function(){path('M3 -7.500 H-5 Q-8 -7.500 -8 -4.500 V5 Q-8 8 -5 8 H4.500 Q7.500 8 7.500 5 V-2');path('M-7.500 6 L-2 .5 L5 7.500');circle(-3,-3,1.200);star(6,-6,3.500)})}
 g.restore();
 if($('tEnd').checked){rr(227,13,43,31,15.500);g.fillStyle='#ff0034';g.fill();
  g.fillStyle='#fff';g.fill(new Path2D('M239.500 31 C239 27.500 242 24 248.500 24 C255 24 258 27.500 257.500 31 C257.400 32.300 256.500 32.800 255.500 32.500 L253 31.800 C252 31.500 251.800 30.800 251.900 29.800 L252 28.500 C250 27.800 247 27.800 245 28.500 L245.100 29.800 C245.200 30.800 245 31.500 244 31.800 L241.500 32.500 C240.500 32.800 239.600 32.300 239.500 31 Z'))}
}
function bar(){
 if(!$('tBar').checked)return;
 var y=527;
 icon(21,y,function(){rr(-9,-6,13,12,3);g.stroke();path('M4 -2 L9 -5 V5 L4 2')});
 icon(81,y,function(){rr(-3.500,-9,7,12,3.500);g.stroke();path('M-7 -1 C-7 8 7 8 7 -1 M0 6 V9 M-3.500 9 H3.500')});
 icon(140,y,function(){path('M-5 3 H-6 Q-9 3 -9 0 V-6 Q-9 -9 -6 -9 H0 Q3 -9 3 -6 V-5');rr(-4,-4,13,13,3);g.stroke();g.beginPath();g.moveTo(.5,-.5);g.lineTo(6,2.500);g.lineTo(.5,5.500);g.closePath();g.fill();circle(-5,-5,1.200)});
 icon(200,y,function(){path('M-7.500 -2 C-6 -9 4 -10 7 -4 M7.500 -8.500 L7 -3.500 L2.500 -4.500');path('M7.500 2 C6 9 -4 10 -7 4 M-7.500 8.500 L-7 3.500 L-2.500 4.500')});
 icon(260,y,function(){circle(-2.500,-4,4);path('M-9 8 C-9 0 4 0 4 8 Z');path('M4 -7.500 C9 -8 10 -1 5 -.5 M6 2 C9 2.500 10 4.500 10 7 H7')});
}
function draw(){
 g.setTransform(K,0,0,K,0,0);
 g.fillStyle='#000';g.fillRect(0,0,W,H);
 tile(1,5);tile(2,261);overlay();bar();
}
function init(){
 img={};for(var k in T)$(k).value=T[k];
 C.forEach(function(k){$(k).checked=true});
 $('f1').value='';$('f2').value='';draw();
}
Object.keys(T).concat(C).forEach(function(k){$(k).addEventListener('input',draw);$(k).addEventListener('change',draw)});
['f1','f2'].forEach(function(k){$(k).addEventListener('change',function(){
 var f=this.files[0];if(!f){delete img[k];draw();return}
 var r=new FileReader();r.onload=function(){var i=new Image();i.onload=function(){img[k]=i;draw()};i.src=r.result};r.readAsDataURL(f);
})});
$('reset').onclick=init;
$('save').onclick=function(){draw();var a=document.createElement('a');a.download='instagram-videocall.png';a.href=cv.toDataURL('image/png');a.click()};
init();
})();
