(function(){
var $=function(i){return document.getElementById(i)},ov=$('ov'),
P=[['무반주 랩 미션',''],['[본선] 제이통 X 허키','나우아임영 & Royal 44 〈KISS KISS KISS〉'],['[세미파이널] 제이통 X 허키','나우아임영 〈Animal〉']];
function cur(){return $('md').value==='1'?$('ov2'):ov}
function fit(){var st=$('st'),o=cur(),k=Math.min(AM?4:1,(st.clientWidth-24)/o.offsetWidth);$('fit').style.transform='scale('+k+')';st.style.minHeight=cur()===$('ov2')?'0px':'';st.style.height=o.offsetHeight*k+24+'px'}
function stk(el,on,w){if(!on||!(w>0)){el.style.textShadow='none';return}var r=w*.012,s=[];for(var i=0;i<8;i++){var t=i*Math.PI/4;s.push((Math.cos(t)*r).toFixed(3)+'em '+(Math.sin(t)*r).toFixed(3)+'em 0 #000')}el.style.textShadow=s.join(',')}
function render(){
// 좌표는 시즌 12 세미파이널 방송 캡처(사용자 사진)의 픽셀 그대로. 로고 폭 426px = 19.77em
var t=+$('ty').value,f=$('fs').value/100,op=$('op').value/100,px=16,U=1/21.55,
X=function(x){return .73+(x-148)*U},Y=function(y){return .268+(y-118)*U};
ov.className='ov';ov.style.fontSize=px+'px';ov.style.fontFamily=FF();
// 배너 높이를 바꾸면 위로는 로고 윗선까지만, 나머지는 아래로 늘어남
var a=$('x1'),b=$('x2'),mw=0,hs=$('bh').value/100,d=(hs-1)*76,up=Math.min(d,8),dn=2*d-up,T=function(y){return +(y-up).toFixed(2)},L=function(y){return +(y+dn).toFixed(2)};
a.textContent=$('t1').value;b.textContent=t?$('t2').value:'';
a.style.color=$('c1').value;b.style.color=$('c2').value;stk(a,$('sk1').checked,+$('sw1').value);stk(b,$('sk1').checked,+$('sw1').value);b.style.display=t?'':'none';
var k=Math.min(1,hs);b.style.letterSpacing='.012em';
[[a,t?52:76],[b,49]].forEach(function(q){q[0].style.fontSize=q[1]*k*U*f+'em';q[0].style.lineHeight=t?58.5*k*U*px*Math.max(1,f)+'px':'1.25';if(q[0].style.display!=='none')mw=Math.max(mw,q[0].offsetWidth/px/U)});
// 글은 로고 오른쪽 47px 뒤에서 시작하고 오른쪽 끝까지 104px 남음
var R=Math.max(760,621+mw+104+($('bw').value-46.7)*8),B=R-82,tw=R-104-621,tx=$('tx');
[a,b].forEach(function(e){var z=parseFloat(e.style.fontSize);while(e.offsetWidth>(tw+38)*U*px&&z>.4){z-=.03;e.style.fontSize=z+'em'}});
tx.style.left=X(621-60)+ +$('tp').value+'em';tx.style.width=(tw+120)*U+'em';
tx.style.top=Y(T(145))+'em';tx.style.height=(147+2*d)*U+'em';tx.style.right=tx.style.bottom='auto';
var x0=400,y0=100,W=R+6-x0,w=W*U,H=240,h=H*U,bs=$('bs');
bs.style.left=X(x0)+'em';bs.style.top=Y(y0)+'em';bs.style.width=w+'em';bs.style.height=h+'em';
function G(id,x1,y1,x2,y2,st){return '<linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'">'+st.map(function(s){return '<stop offset="'+s[0]+'" stop-color="'+s[1]+'" stop-opacity="'+(s[2]===undefined?1:s[2])+'"/>'}).join('')+'</linearGradient>'}
function P(p,fill,ex){return '<polygon points="'+p+'" fill="'+fill+'" '+(ex||'')+'/>'}
var at=function(x){return (x-574)/(R-574)},am=function(u){return at(750+(R-750)*u)};
bs.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="'+W*3+'" height="'+H*3+'" viewBox="'+x0+' '+y0+' '+W+' '+H+'" preserveAspectRatio="none"><defs>'
// 윗선: 로고 옆 어두운 올리브 → 노랑 → 주황 → 빨강
+G('smm-t',574,0,R,0,[[0,'#3a2c04',0],[at(588),'#4a3606',.35],[at(608),'#7a5a08',.85],[at(626),'#b9820c'],[at(645),'#e39f12'],[at(670),'#f8920c'],[at(692),'#f07812'],[at(750),'#e75013'],[am(.28),'#e2330e'],[am(.66),'#de1810'],[1,'#dc0308']])
// 아랫선: 로고 밑 갈색 → 빨강 → 주황 → 노랑
+G('smm-b',410,0,B,0,[[0,'#6b3a10'],[.06,'#86481a'],[.12,'#a54a17'],[.19,'#cf2e13'],[.31,'#d83a19'],[.5,'#dc5a19'],[.68,'#e8752a'],[.87,'#e6942a'],[1,'#eda234']])
+G('smm-r',0,T(139),0,L(291),[[0,'#d8060e'],[.14,'#c01038'],[.24,'#c22434'],[.36,'#cc5a2a'],[.55,'#d98a30'],[1,'#eda234']])
+'</defs>'
+P('415,'+T(139)+' '+R+','+T(139)+' '+(R-.5)+','+T(165)+' '+B+','+L(291)+' 415,'+L(291),'#05080a','fill-opacity="'+op+'"')
// 윗선은 로고 쪽이 두껍고 690px 에서 비스듬히 꺾인 뒤 서서히 얇아짐
+P('574,'+T(138.8)+' '+(R+1.2)+','+T(138.8)+' '+(R+1.2)+','+T(147)+' 768,'+T(147)+' 692,'+T(150)+' 682,'+T(155.6)+' 574,'+T(155.6),'url(#smm-t)')
+P('410,'+L(282.9)+' '+(B+5.4)+','+L(282.9)+' '+(B+.6)+','+L(291.2)+' 410,'+L(291.2),'url(#smm-b)')
// 오른쪽: 짧게 내려오다 꺾이는 얇은 선
+'<polyline points="'+(R-.3)+','+T(146)+' '+(R-.8)+','+T(165)+' '+(B+.6)+','+L(289.6)+'" fill="none" stroke="url(#smm-r)" stroke-width="3" stroke-linejoin="round"/>'
+'</svg>';
var s=bs.firstChild;s.style.width=w+'em';s.style.height=h+'em';
ov.style.width=X(R)+.8+'em';ov.style.height=11.92+'em';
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
b.onclick=function(){g.forEach(function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i)});smmTab(p.getAttribute('data-t'))};bar.appendChild(b)});
ed.parentNode.insertBefore(bar,ed)})();
function r2(){
// 좌표는 방송 원본 캡처의 픽셀 기준 (20px = 1em)
var U=.05,H=Math.round(69*$('h2').value/100),Wm=+$('w2').value,Nm=+$('nw').value,W=Wm/U,N=Nm/U,op=$('o2').value/100,m=$('md').value==='1',o2=$('ov2');
['n1','d1','fs2','w2','nw','o2','sk2','sw2'].forEach(function(id){$(id).closest('label').style.display=m?'':'none'});
ov.style.position=m?'absolute':'';ov.style.left=ov.style.top=m?'0':'';ov.style.visibility=m?'hidden':'';o2.style.visibility=m?'':'hidden';
o2.style.fontSize=16+'px';o2.style.fontFamily=FF();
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
var AM=0,AK='smmGF',cv=$('cv'),cx=cv.getContext('2d'),oc=document.createElement('canvas'),ox=oc.getContext('2d'),CW=660,CH=190,IMC={},SC=1,X=cx,tt=0,pl=0,lt0=0,xb=0,
PH='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#2a2a30"/><circle cx="50" cy="38" r="18" fill="#777"/><path d="M12 100q4-32 38-32t38 32z" fill="#555"/></svg>'),
AD={t:{hold:2200,spd:1,pd:250,td:500,wipe:700},bg:'t',d:[{n:'나우아임영',r:4,id:'#0011',lb:'(유료 100원)',m:0,img:''},{n:'김하온',r:5,id:'#0011',lb:'(유료 100원)',m:1,img:''},{n:'메이슨홈',r:1,id:'#0011',lb:'(유료 100원)',m:0,img:''}]},
BX=36,BY=70,BW=588,BH=107.5,IX=BX,IY=BY,IW=BW,IH=BH,POP=40,AF='Pretendard,sans-serif';
oc.width=CW;oc.height=CH;
AD.t.bh=130;AD.t.bw=0;AD.font='Pretendard';var TXD={gx:0,gy:0,lh:0,ids:80,lbs:54,rks:100,nms:100,idx:628,idy:175,lbg:16,lbd:12,rkx:628,rky:297,nmg:27,nmy:297,ls:-2};AD.tx=TXD;
try{var s0=JSON.parse(localStorage.getItem(AK));if(s0&&s0.d&&s0.d.length)AD=s0;AD.t.bh=AD.t.bh||130;AD.t.bw=AD.t.bw||0;}catch(e){}AD.font='Pretendard';AD.tx=Object.assign({},TXD,AD.tx||{});
function gtx(){var t=AD.tx,gx=t.gx||0,gy=t.gy||0;return Object.assign({},t,{idx:t.idx+gx,rkx:t.rkx+gx,idy:t.idy+gy,rky:t.rky+gy+(t.lh||0),nmy:t.nmy+gy+(t.lh||0)})}
function E(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
function im(s){s=s||PH;var m=IMC[s];if(!m){m=IMC[s]=new Image();m.onload=function(){if(!pl&&!xb)drw()};m.src=s}return m}
function tl(){var t=AD.t,k=1/t.spd,w=t.wipe*k,s=0,a=[];AD.d.forEach(function(c,j){var T=Math.max(1.6*w,w*.5+t.pd*k+(t.td+c.n.length*90)*k+.4*w);a.push({s:s,T:T,w:w,k:k,c:c,p:j?AD.d[j-1]:null,c0:w*.5+t.pd*k});s+=T+t.hold});a.end=s;return a}
function poly(x,y,w,h,a,b){X.beginPath();X.moveTo(x+w*a,y);X.lineTo(x+w,y);X.lineTo(x+w*b,y+h);X.lineTo(x,y+h);X.closePath()}
function banner(){var s=L.s,sy=L.sy,xr=L.xr,P=[[152,372],[152,255],[282,117],[xr,117],[xr,225],[xr-134,372]],g;
X.save();X.translate(BX-152*s,BY-117*sy);X.scale(s,sy);X.beginPath();P.forEach(function(p,i){i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1])});X.closePath();
g=X.createLinearGradient(152,0,xr,0);g.addColorStop(0,'#35353b');g.addColorStop(.3,'#1c1c1f');g.addColorStop(1,'#161618');X.fillStyle=g;X.fill();X.restore()}
function bord(){var s=L.s,sy=L.sy,xr=L.xr,P=[[152,372],[152,255],[282,117],[xr,117],[xr,225],[xr-134,372]];X.save();X.translate(BX-152*s,BY-117*sy);X.scale(s,sy);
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
function lay(){var h=AD.t.bh||130,s=h/255,g=document.createElement('canvas').getContext('2d'),m1=0,m2=0,xr,mc=cv;
if('letterSpacing'in g)g.letterSpacing=AD.tx.ls+'px';
var TX=gtx(),nw,wi,lw;AD.d.forEach(function(c){g.font=fnt(TX.rks);var rw=g.measureText(String(c.r)).width;g.font=fnt(TX.nms);nw=g.measureText(c.n).width;g.font=fnt(TX.ids);wi=g.measureText(c.id).width;g.font=fnt(TX.lbs);lw=g.measureText(c.lb).width;m1=Math.max(m1,TX.rkx+rw+TX.nmg+nw);m2=Math.max(m2,TX.idx+wi+TX.lbg+lw)});
xr=Math.max(m1+127,m2+72,760)+(AD.t.bw||0)/(130/255);
L={s:130/255,sy:s,xr:xr};BH=h;BW=(xr-152)*(130/255);POP=59*(130/255);BX=30;BY=30+POP;CW=Math.round(BW+60);CH=Math.round(BY+BH+30);
if(cv.width!==CW||cv.height!==CH){cv.width=CW;cv.height=CH;mc.width=CW;mc.height=CH}oc.width=Math.ceil(CW*SC);oc.height=Math.ceil(CH*SC)
fit()}
function chr(s,x,y,j0,nf,B){var i,a;for(i=0;i<s.length;i++){a=nf(j0+i);if(a<=0)continue;X.save();B(a);X.globalAlpha=a;X.fillText(s[i],x+X.measureText(s.slice(0,i)).width,y+(1-a)*14);X.restore()}return X.measureText(s).width}
function ct(c,aP,aR,nf,lf){
var s=L.s,sy=L.sy,B=function(a){if('filter'in X)X.filter=a<1?'blur('+((1-a)*7*SC).toFixed(1)+'px)':'none'},m,r,sw,sh,rw,w,g,tx=BX-152*s,ty=BY-117*s,tyS=BY-117*sy;
if(aP>0){ox.setTransform(SC,0,0,SC,0,0);ox.globalCompositeOperation='source-over';ox.clearRect(0,0,CW,CH);ox.save();ox.translate(tx,tyS);ox.scale(s,sy);ox.beginPath();ox.moveTo(152,372);ox.lineTo(152,255);ox.lineTo(339,58);ox.lineTo(560,58);ox.lineTo(560,372);ox.closePath();ox.clip();
m=im(c.img);r=Math.max(408/m.width,314/m.height);sw=408/r;sh=314/r;if(m.width)ox.drawImage(m,(m.width-sw)/2,0,sw,sh,152,58,408,314);ox.restore();
ox.globalCompositeOperation='destination-in';g=ox.createLinearGradient(tx+400*s,0,tx+560*s,0);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');ox.fillStyle=g;ox.fillRect(0,0,CW,CH);ox.globalCompositeOperation='source-over';
X.save();B(aP);X.globalAlpha=aP;X.drawImage(oc,0,0,CW,CH);X.restore()}
X.save();X.translate(tx,ty);X.scale(s,s);var TX=gtx();X.textBaseline='middle';if('letterSpacing'in X)X.letterSpacing=TX.ls+'px';
X.font=fnt(TX.ids);X.fillStyle='#fff';w=chr(c.id,TX.idx,TX.idy,0,lf,B);X.font=fnt(TX.lbs);X.fillStyle='#ee5a1c';chr(c.lb,TX.idx+w+TX.lbg,TX.idy+TX.lbd,c.id.length,lf,B);
X.font=fnt(TX.rks);rw=X.measureText(String(c.r)).width;
if(aR>0){X.save();B(aR);X.globalAlpha=aR;var sc=1+.6*(1-aR);X.translate(TX.rkx+rw/2,TX.rky);X.scale(sc,sc);X.fillStyle='#ee5a1c';X.fillText(String(c.r),-rw/2,0);X.restore()}
X.font=fnt(TX.nms);X.fillStyle='#f6f6f6';chr(c.n,TX.rkx+rw+TX.nmg,TX.nmy,0,nf,B);
if('filter'in X)X.filter='none';X.restore()}
function wipe(p){if(p<=0||p>=1)return;var a=Math.min(1,Math.sin(p*Math.PI)*1.6)*.85,yc=BY+(-.3+p*1.6)*BH,sw=CW*.1,x,cl=['#ff2fa8','#b4179e','#ff7ad0','#e01a8a'],wd=[.3,.2,.3,.2],i,g;
ox.setTransform(SC,0,0,SC,0,0);ox.globalCompositeOperation='source-over';ox.clearRect(0,0,CW,CH);for(x=0,i=0;x<CW;i=(i+1)%4){ox.fillStyle=cl[i];ox.fillRect(x,0,sw*wd[i]*1.7+1,CH);x+=sw*wd[i]*1.7}
ox.globalCompositeOperation='destination-in';g=ox.createLinearGradient(0,yc-.5*BH,0,yc+.5*BH);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'#000');g.addColorStop(1,'rgba(0,0,0,0)');ox.fillStyle=g;ox.fillRect(0,0,CW,CH);
X.save();poly(BX,BY,BW,BH,.11,.97);X.clip();X.globalAlpha=a;X.drawImage(oc,0,0,CW,CH);X.restore()}
function frame(g,t,bg){X=g;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,g.canvas.width,g.canvas.height);g.setTransform(SC,0,0,SC,0,0);if(bg){g.fillStyle=bg;g.fillRect(0,0,CW,CH)}
var S=tl(),q=S[0],u,w,k,T=AD.t,v,a;S.forEach(function(r){if(t>=r.s)q=r});u=t-q.s;w=q.w;k=q.k;banner();
if(u<q.c0){if(q.p){a=1-E(u/(w*.5));ct(q.p,a,a,function(){return a},function(){return a})}}
else{v=u-q.c0;ct(q.c,E(v/(w*.7)),E((v-T.td*k)/(w*.5)),function(j){return E((v-(T.td+j*90)*k)/(w*.4))},function(j){return E((v-(T.td*.4+j*50)*k)/(w*.4))})}bord()}
function drw(){frame(cx,tt,null)}
function tick(n){if(!pl)return;tt+=n-lt0;lt0=n;var e=tl().end;if(tt>=e)tt-=e;drw();requestAnimationFrame(tick)}
function play(){if(pl||xb)return;pl=1;lt0=performance.now();requestAnimationFrame(tick)}
function seg(d){var S=tl(),i=0;S.forEach(function(r,j){if(tt>=r.s)i=j});i=(i+d+S.length)%S.length;tt=S[i].s;play()}
function dl(b,ext,seen){var a=document.createElement('a'),n=new Date(),p=function(x){return String(x).padStart(2,'0')};a.href=URL.createObjectURL(b);a.download='showmethemoney_final_'+n.getFullYear()+p(n.getMonth()+1)+p(n.getDate())+'_'+p(n.getHours())+p(n.getMinutes())+p(n.getSeconds())+'.'+ext;a.spvDone=seen;a.click()}
function msg(t){$('aMsg').textContent=t;if($('amI')&&$('amd'))$('amI').textContent=t}
function savePngA(){var ec=document.createElement('canvas');ec.width=CW;ec.height=CH;frame(ec.getContext('2d'),tt,null);drw();ec.toBlob(function(b){dl(b,'png')})}
function recG(){if(xb)return;if(!window.MediaRecorder){msg('이 브라우저는 영상 녹화를 지원하지 않아요');return}
pl=0;xb=1;var ec=document.createElement('canvas'),g,S=tl(),mt=['video/webm;codecs=vp9','video/webm'].filter(function(t){return MediaRecorder.isTypeSupported(t)})[0],rc,ch=[],t0;ec.width=CW;ec.height=CH;g=ec.getContext('2d');
rc=new MediaRecorder(ec.captureStream(30),{mimeType:mt,videoBitsPerSecond:30e6});rc.ondataavailable=function(e){ch.push(e.data)};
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
function ab(){var w=$('animStage');if(w)w.classList.toggle('g',AD.bg==='g')}
function pz(){var b=$('aPause');if(!b)return;b.textContent=pl?'정지':'재생';b.disabled=!!xb}
$('aPause').onclick=function(){if(xb)return;if(pl){pl=0}else{pl=1;lt0=performance.now();requestAnimationFrame(tick)}pz();if(!pl)drw()};
function smmTab(t){var on=t==='파이널';$('st').hidden=on;$('animStage').hidden=!on;$('aTot').hidden=!on;$('aPause').hidden=!on;$('previewSub').textContent=on?'파이널 영상 미리보기 · 자동 재생':'오른쪽에서 문구와 모양을 바로 수정해요 · 정지 화면';if(on){if(!pl&&!xb){pl=1;lt0=performance.now();requestAnimationFrame(tick)}pz()}else{pl=0;render();r2()}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function tot(){$('aTot').textContent=(tl().end/1000).toFixed(1)+'초 / 1회'}
function lst(){var h='';AD.d.forEach(function(c,j){h+='<div class="ait" draggable="true" data-j="'+j+'"><span>☰ '+(j+1)+'</span><input data-f="n" value="'+esc(c.n)+'" placeholder="이름"><input data-f="r" type="number" value="'+esc(c.r)+'" placeholder="순위"><input data-f="id" value="'+esc(c.id)+'" placeholder="ID"><input data-f="lb" value="'+esc(c.lb)+'" placeholder="라벨"><label>사진<input data-f="img" type="file" accept="image/*"></label><span><button type="button" data-u="-1">▲</button><button type="button" data-u="1">▼</button><button type="button" data-x="1">✕</button></span></div>'});$('aLs').innerHTML=h;tot()}
function ui(){txUi();['hold','spd','pd','td','wipe','bh','bw'].forEach(function(k){var e=$('a'+k);e.value=AD.t[k];e.oninput=function(){AD.t[k]=+e.value;lay();tot();if(!pl)drw()}});$('aFont').value=AD.font;$('aBg').value=AD.bg;lay();lst();ab();drw()}
$('aBg').onchange=function(){AD.bg=this.value;ab()};
$('aLs').oninput=function(e){var t=e.target,j=+t.closest('.ait').dataset.j,f=t.dataset.f,c=AD.d[j];if(f==='img'){if(!t.files[0]){c.img='';if(!pl)drw();return}var r=new FileReader();r.onload=function(){c.img=r.result;if(!pl)drw()};r.readAsDataURL(t.files[0]);return}c[f]=f==='m'?+t.checked:f==='r'?+t.value:t.value;lay();tot();if(!pl)drw()};
$('aLs').onclick=function(e){var t=e.target,j=t.closest('.ait');if(!j||t.tagName!=='BUTTON')return;j=+j.dataset.j;
if(t.dataset.x&&AD.d.length>1)AD.d.splice(j,1);else if(t.dataset.u){var d=j+ +t.dataset.u;if(d<0||d>=AD.d.length)return;AD.d.splice(d,0,AD.d.splice(j,1)[0])}else return;tt=0;lay();lst();drw()};
var dj;$('aLs').ondragstart=function(e){dj=+e.target.dataset.j};$('aLs').ondragover=function(e){e.preventDefault()};
$('aLs').ondrop=function(e){var t=e.target.closest('.ait');if(!t||dj==null)return;AD.d.splice(+t.dataset.j,0,AD.d.splice(dj,1)[0]);tt=0;lay();lst();drw()};
$('aAd').onclick=function(){AD.d.push({n:'새 참가자',r:AD.d.length+1,id:'#0011',lb:'(유료 100원)',m:0,img:''});lay();lst();drw()};
var TXK=[['tGx','gx'],['tGy','gy'],['tLh','lh'],['tLs','ls']];
function txUi(){TXK.forEach(function(p){var e=$(p[0]);e.value=AD.tx[p[1]];e.oninput=function(){AD.tx[p[1]]=+e.value;lay();if(!pl)drw()}})}
$('tReset').onclick=function(){AD.tx=Object.assign({},TXD);txUi();lay();drw()};
$('aFont').onchange=function(){AD.font=this.value;lay();render();r2();drw()};
function ldf(fam,src,ok){try{var ff=new FontFace(fam,src);ff.load().then(function(f){document.fonts.add(f);ok&&ok()}).catch(function(){})}catch(e){}}
$('aFontF').onchange=function(){var f=this.files[0],fam=$('aFont').value;if(!f)return;if(fam==='Pretendard'){msg('위에서 타이포_성수동 또는 DX방탄고딕을 먼저 선택하세요');return}
f.arrayBuffer().then(function(b){var ff=new FontFace(fam,b);return ff.load()}).then(function(ff){document.fonts.add(ff);AD.font=fam;lay();drw();msg('폰트 적용됨')}).catch(function(){msg('폰트를 읽지 못했어요')})};
[['SMM-Sungsudong','fonts/SMM-Sungsudong.otf'],['DXBangtango','DXBangtangoStd-Regular.otf']].forEach(function(p){ldf(p[0],'url('+p[1]+')',function(){lay();render();r2();if(!pl)drw()})});
var VF=30,MUX4='https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js';
function ldS(src){return new Promise(function(ok,no){var e=document.createElement('script');e.src=src;e.onload=ok;e.onerror=function(){e.remove();no(new Error('load'))};document.head.appendChild(e)})}
// 그린스크린: MP4(H.264)로 빠르게 인코딩
function encMp4(cv,fr,total,onP,alive){
if(!window.VideoEncoder||!window.VideoFrame)return Promise.reject(new Error('unsupported'));
var cfg={codec:'avc1.640033',width:cv.width,height:cv.height,bitrate:30e6,framerate:VF,avc:{format:'avc'}};
return VideoEncoder.isConfigSupported(cfg).then(function(r){if(!r.supported)throw new Error('unsupported');return window.Mp4Muxer?0:ldS(MUX4)}).then(function(){
var mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:cv.width,height:cv.height,frameRate:VF},fastStart:'in-memory'});
var err,enc=new VideoEncoder({output:function(c,m){mux.addVideoChunk(c,m)},error:function(e){err=e}});enc.configure(cfg);
var n=Math.ceil(total/1000*VF),i=0;
return new Promise(function(ok,no){(function step(){try{if(err)throw err;if(!alive()){enc.close();return}
while(i<n&&enc.encodeQueueSize<8){fr(i*1000/VF);var f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/VF),duration:Math.round(1e6/VF)});enc.encode(f,{keyFrame:i%60===0});f.close();i++}
onP(i/n);if(i<n)return setTimeout(step,0);
enc.flush().then(function(){enc.close();mux.finalize();ok(new Blob([mux.target.buffer],{type:'video/mp4'}))}).catch(no)}catch(e){no(e)}})()})})}
// 투명: 화면을 실시간으로 녹화해 알파가 들어간 WebM(VP9)으로 저장
function recAlpha(cv,fr,total,onP,alive){
if(!window.MediaRecorder||!cv.captureStream)return Promise.reject(new Error('unsupported'));
var mt=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].filter(function(t){return MediaRecorder.isTypeSupported(t)})[0];if(!mt)return Promise.reject(new Error('unsupported'));
return new Promise(function(ok,no){var rc=new MediaRecorder(cv.captureStream(VF),{mimeType:mt,videoBitsPerSecond:30e6}),ch=[],t0;
rc.ondataavailable=function(e){e.data.size&&ch.push(e.data)};rc.onerror=function(e){no(e.error||new Error('rec'))};
rc.onstop=function(){alive()?ok(new Blob(ch,{type:'video/webm'})):0};
fr(0);rc.start();t0=performance.now();
(function lp(){if(!alive()){rc.stop();return}var t=performance.now()-t0;onP(Math.min(1,t/total));if(t>=total){fr(total);setTimeout(function(){rc.stop()},120);return}fr(t);requestAnimationFrame(lp)})()})}
// 미리보기 창: 여기서 확인한 뒤 "영상 저장"을 눌러야 저장됨
var pvCss=document.createElement('style');pvCss.textContent='.pv{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.75)}.pv-box{width:min(560px,100%);max-height:100%;overflow:auto;padding:14px;border-radius:18px;background:#fff}.pv-box canvas{display:block;max-width:100%;margin:0 auto;border-radius:10px;background:repeating-conic-gradient(#777 0 25%,#8a8a8a 0 50%) 0 0/20px 20px}.pv-box canvas.g{background:#00ff00}.pv-row{display:flex;gap:6px;margin-top:8px}.pv-row button{flex:1;height:40px;border:0;border-radius:10px;background:#f2f3f5;color:#222;font:inherit;font-weight:700;cursor:pointer}.pv-row button.on{box-shadow:inset 0 0 0 2px #ff4f93;color:#ff4f93}.pv-row .pv-save{background:#ff4f93;color:#fff}.pv-row button:disabled{opacity:.5}.pv-info{margin:8px 0 0;text-align:center;font-size:13px;color:#555}';document.head.appendChild(pvCss);
function openPv(){
var was=pl;pl=0;xb=1;pz();
var box=document.createElement('div');box.className='pv';
box.innerHTML='<div class="pv-box"><canvas></canvas><div class="pv-row" data-k="bg"><button type="button" data-v="g">그린스크린 (MP4)</button><button type="button" data-v="t">투명 (WebM)</button></div><p class="pv-info"></p><div class="pv-row"><button type="button" class="pv-close">닫기</button><button type="button" class="pv-re">다시 보기</button><button type="button" class="pv-save">영상 저장</button></div></div>';
document.body.appendChild(box);
var q=function(x){return box.querySelector(x)},cv=q('canvas'),g=cv.getContext('2d'),info=q('.pv-info'),K=3,raf,alive=true,total;
cv.width=Math.ceil(CW*K/2)*2;cv.height=Math.ceil(CH*K/2)*2;SC=cv.width/CW;lay();
function fr(t){frame(g,t,null);g.setTransform(1,0,0,1,0,0);
if(AD.bg==='g'){g.globalCompositeOperation='destination-over';g.fillStyle='#00ff00';g.fillRect(0,0,cv.width,cv.height);g.globalCompositeOperation='source-over'}}
function sync(){cv.className=AD.bg==='g'?'g':'';[].forEach.call(box.querySelectorAll('[data-v]'),function(b){b.classList.toggle('on',b.dataset.v===AD.bg)});$('aBg').value=AD.bg;ab()}
function play(){cancelAnimationFrame(raf);total=tl().end;info.textContent='영상 길이 '+(total/1000).toFixed(1)+'초 · '+cv.width+'×'+cv.height;var t0;raf=requestAnimationFrame(function st(now){t0=t0||now;var t=now-t0;fr(Math.min(t,total));if(t<total)raf=requestAnimationFrame(st)})}
function lock(on){[].forEach.call(box.querySelectorAll('button:not(.pv-close)'),function(b){b.disabled=on})}
function close(){alive=false;cancelAnimationFrame(raf);box.remove();SC=1;lay();xb=0;if(was){pl=1;lt0=performance.now();requestAnimationFrame(tick)}pz();if(!pl)drw()}
q('.pv-close').onclick=close;q('.pv-re').onclick=play;
q('[data-k=bg]').onclick=function(e){var b=e.target.closest('[data-v]');if(!b)return;AD.bg=b.dataset.v;sync();play()};
q('.pv-save').onclick=function(){cancelAnimationFrame(raf);lock(true);var kind=AD.bg;
(kind==='t'?recAlpha:encMp4)(cv,fr,total,function(p){info.textContent=(kind==='t'?'투명 영상 녹화 중... ':'영상 만드는 중... ')+Math.floor(p*100)+'% (이 탭을 닫거나 숨기지 마세요)'},function(){return alive})
.then(function(bl){dl(bl,kind==='t'?'webm':'mp4',1);info.textContent='저장 완료!'})
.catch(function(e){console.error(e);info.textContent=kind==='t'?'이 브라우저는 투명 영상을 못 만들어요. 최신 크롬에서 시도하거나 그린스크린을 선택하세요.':'저장에 실패했어요. 최신 크롬이나 사파리에서 시도해 주세요.'})
.then(function(){lock(false)})};
sync();play()}
$('aSave').onclick=openPv;
if(document.fonts)document.fonts.load('800 36px Pretendard').then(function(){lay();if(!pl)drw()});
ui();
window.addEventListener('resize',fit);window.addEventListener('load',fit);setTimeout(fit,300);
render();r2();
if(document.fonts)document.fonts.ready.then(function(){render();r2()});
})();
