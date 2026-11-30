(function(){
var $=function(i){return document.getElementById(i)},ov=$('ov'),
P=[['무반주 랩 미션',''],['[본선] 제이통 X 허키','나우아임영 & Royal 44 〈KISS KISS KISS〉'],['[세미파이널] 제이통 X 허키','나우아임영 〈Animal〉']];
function cur(){return AM?$('ov3'):$('md').value==='1'?$('ov2'):ov}
function fit(){var st=$('st'),o=cur(),k=Math.min(AM?4:1,(st.clientWidth-24)/o.offsetWidth);$('fit').style.transform='scale('+k+')';st.style.minHeight=cur()===$('ov2')?'0px':'';st.style.height=o.offsetHeight*k+24+'px'}
function stk(el,on,w){if(!on||!(w>0)){el.style.textShadow='none';return}var r=w*.012,s=[];for(var i=0;i<8;i++){var t=i*Math.PI/4;s.push((Math.cos(t)*r).toFixed(3)+'em '+(Math.sin(t)*r).toFixed(3)+'em 0 #000')}el.style.textShadow=s.join(',')}
function render(){
// 좌표는 방송 원본 캡처의 픽셀 기준 (로고 폭 156.7px = 20em)
var t=+$('ty').value,f=$('fs').value/100,op=$('op').value/100,px=16,U=20/156.7,
X=function(x){return .5+(x-6.3)*U},Y=function(y){return .5+(y-19.7)*U};
ov.className='ov';ov.style.fontSize=px+'px';
var a=$('x1'),b=$('x2'),mw=0,hs=$('bh').value/100,d=(hs-1)*17,T=function(y){return +(y-d).toFixed(2)},L=function(y){return +(y+d).toFixed(2)};
a.textContent=$('t1').value;b.textContent=t?$('t2').value:'';
a.style.color=$('c1').value;b.style.color=$('c2').value;stk(a,$('sk1').checked,+$('sw1').value);stk(b,$('sk1').checked,+$('sw1').value);b.style.display=t?'':'none';
[[a,t?10*Math.min(1,hs):19.05*Math.min(1,hs+.1)],[b,10*Math.min(1,hs)]].forEach(function(q){q[0].style.fontSize=q[1]*U*f+'em';if(q[0].style.display!=='none')mw=Math.max(mw,q[0].offsetWidth/px/U)});
var R=Math.max(215,180.5+mw+22+($('bw').value-46.7)*3);
var tw=R-202.5,tx=$('tx');
[a,b].forEach(function(e){var s=parseFloat(e.style.fontSize);while(e.offsetWidth>(tw+14)*U*px&&s>.4){s-=.03;e.style.fontSize=s+'em'}});
tx.style.left=X(180.5-20)+ +$('tp').value+'em';tx.style.width=(tw+40)*U+'em';
tx.style.top=Y(T(35))+'em';tx.style.height=(25+2*d)*U+'em';tx.style.right=tx.style.bottom='auto';
var W=R+4,w=W*U,h=80*U,bs=$('bs');
bs.style.left=X(0)+'em';bs.style.top=Y(0)+'em';bs.style.width=w+'em';bs.style.height=h+'em';
function G(id,x1,y1,x2,y2,st){return '<linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'">'+st.map(function(s){return '<stop offset="'+s[0]+'" stop-color="'+s[1]+'" stop-opacity="'+(s[2]===undefined?1:s[2])+'"/>'}).join('')+'</linearGradient>'}
function P(p,fill,ex){return '<polygon points="'+p+'" fill="'+fill+'" '+(ex||'')+'/>'}
var at=function(x){return (x-150)/(R-150)},B=R-15.5;
bs.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="'+W*12+'" height="960" viewBox="0 0 '+W+' 80" preserveAspectRatio="none"><defs>'
+G('smm-t',150,0,R,0,[[0,'#050101'],[at(170),'#0b0501'],[at(183),'#a96c00'],[at(197),'#ff8c00'],[at(209),'#ff9430'],[at(228),'#f4581a'],[at(256),'#d23826'],[1,'#c42c1f']])
+G('smm-b',150,0,B,0,[[0,'#c9301c'],[at(165)*(R-150)/(B-150),'#f2703f'],[.3,'#ff9a58'],[.55,'#ffd17b'],[.8,'#ffcf70'],[1,'#ffe6b0']])
+G('smm-r',R,T(30),B,L(64),[[0,'#d8461f'],[.5,'#f08a2a'],[1,'#ffcf70']])
+'</defs>'
// 본체(입체 효과 없이 평면)
+P('140,'+T(30)+' '+(R-.2)+','+T(30)+' '+B+','+L(64)+' 140,'+L(64),'#1c1c22','fill-opacity="'+op+'"')
// 윗선(왼쪽이 두껍고 207px에서 꺾임)
+P('140,'+T(29.8)+' '+(R-.1)+','+T(29.8)+' '+(R-1.4)+','+T(32.5)+' 208.2,'+T(32.5)+' 206,'+T(34.4)+' 140,'+T(34.4),'url(#smm-t)')
// 아랫선
+P('140,'+L(61.5)+' '+(B+1.1)+','+L(61.5)+' '+(B-.2)+','+L(63.9)+' 140,'+L(63.9),'url(#smm-b)')
// 오른쪽 사선(얇게)
+'<line x1="'+(R-.5)+'" y1="'+T(30.2)+'" x2="'+(B-.1)+'" y2="'+L(63.7)+'" stroke="url(#smm-r)" stroke-width=".7"/>'
+'</svg>';
var s=bs.firstChild;s.style.width=w+'em';s.style.height=h+'em';
ov.style.width=X(R)+.8+'em';ov.style.height=.5+85.5*U+.5+'em';
$('st').className='smm-st b-chk';
fit();
}
[].forEach.call(document.querySelectorAll('.editor input,.editor select'),function(e){e.oninput=e.onchange=render});
$('ty').onchange=function(){var p=P[this.value];$('t1').value=p[0];$('t2').value=p[1];render()};
$('reset').onclick=function(){location.reload()};
$('savePng').onclick=function(){
if(AM){savePngA();return}
var w=document.createElement('div'),c=cur().cloneNode(true);
w.style.cssText='position:fixed;left:-99999px;top:0';c.removeAttribute('id');w.appendChild(c);document.body.appendChild(w);
html2canvas(c,{backgroundColor:null,scale:6,useCORS:true}).then(function(cv){w.remove();cv.toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);var n=new Date(),p=function(x){return String(x).padStart(2,'0')};a.download='showmethemoney_'+($('md').value==='1'?'subtitle':'title')+'_'+n.getFullYear()+p(n.getMonth()+1)+p(n.getDate())+'_'+p(n.getHours())+p(n.getMinutes())+p(n.getSeconds())+'.png';a.click()})},function(){w.remove()});
};
(function(){var ed=document.querySelector('.editor'),g=[].slice.call(ed.querySelectorAll('.ps-pn')),bar=document.createElement('div');bar.className='ps-seg';
g.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=p.getAttribute('data-t');if(!i)b.className='on';else p.hidden=true;
b.onclick=function(){g.forEach(function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i)})};bar.appendChild(b)});
ed.parentNode.insertBefore(bar,ed)})();
function r2(){
// 좌표는 방송 원본 캡처의 픽셀 기준 (20px = 1em)
var U=.05,H=Math.round(69*$('h2').value/100),Wm=+$('w2').value,Nm=+$('nw').value,W=Wm/U,N=Nm/U,op=$('o2').value/100,m=$('md').value==='1',o2=$('ov2');
['n1','d1','fs2','w2','nw','o2','sk2','sw2'].forEach(function(id){$(id).closest('label').style.display=m?'':'none'});
ov.style.position=m?'absolute':'';ov.style.left=ov.style.top=m?'0':'';ov.style.visibility=m?'hidden':'';o2.style.visibility=m?'':'hidden';
o2.style.fontSize=16+'px';
$('bn2').style.width=Wm+'em';$('bn2').style.height=(H+1)*U+'em';
function G(id,x1,y1,x2,y2,st){return '<linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'">'+st.map(function(s){return '<stop offset="'+s[0]+'" stop-color="'+s[1]+'"/>'}).join('')+'</linearGradient>'}
function P(p,fill,ex){return '<polygon points="'+p+'" fill="'+fill+'" '+(ex||'')+'/>'}
var a=N+42,B=W-50,S=function(x,y){return +(x-40*y/H).toFixed(2)};
$('bs2').innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="'+W*5+'" height="'+(H+1)*5+'" viewBox="0 0 '+W+' '+(H+1)+'" preserveAspectRatio="none"><defs>'
+G('smm-st',a-10,0,W,0,[[0,'#7d4a10'],[.09,'#b56b0f'],[.27,'#ff8010'],[.46,'#ff4104'],[.65,'#f30208'],[.8,'#b50a10'],[.91,'#55120f'],[1,'#8a1214']])
+G('smm-sb',N,0,B,0,[[0,'#d50607'],[.13,'#f4130d'],[.31,'#f33900'],[.51,'#fe6b0a'],[.7,'#f2920c'],[.85,'#a0660c'],[1,'#38280e']])
+G('smm-sr',W,1,B,H,[[0,'#d51412'],[.4,'#c2180f'],[.62,'#ff9d2a'],[.76,'#7a2a0c'],[1,'#e0150c']])
+G('smm-nl',40,0,0,H-3,[[0,'#ff9a14'],[.35,'#e8700c'],[.62,'#6a3a08'],[1,'#1c1004']])
+G('smm-nr',N+42,0,N,H-1,[[0,'#ffa81c'],[.28,'#d8600e'],[.52,'#c0141a'],[1,'#240507']])
+G('smm-nt',120,0,a,0,[[0,'#a80810'],[.22,'#fb0610'],[.65,'#b50a10'],[1,'#3c0c0c']])
+G('smm-nb',0,0,79,0,[[0,'#c77a0a'],[.55,'#ff9c12'],[1,'#f0600c']])
+'<clipPath id="smm-clip"><polygon points="0,0 '+W+',0 '+B+','+H+' 0,'+H+'"/></clipPath>'
+'</defs><g clip-path="url(#smm-clip)">'
// 대사칸
+P((N+34)+',2 '+(W-1)+',2 '+(B-1)+','+(H-1)+' '+(N-4)+','+(H-1),'#0d0b0e','fill-opacity="'+op*.77+'"')
+P((a-4)+',0 '+(W-.2)+',0 '+S(W-.2,4)+',4 '+S(a-4,4)+',4','url(#smm-st)')
+P(S(a-1,H-4)+','+(H-4)+' '+S(W-.2,H-4)+','+(H-4)+' '+B+','+H+' '+(N-4)+','+H,'url(#smm-sb)')
+'<line x1="'+(W-2)+'" y1="1.8" x2="'+(B-.6)+'" y2="'+(H-1)+'" stroke="url(#smm-sr)" stroke-width="2.8"/>'
// 이름칸(바깥은 직선, 선이 안쪽으로 꺾여 들어감: 위는 오른쪽 빨강, 아래는 왼쪽 주황)
+P('40,0 '+a+',0 '+N+','+H+' 0,'+H,'#0c0b0c','fill-opacity="'+Math.min(1,op+.13)+'"')
+P('120,0 '+a+',0 '+S(a,5.4)+',5.4 126,5.4 120,1.6','url(#smm-nt)')
+P('40,0 121,0 121,1.6 '+S(40,1.6)+',1.6','#b9660c')
+P(S(40,H-3.8)+','+(H-3.8)+' 73,'+(H-3.8)+' 78.5,'+H+' 0,'+H,'url(#smm-nb)')
+P('40,0 45,0 5,'+H+' 0,'+H,'url(#smm-nl)')
+P((a-4)+',0 '+a+',0 '+N+','+H+' '+(N-4)+','+H,'url(#smm-nr)')
+'</g></svg>';
var s=$('bs2').firstChild;s.style.width=Wm+'em';s.style.height=(H+1)*U+'em';
var nm=$('nm'),dl=$('dl');
nm.style.left=20*U+'em';nm.style.width=Nm+'em';dl.style.left=Nm+'em';dl.style.width=Wm-Nm+'em';
$('y1').textContent=$('n1').value;$('y2').textContent=$('d1').value;stk($('y1'),$('sk2').checked,+$('sw2').value);stk($('y2'),$('sk2').checked,+$('sw2').value);
[[$('y1'),nm,Nm-2,1.9],[$('y2'),dl,Wm-Nm-5,2]].forEach(function(x){var k=$('fs2').value/100;x[0].style.fontSize=x[3]*k+'em';while(x[0].offsetWidth>x[2]*16&&k>.3){k-=.03;x[0].style.fontSize=x[3]*k+'em'}});
fit();
}
[].forEach.call(document.querySelectorAll('#md,#n1,#d1,#fs2,#w2,#h2,#nw,#o2,#sk2,#sw2'),function(e){var f=e.oninput;e.oninput=e.onchange=function(){if(f)f();r2()}});
/* ===== 결승 순위 애니메이션 모드 ===== */
var stl=document.createElement('style');stl.textContent="#ov3{display:none;position:relative;width:660px;height:190px}#cv{display:block;width:660px;height:190px}\n.am #ov3{display:block}.am .ov{visibility:hidden!important;position:absolute!important;left:0;top:0}\n.am-b{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.am-b button,.fb{border:0;border-radius:8px;padding:8px 10px;font:inherit;font-size:13px;background:#eef0f4;color:#111;cursor:pointer}\n.ait{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:8px;margin:6px 0;border-radius:10px;background:#f4f5f8}.ait input:not([type=checkbox]):not([type=file]){width:100%;min-width:0}.ait>span:first-child,.ait>input[type=file],.ait>span:last-child{grid-column:span 2}\n";stl.textContent+="#amd{position:fixed;inset:0;background:rgba(0,0,0,.65);display:none;align-items:center;justify-content:center;z-index:99}#amd.on{display:flex}.amb{background:#fff;border-radius:28px;padding:16px;width:min(960px,94vw);box-sizing:border-box}#amS{border-radius:18px;overflow:hidden;padding:24px 0}#amS.g{background:#00ff00}#amS.t{background:repeating-conic-gradient(#e3e5ea 0 25%,#fff 0 50%) 0 0/20px 20px}#amC{width:100%;height:auto;display:block}.amr{display:flex;gap:8px;margin-top:10px}.amr button{flex:1;border:0;border-radius:12px;padding:12px;font:inherit;font-size:13px;font-weight:700;background:#f1f2f5;color:#111;cursor:pointer}.amr button.on{background:#fde6ee;color:#e8457c;outline:2px solid #e8457c}.amr .pk{background:#e8457c;color:#fff}#amI{text-align:center;font-size:12px;color:#555;margin:8px 0 0}\n.ps-acts{grid-template-columns:1fr 1fr}#aMode,#savePng{grid-column:auto}#aPrev{order:-2}#aMode{order:-1}\n";document.head.appendChild(stl);
var AM=0,AK='smmGF',cv=$('cv'),cx=cv.getContext('2d'),oc=document.createElement('canvas'),ox=oc.getContext('2d'),CW=660,CH=190,IMC={},X=cx,tt=0,pl=0,lt0=0,xb=0,
PH='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#2a2a30"/><circle cx="50" cy="38" r="18" fill="#777"/><path d="M12 100q4-32 38-32t38 32z" fill="#555"/></svg>'),
AD={t:{hold:2200,spd:1,pd:250,td:500,wipe:700},bg:'t',d:[{n:'나우아임영',r:4,id:'#0011',lb:'(유료 100원)',m:0,img:''},{n:'김하온',r:5,id:'#0011',lb:'(유료 100원)',m:1,img:''},{n:'메이슨홈',r:1,id:'#0011',lb:'(유료 100원)',m:0,img:''}]},
BX=36,BY=70,BW=588,BH=107.5,IX=BX,IY=BY,IW=BW,IH=BH,POP=40,AF='Pretendard,sans-serif';
oc.width=CW;oc.height=CH;
AD.t.bh=130;AD.t.bw=0;AD.font='Pretendard';
try{var s0=JSON.parse(localStorage.getItem(AK));if(s0&&s0.d&&s0.d.length)AD=s0;AD.t.bh=AD.t.bh||130;AD.t.bw=AD.t.bw||0;AD.font=AD.font||'Pretendard'}catch(e){}
function E(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
function im(s){s=s||PH;var m=IMC[s];if(!m){m=IMC[s]=new Image();m.onload=function(){if(!pl&&!xb)drw()};m.src=s}return m}
function tl(){var t=AD.t,k=1/t.spd,w=t.wipe*k,s=0,a=[];AD.d.forEach(function(c,j){var T=Math.max(1.6*w,w*.5+t.pd*k+(t.td+c.n.length*90)*k+.4*w);a.push({s:s,T:T,w:w,k:k,c:c,p:j?AD.d[j-1]:null,c0:w*.5+t.pd*k});s+=T+t.hold});a.end=s;return a}
function poly(x,y,w,h,a,b){X.beginPath();X.moveTo(x+w*a,y);X.lineTo(x+w,y);X.lineTo(x+w*b,y+h);X.lineTo(x,y+h);X.closePath()}
function banner(){var s=L.s,xr=L.xr,P=[[152,372],[152,255],[282,117],[xr,117],[xr,225],[xr-134,372]],g;
X.save();X.translate(BX-152*s,BY-117*s);X.scale(s,s);X.beginPath();P.forEach(function(p,i){i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1])});X.closePath();
g=X.createLinearGradient(152,0,xr,0);g.addColorStop(0,'#35353b');g.addColorStop(.3,'#1c1c1f');g.addColorStop(1,'#161618');X.fillStyle=g;X.fill();X.restore()}
function bord(){var s=L.s,xr=L.xr,P=[[152,372],[152,255],[282,117],[xr,117],[xr,225],[xr-134,372]];X.save();X.translate(BX-152*s,BY-117*s);X.scale(s,s);
// 테두리를 배너 윤곽선 위에 정확히 올리고, 바깥쪽 절반은 클립으로 잘라냄 → 두께가 윤곽과 딱 맞음
X.beginPath();P.forEach(function(p,i){i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1])});X.closePath();X.clip();
var ln=function(x1,y1,x2,y2,w,c1,c2){var q=X.createLinearGradient(x1,y1,x2,y2);q.addColorStop(0,c1);q.addColorStop(1,c2);X.strokeStyle=q;X.lineWidth=2*w;X.beginPath();X.moveTo(x1,y1);X.lineTo(x2,y2);X.stroke()};
ln(152,372,152,255,14,'#e8341a','#ffa860');
ln(152,255,282,117,5,'#e8a870','#8c8782');
ln(282,117,xr,117,3,'#7d7a77','#6a6865');
ln(xr,117,xr,225,18,'#ffa040','#e02a18');
ln(xr,225,xr-134,372,6,'#e63a20','#ff9a3a');
ln(xr-134,372,152,372,3,'#8c8884','#a09a94');
X.restore()}
var L={};
function FF(){return(AD.font&&AD.font!=='Pretendard'?"'"+AD.font+"',":'')+'Pretendard,sans-serif'}
function fnt(px){return(AD.font&&AD.font!=='Pretendard'?'400':'800')+' '+px+'px '+FF()}
function lay(){var h=AD.t.bh||130,s=h/255,g=document.createElement('canvas').getContext('2d'),m1=0,m2=0,xr,mc=$('amC');
if('letterSpacing'in g)g.letterSpacing='-2px';
AD.d.forEach(function(c){g.font=fnt(100);var rw=g.measureText(String(c.r)).width,wi;m1=Math.max(m1,580+rw+27+g.measureText(c.n).width);g.font=fnt(80);wi=g.measureText(c.id).width;g.font=fnt(54);m2=Math.max(m2,628+wi+16+g.measureText(c.lb).width)});
xr=Math.max(m1+127,m2+72,760)+(AD.t.bw||0)/s;
L={s:s,xr:xr};BH=h;BW=(xr-152)*s;POP=59*s;BX=30;BY=30+POP;CW=Math.round(BW+60);CH=Math.round(BY+BH+30);
if(cv.width!==CW||cv.height!==CH){cv.width=CW;cv.height=CH;mc.width=CW;mc.height=CH;oc.width=CW;oc.height=CH}
cv.style.width=CW+'px';cv.style.height=CH+'px';$('ov3').style.width=CW+'px';$('ov3').style.height=CH+'px';fit()}
function chr(s,x,y,j0,nf,B){var i,a;for(i=0;i<s.length;i++){a=nf(j0+i);if(a<=0)continue;X.save();B(a);X.globalAlpha=a;X.fillText(s[i],x+X.measureText(s.slice(0,i)).width,y+(1-a)*14);X.restore()}return X.measureText(s).width}
function ct(c,aP,aR,nf,lf){
var s=L.s,B=function(a){if('filter'in X)X.filter=a<1?'blur('+((1-a)*7).toFixed(1)+'px)':'none'},m,r,sw,sh,rw,w,g,tx=BX-152*s,ty=BY-117*s;
if(aP>0){ox.setTransform(1,0,0,1,0,0);ox.globalCompositeOperation='source-over';ox.clearRect(0,0,CW,CH);ox.save();ox.translate(tx,ty);ox.scale(s,s);ox.beginPath();ox.moveTo(152,372);ox.lineTo(152,255);ox.lineTo(339,58);ox.lineTo(560,58);ox.lineTo(560,372);ox.closePath();ox.clip();
m=im(c.img);r=Math.max(408/m.width,314/m.height);sw=408/r;sh=314/r;if(m.width)ox.drawImage(m,(m.width-sw)/2,0,sw,sh,152,58,408,314);ox.restore();
ox.globalCompositeOperation='destination-in';g=ox.createLinearGradient(tx+400*s,0,tx+560*s,0);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');ox.fillStyle=g;ox.fillRect(0,0,CW,CH);ox.globalCompositeOperation='source-over';
X.save();B(aP);X.globalAlpha=aP;X.drawImage(oc,0,0);X.restore()}
X.save();X.translate(tx,ty);X.scale(s,s);X.textBaseline='middle';if('letterSpacing'in X)X.letterSpacing='-2px';
X.font=fnt(80);X.fillStyle='#fff';w=chr(c.id,628,175,0,lf,B);X.font=fnt(54);X.fillStyle='#ee5a1c';chr(c.lb,628+w+16,187,c.id.length,lf,B);
X.font=fnt(100);rw=X.measureText(String(c.r)).width;
if(aR>0){X.save();B(aR);X.globalAlpha=aR;var sc=1+.6*(1-aR);X.translate(580+rw/2,297);X.scale(sc,sc);X.fillStyle='#ee5a1c';X.fillText(String(c.r),-rw/2,0);X.restore()}
X.fillStyle='#f6f6f6';chr(c.n,580+rw+27,297,0,nf,B);
if('filter'in X)X.filter='none';X.restore()}
function wipe(p){if(p<=0||p>=1)return;var a=Math.min(1,Math.sin(p*Math.PI)*1.6)*.85,yc=BY+(-.3+p*1.6)*BH,sw=CW*.1,x,cl=['#ff2fa8','#b4179e','#ff7ad0','#e01a8a'],wd=[.3,.2,.3,.2],i,g;
ox.globalCompositeOperation='source-over';ox.clearRect(0,0,CW,CH);for(x=0,i=0;x<CW;i=(i+1)%4){ox.fillStyle=cl[i];ox.fillRect(x,0,sw*wd[i]*1.7+1,CH);x+=sw*wd[i]*1.7}
ox.globalCompositeOperation='destination-in';g=ox.createLinearGradient(0,yc-.5*BH,0,yc+.5*BH);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'#000');g.addColorStop(1,'rgba(0,0,0,0)');ox.fillStyle=g;ox.fillRect(0,0,CW,CH);
X.save();poly(BX,BY,BW,BH,.11,.97);X.clip();X.globalAlpha=a;X.drawImage(oc,0,0);X.restore()}
function frame(g,t,bg){X=g;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,CW,CH);if(bg){g.fillStyle=bg;g.fillRect(0,0,CW,CH)}
var S=tl(),q=S[0],u,w,k,T=AD.t,v,a;S.forEach(function(r){if(t>=r.s)q=r});u=t-q.s;w=q.w;k=q.k;banner();
if(u<q.c0){if(q.p){a=1-E(u/(w*.5));ct(q.p,a,a,function(){return a},function(){return a})}}
else{v=u-q.c0;ct(q.c,E(v/(w*.7)),E((v-T.td*k)/(w*.5)),function(j){return E((v-(T.td+j*90)*k)/(w*.4))},function(j){return E((v-(T.td*.4+j*50)*k)/(w*.4))})}bord()}
function drw(){frame(cx,tt,null)}
function tick(n){if(!pl)return;tt+=n-lt0;lt0=n;var e=tl().end;if(tt>=e)tt-=e;drw();$('aSk').value=tt/e*1000;requestAnimationFrame(tick)}
function play(){if(pl||xb)return;pl=1;lt0=performance.now();requestAnimationFrame(tick)}
function seg(d){var S=tl(),i=0;S.forEach(function(r,j){if(tt>=r.s)i=j});i=(i+d+S.length)%S.length;tt=S[i].s;play()}
function dl(b,ext){var a=document.createElement('a'),n=new Date(),p=function(x){return String(x).padStart(2,'0')};a.href=URL.createObjectURL(b);a.download='showmethemoney_final_'+n.getFullYear()+p(n.getMonth()+1)+p(n.getDate())+'_'+p(n.getHours())+p(n.getMinutes())+p(n.getSeconds())+'.'+ext;a.click()}
function msg(t){$('aMsg').textContent=t;if($('amI')&&$('amd'))$('amI').textContent=t}
function savePngA(){var ec=document.createElement('canvas');ec.width=CW;ec.height=CH;frame(ec.getContext('2d'),tt,null);drw();ec.toBlob(function(b){dl(b,'png')})}
function recG(){if(xb)return;if(!window.MediaRecorder){msg('이 브라우저는 영상 녹화를 지원하지 않아요');return}
pl=0;xb=1;var ec=document.createElement('canvas'),g,S=tl(),mt=['video/webm;codecs=vp9','video/webm'].filter(function(t){return MediaRecorder.isTypeSupported(t)})[0],rc,ch=[],t0;ec.width=CW;ec.height=CH;g=ec.getContext('2d');
rc=new MediaRecorder(ec.captureStream(30),{mimeType:mt,videoBitsPerSecond:12e6});rc.ondataavailable=function(e){ch.push(e.data)};
rc.onstop=function(){xb=0;dl(new Blob(ch,{type:'video/webm'}),'webm');msg('그린스크린 WebM 저장 완료');drw()};
frame(g,0,'#00ff00');t0=performance.now();rc.start();msg('녹화 중… 이 탭을 닫거나 숨기지 마세요');
(function lp(){var t=performance.now()-t0;if(t>=S.end){rc.stop();return}frame(g,t,'#00ff00');requestAnimationFrame(lp)})()}
function zip(fl){var T=[],c,n,k,o=0,L=[],C=[],u=function(a,v,b){for(var i=0;i<b;i++)a.push(v>>>(8*i)&255)};
for(n=0;n<256;n++){c=n;for(k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[n]=c>>>0}
fl.forEach(function(f){var cr=-1,i,nm=[].map.call(f.n,function(x){return x.charCodeAt(0)}),h=[],ch=[];for(i=0;i<f.d.length;i++)cr=T[(cr^f.d[i])&255]^(cr>>>8);cr=(cr^-1)>>>0;
u(h,0x04034b50,4);u(h,20,2);u(h,0,2);u(h,0,2);u(h,0,2);u(h,0,2);u(h,cr,4);u(h,f.d.length,4);u(h,f.d.length,4);u(h,nm.length,2);u(h,0,2);h=h.concat(nm);
u(ch,0x02014b50,4);u(ch,20,2);u(ch,20,2);u(ch,0,2);u(ch,0,2);u(ch,0,2);u(ch,0,2);u(ch,cr,4);u(ch,f.d.length,4);u(ch,f.d.length,4);u(ch,nm.length,2);u(ch,0,2);u(ch,0,2);u(ch,0,2);u(ch,0,2);u(ch,0,4);u(ch,o,4);
C.push(ch.concat(nm));L.push(new Uint8Array(h),f.d);o+=h.length+f.d.length});
var cd=[].concat.apply([],C),e=[];u(e,0x06054b50,4);u(e,0,2);u(e,0,2);u(e,fl.length,2);u(e,fl.length,2);u(e,cd.length,4);u(e,o,4);u(e,0,2);
return new Blob(L.concat([new Uint8Array(cd),new Uint8Array(e)]),{type:'application/zip'})}
window.__smmZip=zip;
function recT(){if(xb)return;pl=0;xb=1;var S=tl(),n=Math.ceil(S.end/1000*30),i=0,fl=[],ec=document.createElement('canvas'),g;ec.width=CW;ec.height=CH;g=ec.getContext('2d');
(function nx(){if(i>=n){xb=0;dl(zip(fl),'zip');msg('투명 PNG 시퀀스(30fps) ZIP 저장 완료');drw();return}
frame(g,i*1000/30,null);ec.toBlob(function(b){b.arrayBuffer().then(function(ab){fl.push({n:'f'+String(i).padStart(4,'0')+'.png',d:new Uint8Array(ab)});i++;msg('PNG 생성 '+i+'/'+n);setTimeout(nx,0)})})})()}
function ab(){$('st').style.background=AM&&AD.bg==='g'?'#00ff00':''}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function tot(){$('aTot').textContent=(tl().end/1000).toFixed(1)+'초 / 1회'}
function lst(){var h='';AD.d.forEach(function(c,j){h+='<div class="ait" draggable="true" data-j="'+j+'"><span>☰ '+(j+1)+'</span><input data-f="n" value="'+esc(c.n)+'" placeholder="이름"><input data-f="r" type="number" value="'+esc(c.r)+'" placeholder="순위"><input data-f="id" value="'+esc(c.id)+'" placeholder="ID"><input data-f="lb" value="'+esc(c.lb)+'" placeholder="라벨"><input data-f="img" type="file" accept="image/*"><span><button type="button" data-u="-1">▲</button><button type="button" data-u="1">▼</button><button type="button" data-x="1">✕</button></span></div>'});$('aLs').innerHTML=h;tot()}
function ui(){['hold','spd','pd','td','wipe','bh','bw'].forEach(function(k){var e=$('a'+k);e.value=AD.t[k];e.oninput=function(){AD.t[k]=+e.value;lay();tot();if(!pl)drw()}});$('aFont').value=AD.font;$('aBg').value=AD.bg;lay();lst();ab();drw()}
$('aBg').onchange=function(){AD.bg=this.value;ab()};
$('aLs').oninput=function(e){var t=e.target,j=+t.closest('.ait').dataset.j,f=t.dataset.f,c=AD.d[j];if(f==='img'){var r=new FileReader();r.onload=function(){c.img=r.result;if(!pl)drw()};r.readAsDataURL(t.files[0]);return}c[f]=f==='m'?+t.checked:f==='r'?+t.value:t.value;lay();tot();if(!pl)drw()};
$('aLs').onclick=function(e){var t=e.target,j=t.closest('.ait');if(!j||t.tagName!=='BUTTON')return;j=+j.dataset.j;
if(t.dataset.x&&AD.d.length>1)AD.d.splice(j,1);else if(t.dataset.u){var d=j+ +t.dataset.u;if(d<0||d>=AD.d.length)return;AD.d.splice(d,0,AD.d.splice(j,1)[0])}else return;tt=0;lay();lst();drw()};
var dj;$('aLs').ondragstart=function(e){dj=+e.target.dataset.j};$('aLs').ondragover=function(e){e.preventDefault()};
$('aLs').ondrop=function(e){var t=e.target.closest('.ait');if(!t||dj==null)return;AD.d.splice(+t.dataset.j,0,AD.d.splice(dj,1)[0]);tt=0;lay();lst();drw()};
$('aAd').onclick=function(){AD.d.push({n:'새 참가자',r:AD.d.length+1,id:'#0011',lb:'(유료 100원)',m:0,img:''});lay();lst();drw()};
$('aPl').onclick=play;$('aPa').onclick=function(){pl=0};$('aRs').onclick=function(){pl=0;tt=0;play()};$('aPv').onclick=function(){seg(-1)};$('aNx').onclick=function(){seg(1)};
$('aSk').oninput=function(){pl=0;tt=this.value/1000*tl().end;drw()};
$('aSv').onclick=function(){try{localStorage.setItem(AK,JSON.stringify(AD));msg('저장됨')}catch(e){msg('저장 실패(사진 용량 초과) - JSON 내보내기를 이용하세요')}};
$('aEx').onclick=function(){dl(new Blob([JSON.stringify(AD)],{type:'application/json'}),'json')};
$('aIm').onchange=function(){var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(!o.d||!o.d.length)throw 0;AD=o;tt=0;ui();msg('불러옴')}catch(e){msg('잘못된 파일')}};r.readAsText(this.files[0])};
$('aFont').onchange=function(){AD.font=this.value;lay();drw()};
function ldf(fam,src,ok){try{var ff=new FontFace(fam,src);ff.load().then(function(f){document.fonts.add(f);ok&&ok()}).catch(function(){})}catch(e){}}
$('aFontF').onchange=function(){var f=this.files[0],fam=$('aFont').value;if(!f)return;if(fam==='Pretendard'){msg('위에서 타이포_성수동 또는 DX방탄고딕을 먼저 선택하세요');return}
f.arrayBuffer().then(function(b){var ff=new FontFace(fam,b);return ff.load()}).then(function(ff){document.fonts.add(ff);AD.font=fam;lay();drw();msg('폰트 적용됨')}).catch(function(){msg('폰트를 읽지 못했어요')})};
[['SMM-Sungsudong','fonts/SMM-Sungsudong.otf'],['DXBangtango','DXBangtangoStd-Regular.otf']].forEach(function(p){ldf(p[0],'url('+p[1]+')',function(){lay();if(!pl)drw()})});
$('aG').onclick=recG;$('aT').onclick=recT;
$('aMode').onclick=function(){AM=!AM;document.body.classList.toggle('am',AM);this.textContent=AM?'일반 모드':'애니메이션 설정';var b=document.querySelectorAll('.ps-seg button');[].forEach.call(b,function(x){if(AM?x.textContent==='애니메이션':x===b[0])x.click()});pl=0;ab();fit();if(AM)drw()};
if(document.fonts)document.fonts.load('800 36px Pretendard').then(function(){lay();if(!pl)drw()});
var amd=document.createElement('div'),mr=0,ms=1,mb='t',mg;amd.id='amd';
amd.innerHTML='<div class="amb"><div id="amS" class="t"><canvas id="amC" width="660" height="190"></canvas></div><div class="amr" id="amSp"><button data-s=".5">느리게</button><button data-s="1" class="on">보통</button><button data-s="2">빠르게</button></div><div class="amr" id="amBg"><button data-b="g">그린스크린</button><button data-b="t" class="on">투명</button></div><p id="amI"></p><div class="amr"><button id="amX">닫기</button><button id="amR">다시 보기</button><button id="amV" class="pk">영상 저장</button></div></div>';
document.body.appendChild(amd);mg=$('amC').getContext('2d');
function mInfo(){$('amI').textContent='영상 길이 약 '+(tl().end/ms/1000).toFixed(1)+'초 · '+CW+'×'+CH}
function mPlay(){var id=++mr,e=tl().end,t0=performance.now();mInfo();(function f(n){if(id!==mr)return;var t=(n-t0)*ms;if(t>=e){frame(mg,e-1,null);return}frame(mg,t,null);requestAnimationFrame(f)})(t0)}
function pick(box,key,fn){$(box).onclick=function(e){var b=e.target;if(b.tagName!=='BUTTON')return;[].forEach.call(this.children,function(x){x.classList.toggle('on',x===b)});fn(b.dataset[key])}}
pick('amSp','s',function(v){ms=+v;mPlay()});pick('amBg','b',function(v){mb=v;$('amS').className=v});
$('aPrev').onclick=function(){pl=0;amd.classList.add('on');mPlay()};
$('amX').onclick=function(){mr++;amd.classList.remove('on')};$('amR').onclick=mPlay;
$('amV').onclick=function(){mb==='g'?recG():recT()};
amd.onclick=function(e){if(e.target===amd)$('amX').onclick()};
ui();
window.addEventListener('resize',fit);window.addEventListener('load',fit);setTimeout(fit,300);
render();r2();
if(document.fonts)document.fonts.ready.then(function(){render();r2()});
})();
