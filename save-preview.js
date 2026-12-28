/* 영상은 PC 에서도, 이미지는 모바일에서만: 저장 전에 미리보기 화면을 띄움.
   [저장]을 누르면 파일로 내려받고, 미리보기 이미지를 꾹 눌러 사진에 바로 저장할 수도 있음.
   페이지 코드의 a.click() / <a download> 를 가로채므로 페이지마다 따로 고칠 필요 없음. */
(function(){
if(window.__savePreview)return;window.__savePreview=true;
var mobile=window.matchMedia&&matchMedia('(hover:none) and (pointer:coarse)').matches||/iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

var P=HTMLAnchorElement.prototype,origClick=P.click,bypass=false,items=[],ov=null,held={};
function isVid(n){return /\.(mp4|webm)$/i.test(n||'')}
function isImg(a){
  var h=a.getAttribute('href')||'',n=(a.getAttribute('download')||'').toLowerCase();
  /* PC 는 영상만. 페이지가 이미 자기 미리보기를 보여 준 영상(a.spvDone)은 바로 저장 */
  if(!mobile)return !a.spvDone&&/^(blob|data):/i.test(h)&&/\.(mp4|webm)$/.test(n);
  if(/^data:image\//i.test(h))return true;
  return /^(blob|data):/i.test(h)&&/\.(png|jpe?g|webp|gif|mp4)$/.test(n);
}
/* 미리보기가 떠 있는 동안 페이지가 blob 주소를 지워도 쓸 수 있게 미룸 */
var revoke=URL.revokeObjectURL;
URL.revokeObjectURL=function(u){if(held[u]){held[u]=2;return}return revoke.call(URL,u)};
function release(){for(var u in held){if(held[u]===2)revoke.call(URL,u)}held={}}

function css(){
  if(document.getElementById('spv-css'))return;
  var s=document.createElement('style');s.id='spv-css';
  s.textContent='.spv{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,0);display:flex;align-items:flex-end;justify-content:center;transition:background .25s ease}'
  +'.spv.on{background:rgba(0,0,0,.55)}'
  +'.spv-card{width:100%;max-width:520px;background:#fff;border-radius:22px 22px 0 0;padding:10px 18px calc(env(safe-area-inset-bottom) + 18px);transform:translateY(100%);transition:transform .32s cubic-bezier(.2,.9,.3,1);box-shadow:0 -10px 40px rgba(0,0,0,.25);font-family:-apple-system,"Apple SD Gothic Neo",sans-serif}'
  +'.spv.on .spv-card{transform:none}'
  +'.spv-grab{width:40px;height:5px;border-radius:3px;background:#ddd;margin:0 auto 10px}'
  +'.spv-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}'
  +'.spv-hd b{font-size:17px;font-weight:700;color:#111}'
  +'.spv-hd button{width:32px;height:32px;border:0;border-radius:50%;background:#f2f3f5;color:#555;font-size:18px;line-height:32px;padding:0;cursor:pointer}'
  +'.spv-sc{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;background:#f2f3f5;border-radius:14px;padding:12px}'
  +'.spv-sc video{flex:0 0 100%;scroll-snap-align:center;display:block;width:100%;height:50vh;object-fit:contain}'
  +'.spv-sc img{flex:0 0 100%;scroll-snap-align:center;display:block;width:100%;height:56vh;object-fit:contain;-webkit-touch-callout:default!important;-webkit-user-select:auto!important;user-select:auto!important;pointer-events:auto!important}'
  +'.spv-tip{color:#8a8f98;font-size:13px;text-align:center;margin:12px 0}'
  +'.spv-bar{display:flex;gap:10px}'
  +'.spv-bar button{flex:1;height:52px;border:0;border-radius:14px;font:700 16px -apple-system,"Apple SD Gothic Neo",sans-serif;cursor:pointer}'
  +'.spv-open .try-btn{display:none!important}.spv-x{background:#f2f3f5;color:#333}.spv-s{background:#e8457a;color:#fff}';
  document.head.appendChild(s);
}
function open(){
  if(ov)return;css();
  ov=document.createElement('div');ov.className='spv';
  ov.innerHTML='<div class="spv-card"><div class="spv-grab"></div><div class="spv-hd"><b>저장 미리보기</b><button type="button" class="spv-c" aria-label="닫기">✕</button></div><div class="spv-sc"></div><div class="spv-tip">이미지를 꾹 눌러 사진에 바로 저장할 수도 있어요</div><div class="spv-bar"><button type="button" class="spv-x">취소</button><button type="button" class="spv-s">저장</button></div></div>';
  ov.querySelector('.spv-x').onclick=close;ov.querySelector('.spv-c').onclick=close;
  ov.querySelector('.spv-s').onclick=saveAll;
  ov.addEventListener('click',function(e){if(e.target===ov)close()});
  document.body.appendChild(ov);document.documentElement.classList.add('spv-open');
  requestAnimationFrame(function(){requestAnimationFrame(function(){ov&&ov.classList.add('on')})});
}
function close(){
  if(!ov)return;var o=ov;ov=null;o.classList.remove('on');document.documentElement.classList.remove('spv-open');
  setTimeout(function(){o.remove();release()},330);items=[];
}
function add(a){
  var it={href:a.getAttribute('href'),name:a.getAttribute('download')||'image.png'};
  if(/^blob:/i.test(it.href))held[it.href]=1;
  items.push(it);open();
  /* 페이지가 미리보기 안에 고르는 칸을 더할 때: a.spvExtra(칸, 파일 바꾸기(blob, 이름), 저장 단추) */
  var extra=a.spvExtra;
  var vid=isVid(it.name),img=document.createElement(vid?'video':'img');
  if(vid){img.muted=img.autoplay=img.loop=img.controls=img.playsInline=true;img.setAttribute('playsinline','');ov.querySelector('.spv-tip').textContent='영상을 확인하고 저장을 눌러 주세요'}
  else img.alt='';
  img.src=it.href;
  ov.querySelector('.spv-sc').appendChild(img);
  if(vid&&img.play){var pr=img.play();if(pr)pr.catch(function(){})}
  if(extra){var box=document.createElement('div');ov.querySelector('.spv-sc').after(box);
    extra(box,function(blob,name){var u=URL.createObjectURL(blob);held[u]=2;it.href=u;it.name=name;img.src=u;if(vid){var pr=img.play();if(pr)pr.catch(function(){})}},ov.querySelector('.spv-s'))}
  ov.querySelector('.spv-s').textContent=items.length>1?'저장 ('+items.length+'장)':'저장';
  /* blob 이미지는 길게 누르기 저장이 되도록 data 주소로 바꿔 둠 */
  if(!vid&&/^blob:/i.test(it.href))fetch(it.href).then(function(r){return r.blob()}).then(function(b){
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
