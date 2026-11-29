(function(){
var $=function(i){return document.getElementById(i)},ov=$('ov'),
P=[['무반주 랩 미션',''],['[본선] 제이통 X 허키','나우아임영 & Royal 44 〈KISS KISS KISS〉'],['[세미파이널] 제이통 X 허키','나우아임영 〈Animal〉']];
function cur(){return $('md').value==='1'?$('ov2'):ov}
function fit(){var st=$('st'),o=cur(),k=Math.min(1,(st.clientWidth-24)/o.offsetWidth);$('fit').style.transform='scale('+k+')';st.style.minHeight=cur()===$('ov2')?'0px':'';st.style.height=o.offsetHeight*k+24+'px'}
function render(){
// 좌표는 방송 원본 캡처의 픽셀 기준 (로고 폭 156.7px = 20em)
var t=+$('ty').value,f=$('fs').value/100,op=$('op').value/100,px=16,U=20/156.7,
X=function(x){return .5+(x-6.3)*U},Y=function(y){return .5+(y-19.7)*U};
ov.className='ov';ov.style.fontSize=px+'px';
var a=$('x1'),b=$('x2'),mw=0;
a.textContent=$('t1').value;b.textContent=t?$('t2').value:'';
a.style.color=$('c1').value;b.style.color=$('c2').value;b.style.display=t?'':'none';
[[a,t?10:19.05],[b,10]].forEach(function(q){q[0].style.fontSize=q[1]*U*f+'em';if(q[0].style.display!=='none')mw=Math.max(mw,q[0].offsetWidth/px/U)});
var R=Math.max(215,180.5+mw+22+($('bw').value-46.7)*3);
var tw=R-202.5,tx=$('tx');
[a,b].forEach(function(e){var s=parseFloat(e.style.fontSize);while(e.offsetWidth>(tw+14)*U*px&&s>.4){s-=.03;e.style.fontSize=s+'em'}});
tx.style.left=X(180.5-20)+ +$('tp').value+'em';tx.style.width=(tw+40)*U+'em';
tx.style.top=Y(35)+'em';tx.style.height=25*U+'em';tx.style.right=tx.style.bottom='auto';
var W=R+4,w=W*U,h=80*U,bs=$('bs');
bs.style.left=X(0)+'em';bs.style.top=Y(0)+'em';bs.style.width=w+'em';bs.style.height=h+'em';
function G(id,x1,y1,x2,y2,st){return '<linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'">'+st.map(function(s){return '<stop offset="'+s[0]+'" stop-color="'+s[1]+'" stop-opacity="'+(s[2]===undefined?1:s[2])+'"/>'}).join('')+'</linearGradient>'}
function P(p,fill,ex){return '<polygon points="'+p+'" fill="'+fill+'" '+(ex||'')+'/>'}
var at=function(x){return (x-150)/(R-150)},B=R-15.5;
bs.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="'+W*12+'" height="960" viewBox="0 0 '+W+' 80" preserveAspectRatio="none"><defs>'
+G('smm-f',0,34,0,60,[[0,'#343b44'],[.2,'#2b2c33'],[.65,'#18181e'],[1,'#0b0e13']])
+G('smm-t',150,0,R,0,[[0,'#050101'],[at(170),'#0b0501'],[at(183),'#a96c00'],[at(197),'#ff8c00'],[at(209),'#ff9430'],[at(228),'#f4581a'],[at(256),'#d23826'],[1,'#c42c1f']])
+G('smm-th',150,0,R,0,[[0,'#fff',0],[at(185),'#ffd25a',.25],[at(212),'#ffb57a',.8],[at(245),'#ff7a55',.35],[1,'#ff6a55',.15]])
+G('smm-b',150,0,B,0,[[0,'#c9301c'],[at(165)*(R-150)/(B-150),'#f2703f'],[.3,'#ff9a58'],[.55,'#ffd17b'],[.8,'#ffcf70'],[1,'#ffe6b0']])
+G('smm-r',R,36,B,64,[[0,'#a8641f'],[.35,'#8a4a18'],[.65,'#ffe2ac'],[1,'#ffc766']])
+'</defs>'
// 본체
+P('140,30 '+(R-.6)+',30 '+(R+.4)+',31.4 '+(R+.2)+',37.6 '+B+',64.6 140,64.6','url(#smm-f)','fill-opacity="'+op+'"')
// 윗선(왼쪽이 두껍고 207px에서 꺾임)
+P('140,29.6 '+(R-.6)+',29.6 '+(R+.2)+',30.8 '+(R-.8)+',33.7 208.2,33.7 206,35.8 140,35.8','url(#smm-t)')
+P('150,31.3 '+(R-1)+',31.3 '+(R-1)+',32.5 150,32.5','url(#smm-th)')
+'<polyline points="150,36.3 206.2,36.3 208.5,34.2 '+(R-1.2)+',34.2" fill="none" stroke="#050302" stroke-opacity=".75" stroke-width=".8"/>'
+'<line x1="150" y1="35.3" x2="204" y2="35.3" stroke="#d8b98a" stroke-opacity=".4" stroke-width=".5"/>'
// 아랫선
+P('140,59.2 '+(B+1.8)+',59.2 '+B+',60.7 140,60.7','#2c0b00')
+P('140,60.7 '+(B+1.6)+',60.7 '+(B-.1)+',63.1 140,63.1','url(#smm-b)')
+P('140,63.1 '+(B-.1)+',63.1 '+(B-1)+',64.8 140,64.8','#541700','fill-opacity=".95"')
// 오른쪽 사선
+'<polyline points="'+(R-3)+',34 '+(R-2.4)+',37.2 '+(B-1.3)+',60.8" fill="none" stroke="#2a0e03" stroke-width="2.2"/>'
+'<polyline points="'+(R-.9)+',31.5 '+(R-.4)+',37.5 '+(B-.1)+',63.2" fill="none" stroke="url(#smm-r)" stroke-width="1.7" stroke-linejoin="round"/>'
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
var w=document.createElement('div'),c=cur().cloneNode(true);
w.style.cssText='position:fixed;left:-99999px;top:0';c.removeAttribute('id');w.appendChild(c);document.body.appendChild(w);
html2canvas(c,{backgroundColor:null,scale:6,useCORS:true}).then(function(cv){w.remove();cv.toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=$('md').value==='1'?'showmethemoney_subtitle.png':'showmethemoney.png';a.click()})},function(){w.remove()});
};
(function(){var ed=document.querySelector('.editor'),g=[].slice.call(ed.querySelectorAll('.ps-pn')),bar=document.createElement('div');bar.className='ps-seg';
g.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=p.getAttribute('data-t');if(!i)b.className='on';else p.hidden=true;
b.onclick=function(){g.forEach(function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i)})};bar.appendChild(b)});
ed.parentNode.insertBefore(bar,ed)})();
function r2(){
// 좌표는 방송 원본 캡처의 픽셀 기준 (20px = 1em)
var U=.05,Wm=+$('w2').value,Nm=+$('nw').value,W=Wm/U,N=Nm/U,op=$('o2').value/100,m=$('md').value==='1',o2=$('ov2');
ov.style.position=m?'absolute':'';ov.style.left=ov.style.top=m?'0':'';ov.style.visibility=m?'hidden':'';o2.style.visibility=m?'':'hidden';
o2.style.fontSize=16+'px';
$('bn2').style.width=Wm+'em';$('bn2').style.height=70*U+'em';
function G(id,x1,y1,x2,y2,st){return '<linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'">'+st.map(function(s){return '<stop offset="'+s[0]+'" stop-color="'+s[1]+'"/>'}).join('')+'</linearGradient>'}
function P(p,fill,ex){return '<polygon points="'+p+'" fill="'+fill+'" '+(ex||'')+'/>'}
var a=N+42,B=W-50;
$('bs2').innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="'+W*5+'" height="350" viewBox="0 0 '+W+' 70" preserveAspectRatio="none"><defs>'
+G('smm-st',a-10,0,W,0,[[0,'#7d4a10'],[.09,'#b56b0f'],[.27,'#ff8010'],[.46,'#ff4104'],[.65,'#f30208'],[.8,'#b50a10'],[.91,'#55120f'],[1,'#8a1214']])
+G('smm-sb',N,0,B,0,[[0,'#d50607'],[.13,'#f4130d'],[.31,'#f33900'],[.51,'#fe6b0a'],[.7,'#f2920c'],[.85,'#a0660c'],[1,'#38280e']])
+G('smm-sr',W,1,B,69,[[0,'#d51412'],[.4,'#c2180f'],[.62,'#ff9d2a'],[.76,'#7a2a0c'],[1,'#e0150c']])
+G('smm-nl',40,0,0,66,[[0,'#ff9a14'],[.35,'#e8700c'],[.62,'#6a3a08'],[1,'#1c1004']])
+G('smm-nr',N+42,0,N,68,[[0,'#ffa81c'],[.28,'#d8600e'],[.52,'#c0141a'],[1,'#240507']])
+G('smm-nt',126,0,a,0,[[0,'#c80810'],[.25,'#fb0610'],[.62,'#b50a10'],[1,'#3c0c0c']])
+G('smm-nb',0,0,76,0,[[0,'#c77a0a'],[.55,'#ff9c12'],[1,'#f0600c']])
+'</defs>'
// 대사칸
+P((N+34)+',2 '+(W-1)+',2 '+(B-1)+',68 '+(N-4)+',68','#0d0b0e','fill-opacity="'+op*.77+'"')
+P((a-4)+',1 '+(W-.5)+',1 '+(W-2.5)+',5.8 '+(a-7)+',5.8','url(#smm-st)')
+P((N-1)+',64.6 '+(B+3)+',64.6 '+B+',69.2 '+(N-4)+',69.2','url(#smm-sb)')
+'<line x1="'+(W-.8)+'" y1="1.8" x2="'+(B+.4)+'" y2="68.6" stroke="url(#smm-sr)" stroke-width="2.8"/>'
// 이름칸
+P('40,0 '+(a-5)+',0 '+(a+.5)+',2.5 '+N+',69.5 102,69.5 96,66.5 0,66.5','#0c0b0c','fill-opacity="'+Math.min(1,op+.13)+'"')
+P('120,.4 '+(a-6)+',.4 '+(a-.5)+',2.8 '+(a-4)+',6.4 128,6.4 122,2.2 120,2.2','url(#smm-nt)')
+'<line x1="40" y1="1" x2="123" y2="1" stroke="#b9660c" stroke-width="1.8"/>'
+P('2,63 72,63 78,66.8 0,66.8','url(#smm-nb)')
+P('40,0 46,1 5,66.8 0,66.5','url(#smm-nl)')
+P((a-3)+',3 '+(a+.8)+',2.6 '+(N+.6)+',69 '+(N-5)+',69','url(#smm-nr)')
+'</svg>';
var s=$('bs2').firstChild;s.style.width=Wm+'em';s.style.height=70*U+'em';
var nm=$('nm'),dl=$('dl');
nm.style.left=20*U+'em';nm.style.width=Nm+'em';dl.style.left=Nm+'em';dl.style.width=Wm-Nm+'em';
$('y1').textContent=$('n1').value;$('y2').textContent=$('d1').value;
[[$('y1'),nm,Nm-2,1.9],[$('y2'),dl,Wm-Nm-5,2]].forEach(function(x){var k=$('fs2').value/100;x[0].style.fontSize=x[3]*k+'em';while(x[0].offsetWidth>x[2]*16&&k>.3){k-=.03;x[0].style.fontSize=x[3]*k+'em'}});
fit();
}
[].forEach.call(document.querySelectorAll('#md,#n1,#d1,#fs2,#w2,#nw,#o2'),function(e){var f=e.oninput;e.oninput=e.onchange=function(){if(f)f();r2()}});
window.addEventListener('resize',fit);window.addEventListener('load',fit);setTimeout(fit,300);
render();r2();
if(document.fonts)document.fonts.ready.then(function(){render();r2()});
})();
