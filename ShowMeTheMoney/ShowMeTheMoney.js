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
ov.className='ov';ov.style.fontSize=px+'px';ov.style.fontFamily=TF();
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
if(!$('animStage').hidden){savePngA();return}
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
o2.style.fontSize=16+'px';o2.style.fontFamily=TF();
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
var stl=document.createElement('style');stl.textContent="#ov3{display:none;position:relative;width:660px;height:190px}#cv{display:block;width:660px;height:190px}\n.am #ov3{display:block}.am .ov{visibility:hidden!important;position:absolute!important;left:0;top:0}\n.am-b{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.am-b button,.fb{border:0;border-radius:8px;padding:8px 10px;font:inherit;font-size:13px;background:#eef0f4;color:#111;cursor:pointer}";stl.textContent+="#amd{position:fixed;inset:0;background:rgba(0,0,0,.65);display:none;align-items:center;justify-content:center;z-index:99}#amd.on{display:flex}.amb{background:#fff;border-radius:28px;padding:16px;width:min(960px,94vw);box-sizing:border-box}#amS{border-radius:18px;overflow:hidden;padding:24px 0}#amS.g{background:#00ff00}#amS.t{background:repeating-conic-gradient(#e3e5ea 0 25%,#fff 0 50%) 0 0/20px 20px}#amC{width:100%;height:auto;display:block}.amr{display:flex;gap:8px;margin-top:10px}.amr button{flex:1;border:0;border-radius:12px;padding:12px;font:inherit;font-size:13px;font-weight:700;background:#f1f2f5;color:#111;cursor:pointer}.amr button.on{background:#fde6ee;color:#e8457c;outline:2px solid #e8457c}.amr .pk{background:#e8457c;color:#fff}#amI{text-align:center;font-size:12px;color:#555;margin:8px 0 0}\n.ps-acts{grid-template-columns:1fr 1fr}#aMode,#savePng{grid-column:auto}#aPrev{order:-2}#aMode{order:-1}\n";document.head.appendChild(stl);
var AM=0,AK='smmGF',cv=$('cv'),cx=cv.getContext('2d'),oc=document.createElement('canvas'),ox=oc.getContext('2d'),CW=660,CH=190,IMC={},SC=2,X=cx,tt=0,pl=0,lt0=0,xb=0,
BSC=2,
AD={t:{hold:4200,spd:1,bh:130,bw:0},bg:'t',font:'DXBangtango',app:['APP','Mnet Plus'],d:[{n:'메이슨홈',r:1,id:'#0011',lb:'(유료 100원)',img:''},{n:'밀리',r:2,id:'#0011',lb:'(유료 100원)',img:''},{n:'트레이비',r:3,id:'#0011',lb:'(유료 100원)',img:''}]},
BX=36,BY=70,BW=588,BH=107.5;
oc.width=CW;oc.height=CH;
var TXD={gx:0,gy:0,lh:0,ls:0};AD.tx=Object.assign({},TXD);
function E(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
// 사진: 사람만 오려 내고(sticker 의 오려 내기를 이 기기 안에서만 씀) 얼굴을 방송과 같은 자리·크기에 맞춤
function im(c){if(c.img!==c._s){c._s=c.img;c._p=null;if(c.img)(function(src){var m=new Image();m.onload=function(){if(c.img!==src)return;c._p={c:m,w:m.width,h:m.height};red();cutP(c,src,m)};m.src=src})(c.img)}return c._p||null}
function red(){if(!pl&&!xb)drw()}
function box(f,w,h,R){var t=new Float32Array(w*h),o=new Float32Array(w*h),x,y,s,i,n;for(y=0;y<h;y++){s=0;n=0;for(x=0;x<Math.min(R,w);x++){s+=f[y*w+x];n++}for(x=0;x<w;x++){if(x+R<w){s+=f[y*w+x+R];n++}if(x-R-1>=0){s-=f[y*w+x-R-1];n--}t[y*w+x]=s/n}}
for(x=0;x<w;x++){s=0;n=0;for(y=0;y<Math.min(R,h);y++){s+=t[y*w+x];n++}for(y=0;y<h;y++){if(y+R<h){s+=t[(y+R)*w+x];n++}if(y-R-1>=0){s-=t[(y-R-1)*w+x];n--}o[y*w+x]=s/n}}return o}
var SPL;function spl(){if(SPL)return SPL;window.SP=window.SP||{};SP.box=SP.box||box;return SPL=ldS('../sticker/js/face.js')}
function cutP(c,src,m){var k=Math.min(1,1100/Math.max(m.width,m.height)),e=document.createElement('canvas'),g=e.getContext('2d',{willReadFrequently:true}),a,i,n=0;e.width=Math.round(m.width*k);e.height=Math.round(m.height*k);g.drawImage(m,0,0,e.width,e.height);
a=g.getImageData(0,0,e.width,e.height).data;for(i=3;i<a.length;i+=4)if(a[i]<20)n++;var own=n>a.length/4*.04;
spl().then(function(){return SP.faces(e)}).then(function(r){if(c.img!==src)return;if(!own&&r.m){g.globalCompositeOperation='destination-in';g.drawImage(r.m,0,0,e.width,e.height);g.globalCompositeOperation='source-over';own=true}
var F=r.f.slice().sort(function(x,y){return y.w-x.w})[0];c._p={c:e,w:e.width,h:e.height,cut:own,f:F||null,b:own?bb(g,e):null};red()}).catch(function(){if(own&&c.img===src){c._p={c:e,w:e.width,h:e.height,cut:true,b:bb(g,e)};red()}})}
function bb(g,e){var d=g.getImageData(0,0,e.width,e.height).data,x,y,a=e.width,b=e.height,c=0,f=0;for(y=0;y<e.height;y+=2)for(x=0;x<e.width;x+=2)if(d[(y*e.width+x)*4+3]>60){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);f=Math.max(f,y)}return c>a?{x:a,y:b,w:c-a,h:f-b}:null}
// 시간표는 방송 영상(60fps)을 잰 것(ms). 0 붉게 물듦 → 200 새 번호 → 320부터 이름이 한 글자씩 위에서 떨어짐
var IN=200,N0=320,NS=140,ND=280;
function tl(){var s=0,a=[],k=1/AD.t.spd;AD.d.forEach(function(c,j){var T=Math.max(950,N0+NS*(c.n.length-1)+ND),o=j?0:IN;a.push({s:s,T:T,k:k,o:o,c:c,p:j?AD.d[j-1]:null});s+=(T-o)*k+AD.t.hold});a.end=s;return a}
function pth(xr){X.beginPath();[[152,372],[152,258],[284,117],[xr,117],[xr,225],[xr-130,372]].forEach(function(p,i){i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1])});X.closePath()}
function sp(){X.translate(BX-152*L.s,BY-117*L.sy);X.scale(L.s,L.sy)}
function LG(x1,y1,x2,y2,st){var q=X.createLinearGradient(x1,y1,x2,y2);st.forEach(function(s){q.addColorStop(s[0],s[1])});return q}
// 얼룩: 방송 배너의 긁힌 검은 판 느낌(늘 같은 자리)
var GR=(function(){var c=document.createElement('canvas'),g=c.getContext('2d'),z=7,r=function(){z=(z*16807)%2147483647;return z/2147483647},i,x,y,q;c.width=1100;c.height=260;
for(i=0;i<46;i++){x=r()*1100;y=r()*260;var w=40+r()*150;q=g.createRadialGradient(x,y,0,x,y,w);q.addColorStop(0,(i%2?'rgba(120,124,128,':'rgba(0,0,0,')+(i%2?.045:.16)+')');q.addColorStop(1,i%2?'rgba(120,124,128,0)':'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-w,y-w,2*w,2*w)}
for(i=0;i<90;i++){x=r()*1100;y=r()*260;g.strokeStyle='rgba(190,194,198,'+(.02+r()*.05)+')';g.lineWidth=.5+r()*1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.3)*60,y+(r()-.5)*10);g.stroke()}return c})();
function banner(xr,rd){X.save();sp();pth(xr);X.fillStyle=LG(152,117,xr,372,[[0,'#29292c'],[.25,'#1a1a1c'],[.55,'#131315'],[1,'#0b0b0d']]);X.fill();X.clip();X.drawImage(GR,152,115,Math.max(1100,xr-152),260);
if(rd>0){X.globalAlpha=rd;X.fillStyle=LG(152,0,xr,0,[[0,'#56121a'],[.45,'#5b1117'],[1,'#4c0d14']]);X.fillRect(150,110,xr,270)}X.restore()}
function bord(xr,rd,bar){X.save();sp();pth(xr);X.clip();
var ln=function(x1,y1,x2,y2,w,st){X.strokeStyle=LG(x1,y1,x2,y2,st);X.lineWidth=2*w;X.beginPath();X.moveTo(x1,y1);X.lineTo(x2,y2);X.stroke()};
var gy=rd>.5?'#8e2630':'#77747c';
ln(284,117,xr,117,2.6,[[0,rd>.5?'#a33038':'#b3aeaa'],[.25,gy],[1,rd>.5?'#8e2630':'#5b5964']]);
ln(xr-130,372,152,372,2.6,[[0,gy],[.6,rd>.5?'#8e2630':'#8d8a90'],[1,'#a06a50']]);
ln(152,258,284,117,4.2,[[0,'#f0c682'],[.45,'#e9d49a'],[.8,'#a98d4c'],[1,'#8c2a1c']]);
ln(xr,225,xr-130,372,4.6,[[0,'#5a3a18'],[.16,'#b98b3a'],[.45,'#e08a35'],[.75,'#d8502c'],[1,'#c22a2c']]);
// 양쪽 굵은 막대: 왼쪽은 아래로, 오른쪽은 위로 갈수록 밝은 주황
X.fillStyle=LG(0,255,0,372,[[0,'rgba(96,22,26,.55)'],[.35,'#8a1620'],[.7,'#c41722'],[.88,'#ea4116'],[1,'#f08a2a']]);X.beginPath();X.moveTo(152,258);X.lineTo(168,242);X.lineTo(168,372);X.lineTo(152,372);X.fill();
X.globalAlpha=bar;X.fillStyle=LG(0,117,0,222,[[0,'#d98a48'],[.1,'#ee6a24'],[.24,'#f83a12'],[.45,'#dc1602'],[.7,'#a50f0c'],[1,'rgba(80,10,12,0)']]);X.fillRect(xr-18,117,18,108);
X.restore()}
var L={};
function TF(){return(AD.font==='SMM-Sungsudong'?"'SMM-Sungsudong',":'')+'Pretendard,sans-serif'}
function FF(){return(AD.font&&AD.font!=='Pretendard'?"'"+AD.font+"',":'')+'Pretendard,sans-serif'}
function fnt(px){return(AD.font!=='Pretendard'?'400':'800')+' '+px+'px '+FF()}
// 방송 글자는 한글은 DX방탄고딕 그대로, 숫자·괄호는 더 좁음
var Z={id:83,lb:53,rk:101,nm:97};
function DX(){return AD.font!=='Pretendard'}
function ls(g,v){if('letterSpacing'in g)g.letterSpacing=v+'px'}
function mw(g,f,t,l){g.font=f;ls(g,l||0);return g.measureText(t).width}
function gl(g,t,z,l){var x=0,o=[];g.font=fnt(z);ls(g,0);[].forEach.call(t,function(h){var k=!DX()?1:/[0-9#]/.test(h)?(z===Z.rk?.86:.79):/[()\[\]]/.test(h)?.72:z===Z.nm?1.035:1,w=g.measureText(h).width*k;o.push({h:h,x:x,w:w,k:k});x+=w+l});return{a:o,w:Math.max(0,x-l),z:z}}
function put(c,x,y){X.save();X.translate(x+c.x,y);X.scale(c.k,1);X.fillText(c.h,0,0);X.restore()}
function lay(){var h=AD.t.bh||130,g=document.createElement('canvas').getContext('2d'),xr=1220,l=AD.tx.ls;
AD.d.forEach(function(c){var b=gl(g,String(c.r),Z.rk,l).w+32+gl(g,c.n,Z.nm,l+1).w,a=gl(g,c.id,Z.id,l).w+(c.lb?27+gl(g,c.lb,Z.lb,l).w:0);xr=Math.max(xr,1220+b-510,591+a+72)});
xr+=(AD.t.bw||0)*1.96;L={s:130/255,sy:h/255,xr:xr};BH=h;BW=(xr-152)*L.s;BX=30;BY=30+34;CW=Math.round(BW+60);CH=Math.round(BY+BH+30);
if(!xb&&(cv.width!==CW*BSC||cv.height!==CH*BSC)){cv.width=CW*BSC;cv.height=CH*BSC}oc.width=Math.ceil(CW*SC);oc.height=Math.ceil(CH*SC);fit()}
// 사람: 머리가 배너 위로 나오고, 왼쪽 가장자리에 붉은 빛
function pic(c,a,rd){if(a<=0)return;var p=im(c),g=ox,s=L.s,x,y,w,h,k,M=BY-117*L.sy-(117*s-117*L.sy)*0;g.setTransform(SC,0,0,SC,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,CW,CH);
g.save();g.translate(BX-152*s,BY+BH-372*s);g.scale(s,s);var top=117+(372-117)-(BH/s);// 배너 윗선(사진 좌표)
g.beginPath();if(p&&!p.cut){g.moveTo(152,372);g.lineTo(152,top+141*L.sy/s);g.lineTo(284,top);g.lineTo(600,top);g.lineTo(600,372)}else{g.moveTo(152,372);g.lineTo(152,top+141*L.sy/s);g.lineTo(284-30*.94,top+30*L.sy/s);g.lineTo(215,-50);g.lineTo(600,-50);g.lineTo(600,372)}g.closePath();g.clip();
if(!p){g.fillStyle='#050506';g.beginPath();g.ellipse(368,top+72,62,80,0,0,7);g.fill();g.fillRect(338,top+120,60,70);g.beginPath();g.moveTo(190,372);g.quadraticCurveTo(206,top+178,338,top+166);g.lineTo(398,top+166);g.quadraticCurveTo(536,top+178,556,372);g.fill()}
else{if(p.f){k=116/(p.f.w*p.w);x=368-(p.f.x+p.f.w/2)*p.w*k;y=top+92-(p.f.y+p.f.h/2)*p.h*k}
else if(p.b){k=Math.min((BH/s+60)/p.b.h,400/p.b.w);x=368-(p.b.x+p.b.w/2)*k;y=372-(p.b.y+p.b.h)*k}
else{k=Math.max(408/p.w,(BH/s)/p.h);x=356-p.w*k/2;y=top}
w=p.w*k;h=p.h*k;if(y+h<372){var q=(372-y)/h;x=368-(368-x)*q;w*=q;h*=q}
g.imageSmoothingQuality='high';g.drawImage(p.c,x,y,w,h)}
g.globalCompositeOperation='destination-in';var q2=g.createLinearGradient(p&&!p.cut?400:520,0,p&&!p.cut?560:600,0);q2.addColorStop(0,'#000');q2.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q2;g.fillRect(100,-60,520,450);
g.globalCompositeOperation='source-atop';if(rd>0){g.globalAlpha=rd*.78;g.fillStyle='#5e1016';g.fillRect(100,-60,520,450);g.globalAlpha=1}g.restore();
X.save();X.globalAlpha=a;
if(!p||p.cut){var r=rim();X.globalAlpha=a*.75;X.drawImage(r,-2.2,-.6,CW,CH);X.globalAlpha=a}
X.drawImage(oc,0,0,CW,CH);X.restore()}
var rc0=document.createElement('canvas');
function rim(){var g=rc0.getContext('2d');rc0.width=Math.ceil(oc.width/3);rc0.height=Math.ceil(oc.height/3);g.drawImage(oc,0,0,rc0.width,rc0.height);g.globalCompositeOperation='source-in';var q=g.createLinearGradient(0,0,rc0.width*.34,0);q.addColorStop(.1,'#e0301c');q.addColorStop(.7,'#8e1a14');q.addColorStop(1,'rgba(60,8,8,0)');g.fillStyle=q;g.fillRect(0,0,rc0.width,rc0.height);g.globalCompositeOperation='source-over';return rc0}
// 첫 줄 글자는 한 글자씩 또렷해짐
function lt(G,x,y,af){X.font=fnt(G.z);ls(X,0);G.a.forEach(function(c,i){var a=af(i);if(a<=0)return;X.globalAlpha=a;put(c,x,y)});X.globalAlpha=1}
function row1(c,af){var t=AD.tx,l=t.ls,A=gl(X,c.id,Z.id,l),B=gl(X,c.lb||'',Z.lb,l),x=L.xr-72-(c.lb?27+B.w:0)-A.w+t.gx,y=t.gy+(DX()?0:10);X.textBaseline='alphabetic';X.fillStyle='#fff';lt(A,x,y+203,af);X.fillStyle='#e9501f';lt(B,x+A.w+27,y+205,af)}
// 바뀐 첫 줄: APP · 앱 그림 · 앱 이름
function row2(a){if(a<=0)return;var t=AD.tx,A=AD.app,y=176+t.gy,f='700 51px Pretendard,sans-serif',f1='700 50px Pretendard,sans-serif',w=mw(X,f,A[1],0)*1.13,w0=mw(X,f1,A[0],0)*.8,xe=L.xr-72+t.gx,x=xe-w,bx=x-(A[1]?138:112);X.save();X.globalAlpha=a;X.textBaseline='alphabetic';X.fillStyle='#f4f4f6';
X.save();X.translate(x,y+18);X.scale(1.13,1);X.font=f;X.fillText(A[1],0,0);X.restore();
X.save();X.translate(bx-32-w0,y+18);X.scale(.8,1);X.font=f1;X.fillText(A[0],0,0);X.restore();
X.lineWidth=6;X.lineJoin='round';X.lineCap='round';X.strokeStyle=LG(bx,y+32,bx+105,y-34,[[0,'#d3275f'],[.45,'#c03a68'],[.62,'#8fa9b0'],[1,'#a9dfe2']]);
var x0=bx+3,x1=bx+104,y0=y-33,y1=y+32,r=19;X.beginPath();X.moveTo(x1-22,y0);X.lineTo(x0+r,y0);X.quadraticCurveTo(x0,y0,x0,y0+r);X.lineTo(x0,y1-r);X.quadraticCurveTo(x0,y1,x0+r,y1);X.lineTo(x1-r,y1);X.quadraticCurveTo(x1,y1,x1,y1-r);X.lineTo(x1,y0+20);X.stroke();
X.fillStyle='#d8305c';X.beginPath();X.moveTo(x1-13,y0-5);X.lineTo(x1+11,y0-5);X.lineTo(x1,y0+14);X.closePath();X.fill();
X.strokeStyle='#d32b62';X.lineWidth=15;X.lineCap='butt';X.beginPath();X.moveTo(bx+23,y+17);X.lineTo(bx+23,y-6);X.quadraticCurveTo(bx+24,y-16,bx+33,y-13);X.quadraticCurveTo(bx+41,y-9,bx+46,y+5);X.quadraticCurveTo(bx+54,y+24,bx+62,y+5);X.quadraticCurveTo(bx+68,y-10,bx+76,y-13);X.quadraticCurveTo(bx+84,y-15,bx+84,y-4);X.lineTo(bx+84,y+17);X.stroke();X.restore()}
// 둘째 줄: 순위·이름. v<0 이면 사라지는 중, 아니면 나온 뒤 흐른 시간
function row3(c,a,v){var t=AD.tx,l=t.ls,A=gl(X,String(c.r),Z.rk,l),B=gl(X,c.n,Z.nm,l+1),W=A.w+32+B.w,x=L.xr-378-Math.max(0,W-510)/2-W/2+t.gx,y=t.gy+t.lh+(DX()?323:336);
X.textBaseline='alphabetic';X.fillStyle='#ea4a10';X.font=fnt(Z.rk);ls(X,0);
var ar=v==null?a:E((v-IN)/70),yr=y+(DX()?3:0)-(v==null?0:(1-E((v-IN)/110))*16);A.a.forEach(function(g){if(ar>0){X.globalAlpha=ar;put(g,x,yr)}});X.globalAlpha=1;
X.fillStyle='#f7f7f8';X.font=fnt(Z.nm);x+=A.w+32;
B.a.forEach(function(g,i){if(v==null){X.globalAlpha=a;put(g,x,y);return}
var e=(v-N0-i*NS)/ND;if(e<=0)return;e=Math.min(1,e);var dy=-96*Math.pow(1-e,2.6),o=Math.min(1,e*4),n=e<.6?5:1,j;
X.save();X.beginPath();X.rect(x+g.x-6,t.gy+t.lh+232,g.w+12,130);X.clip();for(j=0;j<n;j++){X.globalAlpha=o*(n>1?.42:1);put(g,x,y+dy-(n>1?(j-2)*(1-e)*7:0))}X.restore()});
X.globalAlpha=1}
function txt(fn){X.save();sp();fn();X.restore()}
function frame(g,t,bg){X=g;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,g.canvas.width,g.canvas.height);g.setTransform(SC,0,0,SC,0,0);if(bg){g.fillStyle=bg;g.fillRect(0,0,CW,CH)}
var S=tl(),q=S[0];S.forEach(function(r){if(t>=r.s)q=r});
var u=q.o+(t-q.s)/q.k,T0=(q.T-q.o)*q.k,half=q.s+T0+AD.t.hold/2-120,v2=t-half,ab=AD.app[0]||AD.app[1],
rd=u<IN?E(u/170):1-E((u-300)/130),off=u<IN?0:u<360?-84*E((u-IN)/110):-84*Math.exp(-(u-360)/170),xr=L.xr+(u>1500?0:off),
bar=u<IN?1:E((u-330)/120);
if(!q.p)g.globalAlpha=1;
banner(xr,rd);
if(u<IN){pic(q.p,1,0)}else pic(q.c,Math.min(1,.12+E((u-IN)/330)),1-E((u-430)/470));
bord(xr,rd,bar);
txt(function(){
if(u<IN){var b1=1-E((u-130)/70);if(ab)row2(b1);else row1(q.p,function(){return b1});row3(q.p,1-E((u-60)/120),null);return}
if(ab&&v2>0)row2(E((v2-130)/170));
if(!ab||v2<130)row1(q.c,function(i){var k=E((u-IN-i*16)/70);return ab&&v2>0?k*(1-E((v2-((i*5+2)%4)*16)/60)):k});
row3(q.c,1,u)})}
function drw(){frame(cx,tt,null)}
function tick(n){if(!pl)return;tt+=n-lt0;lt0=n;var e=tl().end;if(tt>=e)tt-=e;drw();requestAnimationFrame(tick)}
function play(){if(pl||xb)return;pl=1;lt0=performance.now();requestAnimationFrame(tick)}
function seg(d){var S=tl(),i=0;S.forEach(function(r,j){if(tt>=r.s)i=j});i=(i+d+S.length)%S.length;tt=S[i].s;play()}
function dl(b,ext,seen){var a=document.createElement('a'),n=new Date(),p=function(x){return String(x).padStart(2,'0')};a.href=URL.createObjectURL(b);a.download='showmethemoney_final_'+n.getFullYear()+p(n.getMonth()+1)+p(n.getDate())+'_'+p(n.getHours())+p(n.getMinutes())+p(n.getSeconds())+'.'+ext;a.spvDone=seen;a.click()}
function msg(t){$('aMsg').textContent=t;if($('amI')&&$('amd'))$('amI').textContent=t}
function savePngA(){var ec=document.createElement('canvas'),o=SC;SC=4;ec.width=CW*4;ec.height=CH*4;oc.width=ec.width;oc.height=ec.height;frame(ec.getContext('2d'),tt,null);SC=o;lay();drw();ec.toBlob(function(b){dl(b,'png')})}
function ab(){var w=$('animStage');if(w)w.classList.toggle('g',AD.bg==='g')}
function pz(){var b=$('aPause');if(!b)return;b.textContent=pl?'정지':'재생';b.disabled=!!xb}
$('aPause').onclick=function(){if(xb)return;if(pl){pl=0}else{pl=1;lt0=performance.now();requestAnimationFrame(tick)}pz();if(!pl)drw()};
function smmTab(t){var on=t==='파이널';$('st').hidden=on;$('animStage').hidden=!on;$('aTot').hidden=!on;$('aPause').hidden=!on;$('aSave').hidden=!on;document.querySelector('.ps-acts').classList.toggle('v3',on);$('previewSub').textContent=on?'파이널 영상 미리보기 · 자동 재생':'오른쪽에서 문구와 모양을 바로 수정해요 · 정지 화면';if(on){if(!pl&&!xb){pl=1;lt0=performance.now();requestAnimationFrame(tick)}pz()}else{pl=0;render();r2()}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function tot(){$('aTot').textContent=(tl().end/1000).toFixed(1)+'초 / 1회'}
function lst(){var h='';AD.d.forEach(function(c,j){h+='<div class="xc ait" data-j="'+j+'"><label>이름<input data-f="n" value="'+esc(c.n)+'"></label><label>순위<input data-f="r" type="number" value="'+esc(c.r)+'"></label><label>번호<input data-f="id" value="'+esc(c.id)+'"></label><label>요금 문구<input data-f="lb" value="'+esc(c.lb)+'"></label><label>사진<input data-f="img" type="file" accept="image/*"></label><div class="ops"><button type="button" data-u="-1">↑</button><button type="button" data-u="1">↓</button><button type="button" data-a="x">✕ 삭제</button></div></div>'});$('aLs').innerHTML=h;tot();setTimeout(function(){AD.d.forEach(function(c,j){var i=$('aLs').children[j];if(!c.img||!i)return;var m=i.querySelector('.upl-th img'),p=i.querySelector('.upl-th span'),n=i.querySelector('.upl-name');if(m){m.src=c.img;p.hidden=true;n.textContent=c.fn||''}})},60)}
function ui(){txUi();['hold','spd','bh','bw'].forEach(function(k){var e=$('a'+k);e.value=AD.t[k];e.oninput=function(){AD.t[k]=+e.value;lay();tot();if(!pl)drw()}});$('aFont').value=AD.font;['aApp0','aApp1'].forEach(function(k,i){$(k).value=AD.app[i];$(k).oninput=function(){AD.app[i]=this.value;if(!pl)drw()}});lay();lst();ab();drw()}
$('aLs').oninput=function(e){var t=e.target,j=+t.closest('.ait').dataset.j,f=t.dataset.f,c=AD.d[j];if(f==='img'){if(!t.files[0]){c.img='';if(!pl)drw();return}var r=new FileReader();r.onload=function(){c.img=r.result;c.fn=t.files[0]?t.files[0].name:'';if(!pl)drw()};r.readAsDataURL(t.files[0]);return}c[f]=f==='m'?+t.checked:f==='r'?+t.value:t.value;lay();tot();if(!pl)drw()};
$('aLs').onclick=function(e){var t=e.target,j=t.closest('.ait');if(!j||t.tagName!=='BUTTON')return;j=+j.dataset.j;
if(t.dataset.a&&AD.d.length>1)AD.d.splice(j,1);else if(t.dataset.u){var d=j+ +t.dataset.u;if(d<0||d>=AD.d.length)return;AD.d.splice(d,0,AD.d.splice(j,1)[0])}else return;tt=0;lay();lst();drw()};
$('aAd').onclick=function(){AD.d.push({n:'이름',r:AD.d.length+1,id:'#0011',lb:'(유료 100원)',img:''});lay();lst();drw()};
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
function sync(){cv.className=AD.bg==='g'?'g':'';[].forEach.call(box.querySelectorAll('[data-v]'),function(b){b.classList.toggle('on',b.dataset.v===AD.bg)});ab()}
function play(){cancelAnimationFrame(raf);total=tl().end;info.textContent='영상 길이 '+(total/1000).toFixed(1)+'초 · '+cv.width+'×'+cv.height;var t0;raf=requestAnimationFrame(function st(now){t0=t0||now;var t=now-t0;fr(Math.min(t,total));if(t<total)raf=requestAnimationFrame(st)})}
function lock(on){[].forEach.call(box.querySelectorAll('button:not(.pv-close)'),function(b){b.disabled=on})}
function close(){alive=false;cancelAnimationFrame(raf);box.remove();SC=BSC;lay();xb=0;if(was){pl=1;lt0=performance.now();requestAnimationFrame(tick)}pz();if(!pl)drw()}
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
