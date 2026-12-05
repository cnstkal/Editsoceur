(function(){
var $=function(i){return document.getElementById(i)},STORE='kakaostory-v1',S;
var DEF={nm:'김영우',tm:'19분 전',bt:'12:45',bat:'80',av:'',im:'',x:'10주년 지현이의 생일 파티!!\n"지현아, 생일 축하해^^"',lk:'23',cm:'19'};
function save(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
function render(){
$('kT').textContent=S.bt;$('kB').textContent=S.bat+'%';$('kN').textContent=S.nm;$('kTm').textContent=S.tm;$('kX').textContent=S.x;
$('kL').textContent='♥ '+S.lk;$('kC').textContent='💬 '+S.cm;
var a=$('kAv');a.style.backgroundImage=S.av?"url('"+S.av+"')":'';a.textContent=S.av?'':S.nm.charAt(0);
var m=$('kIm');m.hidden=!S.im;m.style.backgroundImage=S.im?"url('"+S.im+"')":''}
var F={iN:'nm',iTm:'tm',iT:'bt',iB:'bat',iX:'x',iL:'lk',iC:'cm'};
function set(){for(var k in F)$(k).value=S[F[k]]}
function load(r){if(r)try{localStorage.removeItem(STORE)}catch(e){}
try{var v=!r&&localStorage.getItem(STORE);S=v?JSON.parse(v):JSON.parse(JSON.stringify(DEF))}catch(e){S=JSON.parse(JSON.stringify(DEF))}
set();render()}
Object.keys(F).forEach(function(k){$(k).addEventListener('input',function(){S[F[k]]=this.value;save();render()})});
[['iAv','av'],['iIm','im']].forEach(function(p){$(p[0]).addEventListener('change',function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){S[p[1]]=r.result;save();render()};r.readAsDataURL(f)})});
$('delIm').onclick=function(){S.im='';$('iIm').value='';save();render()};
$('reset').onclick=function(){load(true)};
$('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
html2canvas($('kf'),{scale:6,useCORS:true,backgroundColor:'#fff',logging:false}).then(function(c){
c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='kakaostory.png';document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t})
}).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장 실패')})};
var tb=document.querySelectorAll('.ps-seg button'),pn=document.querySelectorAll('.ps-pn');
tb.forEach(function(b,i){b.onclick=function(){tb.forEach(function(x,k){x.classList.toggle('on',k===i);pn[k].hidden=k!==i})}});
load(false);
})();
