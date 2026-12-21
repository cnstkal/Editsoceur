/* 모바일 전용: 이미지 저장 전에 미리보기 화면을 띄움.
   [저장]을 누르면 파일로 내려받고, 미리보기 이미지를 꾹 눌러 사진에 바로 저장할 수도 있음.
   페이지 코드의 a.click() / <a download> 를 가로채므로 페이지마다 따로 고칠 필요 없음. */
(function(){
if(window.__savePreview)return;window.__savePreview=true;
var mobile=window.matchMedia&&matchMedia('(hover:none) and (pointer:coarse)').matches||/iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
if(!mobile)return;

var P=HTMLAnchorElement.prototype,origClick=P.click,bypass=false,items=[],ov=null,held={};
function isImg(a){
  var h=a.getAttribute('href')||'',n=(a.getAttribute('download')||'').toLowerCase();
  if(/^data:image\//i.test(h))return true;
  return /^(blob|data):/i.test(h)&&/\.(png|jpe?g|webp|gif)$/.test(n);
}
/* 미리보기가 떠 있는 동안 페이지가 blob 주소를 지워도 쓸 수 있게 미룸 */
var revoke=URL.revokeObjectURL;
URL.revokeObjectURL=function(u){if(held[u]){held[u]=2;return}return revoke.call(URL,u)};
function release(){for(var u in held){if(held[u]===2)revoke.call(URL,u)}held={}}

function css(){
  if(document.getElementById('spv-css'))return;
  var s=document.createElement('style');s.id='spv-css';
  s.textContent='.spv{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.82);display:flex;flex-direction:column;opacity:0;transition:opacity .22s ease;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}'
  +'.spv.on{opacity:1}'
  +'.spv-sc{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:calc(env(safe-area-inset-top) + 56px) 18px 18px;display:flex;flex-direction:column;align-items:center;gap:16px}'
  +'.spv-sc img{display:block;max-width:100%;height:auto;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.5);background:repeating-conic-gradient(#ddd 0 25%,#fff 0 50%) 0 0/16px 16px;transform:scale(.86) translateY(24px);opacity:0;transition:transform .34s cubic-bezier(.2,.9,.3,1.2),opacity .25s ease;-webkit-touch-callout:default!important;-webkit-user-select:auto!important;user-select:auto!important;pointer-events:auto!important}'
  +'.spv.on .spv-sc img{transform:none;opacity:1}'
  +'.spv-tip{color:rgba(255,255,255,.75);font:500 13px/1.4 -apple-system,"Apple SD Gothic Neo",sans-serif;text-align:center;padding:0 18px 10px}'
  +'.spv-bar{display:flex;gap:10px;padding:0 18px calc(env(safe-area-inset-bottom) + 18px)}'
  +'.spv-bar button{flex:1;height:52px;border:0;border-radius:14px;font:700 16px -apple-system,"Apple SD Gothic Neo",sans-serif;cursor:pointer}'
  +'.spv-x{background:rgba(255,255,255,.16);color:#fff}.spv-s{background:#e8457a;color:#fff}';
  document.head.appendChild(s);
}
function open(){
  if(ov)return;css();
  ov=document.createElement('div');ov.className='spv';
  ov.innerHTML='<div class="spv-sc"></div><div class="spv-tip">이미지를 꾹 눌러 사진에 저장할 수도 있어요</div><div class="spv-bar"><button type="button" class="spv-x">닫기</button><button type="button" class="spv-s">저장</button></div>';
  ov.querySelector('.spv-x').onclick=close;
  ov.querySelector('.spv-s').onclick=saveAll;
  ov.addEventListener('click',function(e){if(e.target===ov||e.target.classList.contains('spv-sc'))close()});
  document.body.appendChild(ov);
  requestAnimationFrame(function(){requestAnimationFrame(function(){ov&&ov.classList.add('on')})});
}
function close(){
  if(!ov)return;var o=ov;ov=null;o.classList.remove('on');
  setTimeout(function(){o.remove();release()},230);items=[];
}
function add(a){
  var it={href:a.getAttribute('href'),name:a.getAttribute('download')||'image.png'};
  if(/^blob:/i.test(it.href))held[it.href]=1;
  items.push(it);open();
  var img=document.createElement('img');img.alt='';img.src=it.href;
  ov.querySelector('.spv-sc').appendChild(img);
  ov.querySelector('.spv-s').textContent=items.length>1?'저장 ('+items.length+'장)':'저장';
  /* blob 이미지는 길게 누르기 저장이 되도록 data 주소로 바꿔 둠 */
  if(/^blob:/i.test(it.href))fetch(it.href).then(function(r){return r.blob()}).then(function(b){
    var fr=new FileReader();fr.onload=function(){img.src=fr.result};fr.readAsDataURL(b);
  }).catch(function(){});
}
function saveAll(){
  var list=items.slice();
  list.forEach(function(it,i){setTimeout(function(){
    var a=document.createElement('a');a.href=it.href;a.download=it.name;
    document.body.appendChild(a);bypass=true;try{origClick.call(a)}finally{bypass=false}a.remove();
    if(i===list.length-1)setTimeout(close,300);
  },i*350)});
}
P.click=function(){
  if(!bypass&&this.hasAttribute&&this.hasAttribute('download')&&isImg(this)){add(this);return}
  return origClick.apply(this,arguments);
};
/* 사용자가 직접 누르는 <a download> 링크 */
document.addEventListener('click',function(e){
  if(bypass||!e.target||!e.target.closest)return;
  var a=e.target.closest('a[download]');
  if(a&&isImg(a)){e.preventDefault();e.stopImmediatePropagation();add(a)}
},true);
})();
