/* 다음 카페 편집칸 공용: 저장, 입력칸(data-k), 사진 여러 장, 카드 목록 */
window.DAUM=function(o){
var $=function(i){return document.getElementById(i)},S;
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
var K=[].slice.call(document.querySelectorAll('[data-k]'));
function persist(){try{localStorage.setItem(o.store,JSON.stringify(S))}catch(e){console.warn('저장 실패',e)}}
function thumbs(){if($('imgList'))$('imgList').innerHTML=S.imgs.map(function(s,i){return '<div class="ps-imgrow"><img src="'+s+'" alt=""><span>사진 '+(i+1)+'</span><button type="button" class="ps-ghost" data-img="'+i+'">삭제</button></div>'}).join('')}
function render(){$('cap').innerHTML=['cafe','board'].concat(K.map(function(e){return e.dataset.k})).filter(function(k,i,a){return a.indexOf(k)===i}).map(function(k){return '<div id="f'+k+'" style="white-space:pre-wrap">'+esc(S[k])+'</div>'}).join('')+'<div id="imgs">'+(S.imgs||[]).map(function(s){return '<img src="'+s+'" alt="" style="max-width:100%">'}).join('')+'</div>'+(o.html?o.html(S,esc):'');persist()}
function cards(){if(!o.card)return;$('list').innerHTML=S.list.map(function(x,i){return '<div class="xc" data-i="'+i+'">'+o.card(x,esc)+'<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>'}).join('')}
function set(){$('ratio').value=S.r;K.forEach(function(e){e.value=S[e.dataset.k]});thumbs();cards()}
function load(reset){if(reset)try{localStorage.removeItem(o.store)}catch(e){}S=null;try{S=!reset&&JSON.parse(localStorage.getItem(o.store))}catch(e){}if(!S)S=JSON.parse(JSON.stringify(o.def));set();render()}
function shrink(f){return new Promise(function(ok){var u=URL.createObjectURL(f),im=new Image();im.onload=function(){var k=Math.min(1,1080/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.88))};im.onerror=function(){ok('')};im.src=u})}
$('ratio').onchange=function(){S.r=this.value;render()};
K.forEach(function(e){e.addEventListener('input',function(){S[e.dataset.k]=e.value;render()})});
if($('img'))$('img').addEventListener('change',function(){var inp=this;Promise.all([].map.call(inp.files||[],shrink)).then(function(a){S.imgs=S.imgs.concat(a.filter(Boolean));inp.value='';thumbs();render()})});
if($('imgList'))$('imgList').addEventListener('click',function(e){var i=e.target.dataset.img;if(i==null)return;S.imgs.splice(+i,1);thumbs();render()});
var L=$('list');if(L){var at=function(t){return S.list[+t.closest('.xc').dataset.i]};
 L.addEventListener('input',function(e){var t=e.target,f=t.dataset.f;if(!f||t.type==='checkbox'||t.type==='file')return;at(t)[f]=t.value;render()});
 L.addEventListener('change',function(e){var t=e.target,f=t.dataset.f,x=f&&at(t);if(!f)return;if(t.type==='checkbox'){x[f]=t.checked?1:0;render()}else if(t.type==='file'){if(t.files[0])shrink(t.files[0]).then(function(u){x[f]=u;x.pic=1;render()});else{x[f]='';x.pic=0;render()}}});
 L.addEventListener('click',function(e){var a=e.target.dataset.a;if(!a)return;var i=+e.target.closest('.xc').dataset.i,m=S.list,j=a==='u'?i-1:i+1;if(a==='x')m.splice(i,1);else{if(j<0||j>=m.length)return;var q=m[i];m[i]=m[j];m[j]=q}cards();render()});
 $('add').onclick=function(){S.list.push(JSON.parse(JSON.stringify(o.add)));cards();render()}}
$('reset').onclick=function(){load(true)};
load(false);
};
