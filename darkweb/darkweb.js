(function(){
var $=function(i){return document.getElementById(i)},STORE='darkweb-v1',S;
var V=[['12:36','41,392'],['18:20','78,115'],['09:14','35,221'],['27:08','102,847'],['14:52','56,030'],['21:07','23,918'],['08:45','64,772'],['33:19','91,204']];
var DEF={tab:'DarkPlay – Private Video',url:'darkplay7zq3k4n5r.onion',lg:'DarkPlay',tg:'Private Adult Videos',bs:'Only for members',sc:'New Videos',v:V.map(function(x,i){return{t:'Video title '+(i+1),d:x[0],w:x[1],b:1}})};
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function save(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
function logo(t){var h=Math.ceil(t.length/2);return esc(t.slice(0,h))+'<span style="color:#8a4fc0">'+esc(t.slice(h))+'</span>'}
function render(){
$('dTab').textContent=S.tab;$('dUrl').textContent=S.url;$('dTg').textContent=S.tg;$('dBs').textContent=S.bs;$('dSc').textContent=S.sc;
var m=S.lg.match(/^([A-Z][a-z]+)([A-Z].*)$/);$('dLg').innerHTML=m?esc(m[1])+'<span style="color:#8a4fc0">'+esc(m[2])+'</span>':logo(S.lg);
$('dBn').innerHTML=m?esc(m[1])+'<span style="color:#9b5fd0">'+esc(m[2])+'</span>':esc(S.lg);
$('dG').innerHTML=S.v.map(function(x){return'<a class="video-card" href="darkweb-detail.html"><div class="th"><b>'+esc(x.d)+'</b></div><div class="ti'+(+x.b?' bl':'')+'">'+esc(x.t)+'</div><div class="vw">👁 '+esc(x.w)+' views</div></a>'}).join('')}
function list(){$('mlist').innerHTML=S.v.map(function(x,i){return'<div class="mc" data-i="'+i+'"><label>제목<input data-f="t" value="'+esc(x.t)+'"></label><div class="row"><label>길이<input data-f="d" value="'+esc(x.d)+'"></label><label>조회수<input data-f="w" value="'+esc(x.w)+'"></label><label>제목 블러<select data-f="b"><option value="1"'+(+x.b?' selected':'')+'>켜짐</option><option value="0"'+(+x.b?'':' selected')+'>꺼짐</option></select></label></div><div class="row"><button type="button" class="mb" data-a="u">↑</button><button type="button" class="mb" data-a="d">↓</button><button type="button" class="mb" data-a="x">✕</button></div></div>'}).join('')}
var F={iTab:'tab',iUrl:'url',iLg:'lg',iTg:'tg',iBs:'bs',iSc:'sc'};
function set(){for(var k in F)$(k).value=S[F[k]]}
function load(r){if(r)try{localStorage.removeItem(STORE)}catch(e){}
try{var v=!r&&localStorage.getItem(STORE);S=v?JSON.parse(v):JSON.parse(JSON.stringify(DEF));if(!Array.isArray(S.v))throw 0}catch(e){S=JSON.parse(JSON.stringify(DEF))}
set();list();render()}
Object.keys(F).forEach(function(k){$(k).addEventListener('input',function(){S[F[k]]=this.value;save();render()})});
var L=$('mlist'),ix=function(e){return +e.target.closest('.mc').dataset.i};
function ed(e){var f=e.target.dataset.f;if(!f)return;S.v[ix(e)][f]=e.target.value;save();render()}
L.addEventListener('input',ed);L.addEventListener('change',ed);
L.addEventListener('click',function(e){var a=e.target.dataset.a;if(!a)return;var i=ix(e),m=S.v,t;
if(a==='x')m.splice(i,1);else if(a==='u'&&i>0){t=m[i];m[i]=m[i-1];m[i-1]=t}else if(a==='d'&&i<m.length-1){t=m[i];m[i]=m[i+1];m[i+1]=t}
save();list();render()});
$('addM').onclick=function(){S.v.push({t:'Video title',d:'10:00',w:'10,000',b:1});save();list();render()};
$('reset').onclick=function(){load(true)};
$('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
html2canvas($('df'),{scale:3,useCORS:true,backgroundColor:'#14121b',logging:false}).then(function(c){
c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='darkweb.png';document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t})
}).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장 실패')})};
var tb=document.querySelectorAll('.ps-seg button'),pn=document.querySelectorAll('.ps-pn');
tb.forEach(function(b,i){b.onclick=function(){tb.forEach(function(x,k){x.classList.toggle('on',k===i);pn[k].hidden=k!==i})}});
load(false);
})();
