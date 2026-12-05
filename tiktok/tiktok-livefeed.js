(function(){
var $=function(i){return document.getElementById(i)};
var cv=$('snap'),g=cv.getContext('2d');
var W=253,H=507,K=5;
var FONT='Pretendard,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
var T={iHost:'호스트',iN1:'이름',iN2:'이름',iNow:'LIVE 중',iTitle:'이름',iCap:'캡션 입력',iTap:'눌러서 LIVE 보기',iT1:'친구',iT2:'팔로잉',iT3:'추천',iB1:'홈',iB2:'샵',iB4:'메시지',iB5:'프로필',iBadge:'00+',
z1:'100',x1:'50',y1:'50',z2:'100',x2:'50',y2:'50',cEmpty:'#2a2b2f'};
var img={};
function v(k){return $(k).value}
function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function font(s,w){g.font=w+' '+s+'px '+FONT;if('letterSpacing' in g)g.letterSpacing=(-s*.02)+'px'}
function text(t,x,y,s,w,c,max,al){font(s,w);g.fillStyle=c;g.textAlign=al||'left';
 if(max&&g.measureText(t).width>max){var a=Array.from(t);while(a.length&&g.measureText(a.join('')+'…').width>max)a.pop();t=a.join('')+'…'}
 g.fillText(t,x,y);var m=g.measureText(t).width;g.textAlign='left';return m}
function ic(x,y,fn,c){g.save();g.translate(x,y);g.strokeStyle=g.fillStyle=c||'#fff';g.lineWidth=1.1;g.lineCap='round';g.lineJoin='round';fn();g.restore()}
function P(d){g.stroke(new Path2D(d))}
function card(n,x,w,border){
 var y=103,h=230;
 g.save();rr(x,y,w,h,3);g.clip();g.fillStyle=v('cEmpty');g.fillRect(x,y,w,h);
 var im=img['f'+n];
 if(im){var k=Math.max(w/im.width,h/im.height)*v('z'+n)/100,sw=w/k,sh=h/k;g.drawImage(im,(im.width-sw)*v('x'+n)/100,(im.height-sh)*v('y'+n)/100,sw,sh,x,y,w,h)}
 var s=g.createLinearGradient(0,y+h-45,0,y+h);s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,0,.4)');g.fillStyle=s;g.fillRect(x,y+h-45,w,45);
 g.restore();
 if(border){rr(x+.4,y+.4,w-.8,h-.8,3);g.lineWidth=.9;g.strokeStyle='#38b6dc';g.stroke()}
 text(v(n==1?'iN1':'iN2'),x+6,y+h-7,7,700,'#fff',w-12);
}
function draw(){
 g.setTransform(K,0,0,K,0,0);g.textBaseline='alphabetic';
 g.fillStyle='#000';g.fillRect(0,0,W,H);
 /* 상단 */
 ic(19,20,function(){rr(-7,-4.500,14,11,2.500);g.stroke();P('M-3.500 -8 L0 -4.500 L3.500 -8');text('LIVE',0,4.200,4.600,800,'#fff',0,'center')});
 text(v('iT1'),72,23,7.600,500,'#eee',0,'center');text(v('iT2'),123,23,7.600,500,'#eee',0,'center');
 var w3=text(v('iT3'),174,23,7.600,700,'#fff',0,'center');g.fillStyle='#fff';g.fillRect(174-w3/2,27,w3,.8);
 ic(234,20,function(){g.lineWidth=1.200;g.beginPath();g.arc(-1,-1,5.200,0,7);g.stroke();P('M3 3 L7 7')});
 /* 카드 */
 if($('tTwo').checked){card(1,0,126,false);card(2,127,126,true)}else card(1,0,253,false);
 var hw=(font(5.400,600),g.measureText(v('iHost')).width+9);
 if(v('iHost')){rr(4,110,hw,9,4.500);g.fillStyle='rgba(60,62,66,.8)';g.fill();text(v('iHost'),4+hw/2,116.600,5.400,600,'#fff',0,'center')}
 /* Tap */
 var tw=(font(8.200,700),g.measureText(v('iTap')).width),cx=126.500,s=cx-tw/2-5;
 g.fillStyle='rgba(255,255,255,.18)';g.fillRect(0,397,s-14,.6);g.fillRect(s+tw+22,397,W,.6);
 [[0,4],[3,7],[6,5]].forEach(function(b,i){g.fillStyle='#fff';g.fillRect(s-12+i*3.200,397-b[1]/2-1.500,1.500,b[1]+3)});
 text(v('iTap'),s+4,400.200,8.200,700,'#fff');
 /* 하단 정보 */
 var nw=(font(5.800,700),g.measureText(v('iNow')).width+9);
 rr(8,422,nw,9.500,1.200);g.fillStyle='#fe2c55';g.fill();text(v('iNow'),8+nw/2,428.800,5.800,600,'#fff',0,'center');
 text(v('iTitle'),8,445,9,800,'#fff',237);text(v('iCap'),8,457.500,9,400,'#fff',237);
 /* 메뉴 */
 var Y=488;
 ic(25,Y,function(){g.beginPath();g.moveTo(0,-7);g.lineTo(-8,-.5);g.lineTo(-6,-.5);g.lineTo(-6,6);g.lineTo(-2,6);g.lineTo(-2,2);g.lineTo(2,2);g.lineTo(2,6);g.lineTo(6,6);g.lineTo(6,-.5);g.lineTo(8,-.5);g.closePath();g.fill()});
 ic(76,Y,function(){g.strokeStyle='#ccc';g.beginPath();g.moveTo(-6,-3);g.lineTo(6,-3);g.lineTo(7,7);g.lineTo(-7,7);g.closePath();g.stroke();P('M-3 -3 V-5 A3 3 0 0 1 3 -5 V-3')});
 g.beginPath();g.arc(82,483,1.800,0,7);g.fillStyle='#fe2c55';g.fill();
 rr(181-22+17,Y-8,0,0,0);
 /* + 버튼 */
 rr(117,Y-8,19,15,4);g.fillStyle='#2de2e6';g.fill();rr(124,Y-8,19,15,4);g.fillStyle='#fe2c55';g.fill();
 rr(120,Y-8,19,15,4);g.fillStyle='#fff';g.fill();g.strokeStyle='#000';g.lineWidth=1.600;g.beginPath();g.moveTo(126,Y-.5);g.lineTo(133,Y-.5);g.moveTo(129.500,Y-4);g.lineTo(129.500,Y+3);g.stroke();
 ic(177,Y,function(){g.strokeStyle='#ccc';g.beginPath();g.moveTo(-6,-6);g.lineTo(6,-6);g.lineTo(6,3);g.lineTo(0,3);g.lineTo(-3,6.500);g.lineTo(-3,3);g.lineTo(-6,3);g.closePath();g.stroke()});
 var bw=(font(5.400,700),Math.max(g.measureText(v('iBadge')).width+7,10));
 if(v('iBadge')){rr(182,Y-12,bw,8,4);g.fillStyle='#fe2c55';g.fill();text(v('iBadge'),182+bw/2,Y-6,5.400,700,'#fff',0,'center')}
 ic(228,Y,function(){g.strokeStyle='#ccc';g.beginPath();g.arc(0,-3,3.200,0,7);g.stroke();P('M-6.500 7 C-6.500 1 6.500 1 6.500 7 Z')});
 [[25,'iB1','#fff',700],[76,'iB2','#ccc',500],[177,'iB4','#ccc',500],[228,'iB5','#ccc',500]].forEach(function(b){text(v(b[1]),b[0],500,5.400,b[3],b[2],40,'center')});
}
function init(){img={};for(var k in T)$(k).value=T[k];$('tTwo').checked=false;$('f1').value='';$('f2').value='';draw()}
Object.keys(T).concat(['tTwo']).forEach(function(k){$(k).addEventListener('input',draw);$(k).addEventListener('change',draw)});
['f1','f2'].forEach(function(k){$(k).addEventListener('change',function(){
 var f=this.files[0];if(!f){delete img[k];draw();return}
 var r=new FileReader();r.onload=function(){var i=new Image();i.onload=function(){img[k]=i;draw()};i.src=r.result};r.readAsDataURL(f)})});
$('reset').onclick=init;
$('save').onclick=function(){draw();var a=document.createElement('a');a.download='tiktok-livefeed.png';a.href=cv.toDataURL('image/png');a.click()};
init();
if(document.fonts){Promise.all([400,500,600,700,800].map(function(w){return document.fonts.load(w+' 40px Pretendard')})).then(draw,draw);document.fonts.ready.then(draw)}
})();
