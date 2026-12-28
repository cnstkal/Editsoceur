/* 디시 글쓰기 편집칸 */
(function(){
var $=function(i){return document.getElementById(i)},STORE='editsoceur-dcinside-write-v1',S;
var DEF={r:'9:16',gal:'고양이 갤러리',star:true,head:'사진',nick:'ㅇㅇ',ip:'112.164',title:'집사 퇴근 기다리는 중',body:'현관 앞에서 안 움직이심',imgs:[]};
var K=[].slice.call(document.querySelectorAll('[data-k]'));
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){console.warn('저장 실패',e)}}
function render(){$('cap').innerHTML='<div class="gh'+(S.star?'':' nostar')+'"><div class="g">'+esc(S.gal)+'</div></div>'+['head','nick','ip','title'].map(function(k){return '<p id="w'+k+'">'+esc(S[k])+'</p>'}).join('')+'<div id="wbody" style="white-space:pre-wrap">'+esc(S.body)+'</div><div id="wimg">'+S.imgs.map(function(s){return '<img src="'+s+'" alt="" style="max-width:100%">'}).join('')+'</div>'}
function imgs(){$('imgList').innerHTML=S.imgs.map(function(s,i){return '<div class="ps-imgrow"><img src="'+s+'" alt=""><span>사진 '+(i+1)+'</span><button type="button" class="ps-ghost" data-img="'+i+'">삭제</button></div>'}).join('')}
function set(){$('ratio').value=S.r;$('gal').value=S.gal;$('star').checked=!!S.star;K.forEach(function(e){e.value=S[e.dataset.k]});imgs()}
function load(reset){if(reset)try{localStorage.removeItem(STORE)}catch(e){}try{var s=!reset&&localStorage.getItem(STORE);S=s?JSON.parse(s):JSON.parse(JSON.stringify(DEF));if(!Array.isArray(S.imgs))throw 0}catch(e){S=JSON.parse(JSON.stringify(DEF))}set();render()}
$('ratio').onchange=function(){S.r=this.value;persist();render()};$('gal').oninput=function(){S.gal=this.value;persist();render()};$('star').onchange=function(){S.star=this.checked;persist();render()};
K.forEach(function(e){e.addEventListener('input',function(){S[e.dataset.k]=e.value;persist();render()})});
$('img').addEventListener('change',function(){var inp=this,fs=[].slice.call(inp.files||[]);Promise.all(fs.map(function(f){return new Promise(function(ok){var u=URL.createObjectURL(f),im=new Image();im.onload=function(){var k=Math.min(1,1080/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.88))};im.onerror=function(){ok(null)};im.src=u})})).then(function(a){S.imgs=S.imgs.concat(a.filter(Boolean));inp.value='';persist();imgs();render()})});
$('imgList').addEventListener('click',function(e){var i=e.target.dataset.img;if(i==null)return;S.imgs.splice(+i,1);persist();imgs();render()});
$('reset').onclick=function(){load(true)};
load(false);
})();
