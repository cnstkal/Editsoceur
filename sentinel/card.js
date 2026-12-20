(function(){
var $=function(i){return document.getElementById(i)},QA=function(s){return [].slice.call(document.querySelectorAll(s))};
var DEF={en:'SENTINEL REGISTRATION CARD',ko:'센티넬 등록증',org:'국가 센티넬 관리국',orgEn:'National Sentinel Management Bureau',
 l1:'등록번호',l1e:'Registration No.',l2:'성명',l2e:'Name',l3:'연령',l3e:'Age',l4:'분류',l4e:'Classification',l5:'등급',l5e:'Rank',l6:'소속',l6e:'Affiliation',l7:'등록일',l7e:'Registration Date',
 no:'S-4728-1196',name:'정윤호',age:'29',cls:'센티넬 (Sentinel)',rank:'A',aff:'제3작전단',date:'2024.03.12',
 c1:'위 사람은 국가 센티넬 관리국에 정식 등록된 센티넬임을 증명합니다.',c2:'This certifies that the above person is a duly registered Sentinel',c3:'with the National Sentinel Management Bureau.',
 pz:100,px:50,py:50};
var TXT=Object.keys(DEF).filter(function(k){return !/^p[zxy]$/.test(k)});
var S={},PH=null,PW=0,PHh=0,ready=false,saveT=null;
function idb(mode,fn){try{var r=indexedDB.open('editsoceur-sentinel-card',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv')};r.onsuccess=function(){try{fn(r.result.transaction('kv',mode).objectStore('kv'))}catch(e){}}}catch(e){}}
function save(){if(!ready)return;clearTimeout(saveT);saveT=setTimeout(function(){idb('readwrite',function(os){os.put({S:S,PH:PH,PW:PW,PHh:PHh},'state')})},400)}
// 물결 무늬
(function(){var p='';for(var i=0;i<26;i++){var y=150+i*5;p+='<path d="M0 '+(y+40)+' C150 '+(y-30)+' 300 '+(y+60)+' 600 '+(y-10)+'" fill="none" stroke="#b8bccb" stroke-width=".6"/>'}$('wave').innerHTML=p})();
// 바코드: 등록번호로 막대 모양이 정해짐
function bars(){
 var s=S.no||'0',h=7,out=[],w=0;
 for(var i=0;i<s.length*9+20;i++){h=(h*31+s.charCodeAt(i%s.length)+i)%9973;out.push(1+h%4)}
 var html='',x=0,tot=0;out.forEach(function(v){tot+=v});var k=374/(tot);
 out.forEach(function(v,i){var px=v*k;html+=i%2?'<i style="width:'+px+'px;background:none"></i>':'<i style="width:'+px+'px"></i>'});
 $('bar').innerHTML=html;
}
function photo(){
 var el=$('photo');
 if(!PH){el.classList.remove('has');el.style.backgroundImage='';$('phTxt').style.display='';return}
 el.classList.add('has');$('phTxt').style.display='none';
 var W=414,H=518,base=Math.max(W/PW,H/PHh)*S.pz/100,iw=PW*base,ih=PHh*base;
 el.style.backgroundImage='url("'+PH+'")';el.style.backgroundSize=iw+'px '+ih+'px';
 el.style.backgroundPosition=(-(iw-W)*S.px/100)+'px '+(-(ih-H)*S.py/100)+'px';
}
function render(){
 TXT.forEach(function(k){QA('.rc [data-k="'+k+'"]').forEach(function(e){if(e!==document.activeElement)e.textContent=S[k]})});
 bars();photo();
 $('o_pz').textContent=S.pz+'%';$('o_px').textContent=S.px;$('o_py').textContent=S.py;
 fit();save();
}
function fit(){var box=$('fit'),cv=$('cv'),s=box.clientWidth/1569;cv.style.transform='scale('+s+')';box.style.height=1003*s+'px'}
TXT.forEach(function(k){var f=$('f_'+k);f.addEventListener('input',function(){S[k]=f.value;render()})});
['pz','px','py'].forEach(function(k){$('f_'+k).addEventListener('input',function(){S[k]=+this.value;render()})});
QA('.rc [data-k]').forEach(function(e){
 var k=e.getAttribute('data-k');
 e.style.setProperty('font-size',getComputedStyle(e).fontSize,'important'); // 공통 스크립트의 16px 고정 막기
 e.contentEditable='true';e.spellcheck=false;
 e.addEventListener('input',function(){S[k]=e.innerText.replace(/\n/g,' ');$('f_'+k).value=S[k];if(k==='no')bars();save()});
 e.addEventListener('keydown',function(ev){if(ev.key==='Enter'){ev.preventDefault();e.blur()}});
 e.addEventListener('paste',function(ev){ev.preventDefault();document.execCommand('insertText',false,(ev.clipboardData||window.clipboardData).getData('text/plain').replace(/\s*\n\s*/g,' '))});
 e.addEventListener('blur',function(){e.textContent=S[k]});
});
function setPhoto(file){
 if(!file){PH=null;render();return}
 if(!/^image\//.test(file.type))return;
 var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){
  var c=document.createElement('canvas'),s=Math.min(1,1400/Math.max(im.width,im.height));
  c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  PH=c.toDataURL('image/jpeg',.92);PW=c.width;PHh=c.height;S.pz=100;S.px=50;S.py=50;syncF();render()};im.src=r.result};r.readAsDataURL(file);
}
$('f_photo').addEventListener('change',function(){setPhoto(this.files&&this.files[0])});
$('photo').addEventListener('click',function(){$('f_photo').click()});
document.addEventListener('paste',function(e){if(e.target.closest&&e.target.closest('[contenteditable]'))return;var it=[].slice.call((e.clipboardData||{}).items||[]).filter(function(x){return x.kind==='file'&&/^image\//.test(x.type)})[0];if(!it)return;e.preventDefault();setPhoto(it.getAsFile())});
function syncF(){Object.keys(DEF).forEach(function(k){$('f_'+k).value=S[k]})}
function load(st){
 S=JSON.parse(JSON.stringify(DEF));PH=null;
 if(st){for(var k in st.S)if(k in DEF)S[k]=st.S[k];PH=st.PH||null;PW=st.PW||0;PHh=st.PHh||0}
 syncF();render();
}
$('reset').onclick=function(){if(confirm('처음 내용으로 되돌릴까요? (넣은 사진도 지워져요)'))load(null)};
$('pvBtn').onclick=function(){var on=document.body.classList.toggle('pvmode');this.textContent=on?'편집 모드':'미리보기 모드';setTimeout(fit,0)};
$('savePng').onclick=function(){
 var cv=$('cv'),old=cv.style.transform;
 if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
 cv.style.transform='none';cv.classList.add('exporting');
 html2canvas(cv,{scale:2,backgroundColor:null,useCORS:true,width:1569,height:1003}).then(function(c){
  cv.style.transform=old;cv.classList.remove('exporting');
  var a=document.createElement('a');a.download='sentinel-card.png';a.href=c.toDataURL('image/png');a.click();
 }).catch(function(){cv.style.transform=old;cv.classList.remove('exporting')});
};
window.addEventListener('resize',fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
load(null);
var done=false,fin=function(st){if(done)return;done=true;if(st)load(st);ready=true};
setTimeout(function(){fin(null)},1500);
idb('readonly',function(os){var g=os.get('state');g.onsuccess=function(){fin(g.result)};g.onerror=function(){fin(null)}});
})();
