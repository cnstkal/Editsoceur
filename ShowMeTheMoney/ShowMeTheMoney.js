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
var stl=document.createElement('style');stl.textContent="#ov3{display:none;position:relative;width:600px;height:120px}#cv{display:block;width:600px;height:120px}\n.am #ov3{display:block}.am .ov{visibility:hidden!important;position:absolute!important;left:0;top:0}\n.am-b{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.am-b button,.fb{border:0;border-radius:8px;padding:8px 10px;font:inherit;font-size:13px;background:#eef0f4;color:#111;cursor:pointer}\n.ait{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:8px;margin:6px 0;border-radius:10px;background:#f4f5f8}.ait input:not([type=checkbox]):not([type=file]){width:100%;min-width:0}.ait>span:first-child,.ait>input[type=file],.ait>span:last-child{grid-column:span 2}\n";stl.textContent+="#amd{position:fixed;inset:0;background:rgba(0,0,0,.65);display:none;align-items:center;justify-content:center;z-index:99}#amd.on{display:flex}.amb{background:#fff;border-radius:28px;padding:16px;width:min(960px,94vw);box-sizing:border-box}#amS{border-radius:18px;overflow:hidden;padding:24px 0}#amS.g{background:#00b140}#amS.t{background:repeating-conic-gradient(#e3e5ea 0 25%,#fff 0 50%) 0 0/20px 20px}#amC{width:100%;height:auto;display:block}.amr{display:flex;gap:8px;margin-top:10px}.amr button{flex:1;border:0;border-radius:12px;padding:12px;font:inherit;font-size:13px;font-weight:700;background:#f1f2f5;color:#111;cursor:pointer}.amr button.on{background:#fde6ee;color:#e8457c;outline:2px solid #e8457c}.amr .pk{background:#e8457c;color:#fff}#amI{text-align:center;font-size:12px;color:#555;margin:8px 0 0}\n.ps-acts{grid-template-columns:1fr 1fr}#aMode,#savePng{grid-column:auto}#aPrev{order:-2}#aMode{order:-1}\n";document.head.appendChild(stl);
var AM=0,AK='smmGF',cv=$('cv'),cx=cv.getContext('2d'),oc=document.createElement('canvas'),ox=oc.getContext('2d'),CW=600,CH=120,IMC={},X=cx,tt=0,pl=0,lt0=0,xb=0,
PH='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#2a2a30"/><circle cx="50" cy="38" r="18" fill="#777"/><path d="M12 100q4-32 38-32t38 32z" fill="#555"/></svg>'),
AD={t:{hold:2200,spd:1,pd:250,td:500,wipe:700},bg:'g',d:[{n:'나우아임영',r:4,id:'#0011',lb:'(유료 100원)',m:0,img:''},{n:'김하온',r:5,id:'#0011',lb:'(유료 100원)',m:1,img:''},{n:'메이슨홈',r:1,id:'#0011',lb:'(유료 100원)',m:0,img:''}]},
BX=6,BY=6,BW=588,BH=107.5,IX=BX+BW*.015,IY=BY+BH*.03,IW=BW*.975,IH=BH*.9,AF='Pretendard,sans-serif';
oc.width=CW;oc.height=CH;
try{var s0=JSON.parse(localStorage.getItem(AK));if(s0&&s0.d&&s0.d.length)AD=s0}catch(e){}
function E(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
function im(s){s=s||PH;var m=IMC[s];if(!m){m=IMC[s]=new Image();m.onload=function(){if(!pl&&!xb)drw()};m.src=s}return m}
function tl(){var t=AD.t,k=1/t.spd,w=t.wipe*k,s=0,a=[];AD.d.forEach(function(c,j){var T=Math.max(1.6*w,w*.5+t.pd*k+(t.td+c.n.length*90)*k+.4*w);a.push({s:s,T:T,w:w,k:k,c:c,p:j?AD.d[j-1]:null,c0:w*.5+t.pd*k});s+=T+t.hold});a.end=s;return a}
function poly(x,y,w,h,a,b){X.beginPath();X.moveTo(x+w*a,y);X.lineTo(x+w,y);X.lineTo(x+w*b,y+h);X.lineTo(x,y+h);X.closePath()}
function banner(){var g=X.createLinearGradient(BX,0,BX+BW,0);g.addColorStop(0,'#ff9a14');g.addColorStop(.65,'#f30208');g.addColorStop(1,'#8a1214');X.fillStyle=g;poly(BX,BY,BW,BH,.11,.97);X.fill();X.fillStyle='#0d0b0e';poly(IX,IY,IW,IH,.115,.975);X.fill()}
function ln(c){X.save();X.textBaseline='middle';if('letterSpacing'in X)X.letterSpacing='-1px';var x0=IX+IW*.32,y=IY+IH*.27;X.font='800 34px '+AF;X.fillStyle='#fff';X.fillText(c.id,x0,y);var w=X.measureText(c.id).width;X.font='800 26px '+AF;X.fillStyle='#ff5a1f';X.fillText(c.lb,x0+w+14,y+1);X.restore()}
function ct(c,aP,aR,nf){
var B=function(a){if('filter'in X)X.filter=a<1?'blur('+((1-a)*7).toFixed(1)+'px)':'none'},x0=IX+IW*.32,y2=IY+IH*.76,m,w,r,sw,sh,rw,sc,nx,j,fs;
X.textBaseline='middle';if('letterSpacing'in X)X.letterSpacing='-1px';
if(aP>0){X.save();B(aP);X.globalAlpha=aP;poly(IX,IY,IW,IH,.115,.975);X.clip();m=im(c.img);w=IW*.27;r=Math.max(w/m.width,IH/m.height);sw=w/r;sh=IH/r;if(m.width)X.drawImage(m,(m.width-sw)/2,0,sw,sh,IX,IY,w,IH);X.restore()}
X.font='800 52px '+AF;rw=X.measureText(String(c.r)).width;fs=Math.min(52,52*(IW*.66-rw-20)/X.measureText(c.n).width);
if(aR>0){X.save();B(aR);X.globalAlpha=aR;sc=1+.6*(1-aR);X.translate(x0+rw/2,y2);X.scale(sc,sc);X.font='800 52px '+AF;X.fillStyle='#ff8a1a';X.fillText(String(c.r),-rw/2,0);X.restore()}
nx=x0+rw+20;X.font='800 '+fs+'px '+AF;for(j=0;j<c.n.length;j++){var a=nf(j);if(a<=0)continue;X.save();B(a);X.globalAlpha=a;X.font='800 '+fs+'px '+AF;X.fillStyle='#fff';X.fillText(c.n[j],nx+X.measureText(c.n.slice(0,j)).width,y2+(1-a)*14);X.restore()}
if('filter'in X)X.filter='none'}
function wipe(p){if(p<=0||p>=1)return;var a=Math.min(1,Math.sin(p*Math.PI)*1.6)*.85,yc=BY+(-.3+p*1.6)*BH,sw=CW*.1,x,cl=['#ff2fa8','#b4179e','#ff7ad0','#e01a8a'],wd=[.3,.2,.3,.2],i,g;
ox.globalCompositeOperation='source-over';ox.clearRect(0,0,CW,CH);for(x=0,i=0;x<CW;i=(i+1)%4){ox.fillStyle=cl[i];ox.fillRect(x,0,sw*wd[i]*1.7+1,CH);x+=sw*wd[i]*1.7}
ox.globalCompositeOperation='destination-in';g=ox.createLinearGradient(0,yc-.5*BH,0,yc+.5*BH);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'#000');g.addColorStop(1,'rgba(0,0,0,0)');ox.fillStyle=g;ox.fillRect(0,0,CW,CH);
X.save();poly(BX,BY,BW,BH,.11,.97);X.clip();X.globalAlpha=a;X.drawImage(oc,0,0);X.restore()}
function frame(g,t,bg){X=g;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,CW,CH);if(bg){g.fillStyle=bg;g.fillRect(0,0,CW,CH)}
var S=tl(),q=S[0],u,w,k,T=AD.t,v,a;S.forEach(function(r){if(t>=r.s)q=r});u=t-q.s;w=q.w;k=q.k;banner();ln(q.c);
if(u<q.c0){if(q.p){a=1-E(u/(w*.5));ct(q.p,a,a,function(){return a})}}
else{v=u-q.c0;ct(q.c,E(v/(w*.7)),E((v-T.td*k)/(w*.5)),function(j){return E((v-(T.td+j*90)*k)/(w*.4))})}
wipe(u/(1.6*w))}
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
frame(g,0,'#00b140');t0=performance.now();rc.start();msg('녹화 중… 이 탭을 닫거나 숨기지 마세요');
(function lp(){var t=performance.now()-t0;if(t>=S.end){rc.stop();return}frame(g,t,'#00b140');requestAnimationFrame(lp)})()}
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
function ab(){$('st').style.background=AM&&AD.bg==='g'?'#00b140':''}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function tot(){$('aTot').textContent=(tl().end/1000).toFixed(1)+'초 / 1회'}
function lst(){var h='';AD.d.forEach(function(c,j){h+='<div class="ait" draggable="true" data-j="'+j+'"><span>☰ '+(j+1)+'</span><input data-f="n" value="'+esc(c.n)+'" placeholder="이름"><input data-f="r" type="number" value="'+esc(c.r)+'" placeholder="순위"><input data-f="id" value="'+esc(c.id)+'" placeholder="ID"><input data-f="lb" value="'+esc(c.lb)+'" placeholder="라벨"><input data-f="img" type="file" accept="image/*"><span><button type="button" data-u="-1">▲</button><button type="button" data-u="1">▼</button><button type="button" data-x="1">✕</button></span></div>'});$('aLs').innerHTML=h;tot()}
function ui(){['hold','spd','pd','td','wipe'].forEach(function(k){var e=$('a'+k);e.value=AD.t[k];e.oninput=function(){AD.t[k]=+e.value;tot();if(!pl)drw()}});$('aBg').value=AD.bg;lst();ab();drw()}
$('aBg').onchange=function(){AD.bg=this.value;ab()};
$('aLs').oninput=function(e){var t=e.target,j=+t.closest('.ait').dataset.j,f=t.dataset.f,c=AD.d[j];if(f==='img'){var r=new FileReader();r.onload=function(){c.img=r.result;if(!pl)drw()};r.readAsDataURL(t.files[0]);return}c[f]=f==='m'?+t.checked:f==='r'?+t.value:t.value;tot();if(!pl)drw()};
$('aLs').onclick=function(e){var t=e.target,j=t.closest('.ait');if(!j||t.tagName!=='BUTTON')return;j=+j.dataset.j;
if(t.dataset.x&&AD.d.length>1)AD.d.splice(j,1);else if(t.dataset.u){var d=j+ +t.dataset.u;if(d<0||d>=AD.d.length)return;AD.d.splice(d,0,AD.d.splice(j,1)[0])}else return;tt=0;lst();drw()};
var dj;$('aLs').ondragstart=function(e){dj=+e.target.dataset.j};$('aLs').ondragover=function(e){e.preventDefault()};
$('aLs').ondrop=function(e){var t=e.target.closest('.ait');if(!t||dj==null)return;AD.d.splice(+t.dataset.j,0,AD.d.splice(dj,1)[0]);tt=0;lst();drw()};
$('aAd').onclick=function(){AD.d.push({n:'새 참가자',r:AD.d.length+1,id:'#0011',lb:'(유료 100원)',m:0,img:''});lst()};
$('aPl').onclick=play;$('aPa').onclick=function(){pl=0};$('aRs').onclick=function(){pl=0;tt=0;play()};$('aPv').onclick=function(){seg(-1)};$('aNx').onclick=function(){seg(1)};
$('aSk').oninput=function(){pl=0;tt=this.value/1000*tl().end;drw()};
$('aSv').onclick=function(){try{localStorage.setItem(AK,JSON.stringify(AD));msg('저장됨')}catch(e){msg('저장 실패(사진 용량 초과) - JSON 내보내기를 이용하세요')}};
$('aEx').onclick=function(){dl(new Blob([JSON.stringify(AD)],{type:'application/json'}),'json')};
$('aIm').onchange=function(){var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(!o.d||!o.d.length)throw 0;AD=o;tt=0;ui();msg('불러옴')}catch(e){msg('잘못된 파일')}};r.readAsText(this.files[0])};
$('aG').onclick=recG;$('aT').onclick=recT;
$('aMode').onclick=function(){AM=!AM;document.body.classList.toggle('am',AM);this.textContent=AM?'일반 모드':'애니메이션 설정';var b=document.querySelectorAll('.ps-seg button');[].forEach.call(b,function(x){if(AM?x.textContent==='애니메이션':x===b[0])x.click()});pl=0;ab();fit();if(AM)drw()};
if(document.fonts)document.fonts.load('800 36px Pretendard').then(function(){if(!pl)drw()});
var amd=document.createElement('div'),mr=0,ms=1,mb='g',mg;amd.id='amd';
amd.innerHTML='<div class="amb"><div id="amS" class="g"><canvas id="amC" width="600" height="120"></canvas></div><div class="amr" id="amSp"><button data-s=".5">느리게</button><button data-s="1" class="on">보통</button><button data-s="2">빠르게</button></div><div class="amr" id="amBg"><button data-b="g" class="on">그린스크린</button><button data-b="t">투명</button></div><p id="amI"></p><div class="amr"><button id="amX">닫기</button><button id="amR">다시 보기</button><button id="amV" class="pk">영상 저장</button></div></div>';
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
