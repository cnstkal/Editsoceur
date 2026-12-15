(function(){
var $=function(i){return document.getElementById(i)};
var G=[['iTm','tm'],['iBt','bt'],['iNm','nm'],['iR','r']];
function pick(a){return a[Math.floor(Math.random()*a.length)]}
var _MS=['오늘 뭐해?','ㅋㅋㅋ 그래','내일 봐요!','진짜?? 대박','응 알겠어','식사 하셨어요?','ㅇㅋ','다음에 봬요'];
var DEF={r:'9:16',tm:'12:47',bt:'72',nm:'김민지',dt:'',av:'',m:[{d:'2026. 03. 04'},{t:pick(_MS)},{me:1,t:pick(_MS)},{t:pick(_MS),tm:'13:07'},{me:1,t:pick(_MS)},{t:pick(_MS),tm:'13:08'}]};
var S,STORE='editsoceur-everytime-dm-v1';
var AV='<svg class="av" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#f08a8a"/><ellipse cx="16" cy="30" rx="10" ry="8" fill="#fff"/><circle cx="16" cy="14" r="8" fill="#fdecec"/><circle cx="13" cy="13" r="1" fill="#f08a8a"/><circle cx="19" cy="13" r="1" fill="#f08a8a"/><path d="M13 16.500q3 2.500 6 0" stroke="#f08a8a" stroke-width="1.200" fill="none" stroke-linecap="round"/></svg>';
function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){console.warn('저장 실패',e)}}
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function shrinkImg(file,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var k=Math.min(1,640/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',0.85))};im.src=r.result};r.readAsDataURL(file)}
function render(){
EWide.set('#df',S.r);
$('eTm').textContent=S.tm;$('eBn').textContent=S.bt;$('eBu').style.width=(+S.bt||0)+'%';$('dNm').textContent=S.nm;$('dDt').style.display='none';
var h='',i=0,m=S.m;
while(i<m.length){if(m[i].d){h+='<div class="dv">'+esc(m[i].d)+'</div>';i++;continue}var j=i;while(j+1<m.length&&!m[j+1].d&&!m[j+1].me===!m[i].me)j++;
var me=!!m[i].me;
/* 말풍선 하나마다 .g 하나: 애니메이션에서 한 말풍선씩 올라오도록 */
for(var k=i;k<=j;k++){var x=m[k],first=k===i,last=k===j;
var tm=((last&&x.tm)||(me&&x.rd))?'<span class="tm">'+(me&&x.rd?'<span class="rdn">1</span>':'')+esc(x.tm||'')+'</span>':'';
var b=x.img?('<div class="bbcol"><div class="bb img"><img src="'+x.img+'" alt=""></div>'+(x.t?'<div class="bb'+(me&&first?' f':'')+'">'+esc(x.t)+'</div>':'')+'</div>'):'<div class="bb'+(me&&first?' f':'')+'">'+esc(x.t)+'</div>';
var head=(!me&&first)?(S.av?'<i class="av" style="background:url('+S.av+') center/cover"></i>':AV)+'<div class="nm">'+esc(S.nm)+'</div>':'';
h+='<div class="g '+(me?'me':'rv')+(first?'':' gc')+'">'+head+'<div class="rw"'+(first?' style="margin-top:0"':'')+'>'+(me?tm+b:b+tm)+'</div></div>'}
i=j+1}
$('dL').innerHTML=h}
function list(){var h='';S.m.forEach(function(x,i){
var ops='<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div>';
if(x.d!==undefined){h+='<div class="xc" data-i="'+i+'"><label>날짜선<input data-f="d" value="'+esc(x.d)+'"></label>'+ops+'</div>';return}
h+='<div class="xc" data-i="'+i+'"><div class="r2"><label>보낸 사람<select data-f="me"><option value="0"'+(x.me?'':' selected')+'>상대</option><option value="1"'+(x.me?' selected':'')+'>나</option></select></label><label>시간<input data-f="tm" value="'+esc(x.tm)+'"></label></div>'+
'<label class="chk"><input type="checkbox" data-f="rd"'+(x.rd?' checked':'')+'>안읽음</label>'+
'<label>내용<textarea rows="2" data-f="t">'+esc(x.t)+'</textarea></label>'+
'<label class="file">사진 보내기<input type="file" accept="image/*" data-f="img"></label>'+
(x.img?'<button type="button" class="xb sm" data-a="ri">사진 빼기</button>':'')+ops+'</div>'});
$('mlist').innerHTML=h}
function set(){G.forEach(function(p){$(p[0]).value=S[p[1]]})}
function load(reset){if(reset){try{localStorage.removeItem(STORE)}catch(e){}S=JSON.parse(JSON.stringify(DEF))}else{try{var s=localStorage.getItem(STORE);S=s?JSON.parse(s):JSON.parse(JSON.stringify(DEF));if(!S||!Array.isArray(S.m))throw 0;if(S.av===undefined)S.av=''}catch(e){S=JSON.parse(JSON.stringify(DEF))}}if(!S.r)S.r='9:16';set();list();render()}
G.forEach(function(p){$(p[0]).addEventListener('input',function(){S[p[1]]=this.value;persist();render()})});
var L=$('mlist'),ix=function(e){return +e.target.closest('.xc').dataset.i};
L.addEventListener('input',function(e){var f=e.target.dataset.f;if(!f||e.target.type==='checkbox'||e.target.type==='file')return;S.m[ix(e)][f]=e.target.value;persist();render()});
L.addEventListener('change',function(e){var t=e.target,f=t.dataset.f;if(!f)return;var i=ix(e);
if(t.type==='checkbox'){S.m[i][f]=t.checked?1:0;persist();render();return}
if(t.type==='file'){var file=t.files[0];if(!file)return;shrinkImg(file,function(url){S.m[i].img=url;persist();list();render()});return}
if(t.tagName==='SELECT'){S.m[i][f]=+t.value;persist();render();return}
});
L.addEventListener('click',function(e){var a=e.target.dataset.a;if(!a)return;var i=ix(e),m=S.m;
if(a==='ri'){delete m[i].img;persist();list();render();return}
if(a==='x')m.splice(i,1);else if(a==='u'&&i>0){var t=m[i];m[i]=m[i-1];m[i-1]=t}else if(a==='d'&&i<m.length-1){var t2=m[i];m[i]=m[i+1];m[i+1]=t2}
persist();list();render()});
$('addM').onclick=function(){S.m.push({me:Math.random()<.5?1:0,t:pick(_MS),tm:'13:10'});persist();list();render()};
$('addD').onclick=function(){S.m.push({d:'2026. 03. 04'});persist();list();render()};
$('iAv').addEventListener('change',function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){S.av=r.result;persist();render()};r.readAsDataURL(f)});
$('reset').onclick=function(){load(true)};
$('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){
var rz=EWide.unzoom($('df'));return (capChat($('df'),{scale:8,useCORS:true,backgroundColor:'#fff',logging:false})).finally(rz)}).then(function(c){
c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='everytime-dm.png';
document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t},'image/png')
}).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장에 실패했습니다.')})};
document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
load(false);
})();
