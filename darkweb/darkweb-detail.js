(function(){
var $=function(i){return document.getElementById(i)},STORE='darkweb-node-v1',S;
var DEF={tab:'DarkNode',url:'darknode7zq3k4n5r.onion/watch/9f4e2b',lg:'DarkNode',vt:'archive_1027',vw:'28,431',dt:'2016-10-27',cu:'00:00',to:'14:27',ts:'2016.10.27  02:41:36'};
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function save(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
function sec(t){var p=String(t).split(':').map(Number);return p.length>1&&!p.some(isNaN)?p[0]*60+p[1]:0}
function render(){
$('wTab').textContent=S.tab;$('wUrl').innerHTML=S.url.replace(/^([^\/]+)(.*)$/,function(a,b,c){return esc(b)+'<span style="color:#9a96a6">'+esc(c)+'</span>'});
$('wLg').textContent=S.lg;$('wVt').textContent=S.vt;$('wVm').textContent=S.vw+' views'+(S.dt?'  ·  '+S.dt:'');
$('wTs').textContent=S.ts;$('wTm').textContent=S.cu+' / '+S.to;
var t=sec(S.to);$('wPr').style.width=(t?Math.min(100,Math.max(.5,sec(S.cu)/t*100)):.5)+'%'}
var F={iTab:'tab',iUrl:'url',iLg:'lg',iVt:'vt',iVw:'vw',iDt:'dt',iCu:'cu',iTo:'to',iTs:'ts'};
function set(){for(var k in F)$(k).value=S[F[k]]}
function load(r){if(r)try{localStorage.removeItem(STORE)}catch(e){}
try{var v=!r&&localStorage.getItem(STORE);S=v?JSON.parse(v):JSON.parse(JSON.stringify(DEF))}catch(e){S=JSON.parse(JSON.stringify(DEF))}
set();render()}
Object.keys(F).forEach(function(k){$(k).addEventListener('input',function(){S[F[k]]=this.value;save();render()})});
$('reset').onclick=function(){load(true)};
$('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
html2canvas($('wf'),{scale:3,useCORS:true,backgroundColor:'#0f0e14',logging:false}).then(function(c){
c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='darkweb-detail.png';document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t})
}).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장 실패')})};
var tb=document.querySelectorAll('.ps-seg button'),pn=document.querySelectorAll('.ps-pn');
tb.forEach(function(b,i){b.onclick=function(){tb.forEach(function(x,k){x.classList.toggle('on',k===i);pn[k].hidden=k!==i})}});
load(false);
})();
