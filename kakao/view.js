/* 미리보기: lib/(Edit_video 카카오톡 그림)를 캔버스 하나에 그림. 편집칸은 각 화면 js 가 그대로 맡고 여기엔 값만 넘긴다.
   KV.draw(그리는 함수) · KV.img(열쇠,자료주소) · KV.png(파일이름,단추) */
(function(){
K.O.opt=K.O.opt||{};
var TOP=44; /* 상단바(시계·배터리) 자리는 잘라 냄(사용자 요청) */
var cv=document.getElementById('cv'),cx=cv.getContext('2d'),fn=null,wait=0,imgs={};
cv.height=(852-TOP)*3;cv.style.cssText='display:block;width:100%;max-width:390px;height:auto;margin:0 auto';
function frame(ctx,bg){K.O.touch=!!(KV.anim&&window.TOUCH&&TOUCH.on());K.O.bare=square();K.O.nobar=true;K.render(ctx,{id:'v',box:[393,852],full:1,dur:1,own:true,hold:null,draw:function(){K.clip(0,0,393,852-TOP,square()?0:55,function(){K.G({dy:-TOP},fn)})}},0,{exit:false,bg:bg})}
function now(){wait=0;if(fn)frame(cx)}
function redraw(){if(!wait)wait=requestAnimationFrame(now)}
K.O.opt=K.O.opt||{};
/* 화면 모서리(둥글게·각지게): 카카오톡 모든 화면의 기본 탭에 넣고, 고른 값은 화면끼리 같이 씀 */
function square(){try{return localStorage.getItem('kakao_corner')!=='round'}catch(e){return true}}
document.addEventListener('DOMContentLoaded',function(){var pane=document.querySelector('.ps-pn[data-t="기본"]');if(!pane)return;
 var l=document.createElement('label'),s=document.createElement('select');l.textContent='화면 모서리';s.setAttribute('data-nokeep','');s.id='corner';
 [['sq','각지게 (꽉 차게)'],['round','둥글게']].forEach(function(o){var x=document.createElement('option');x.value=o[0];x.textContent=o[1];s.append(x)});
 s.value=square()?'sq':'round';s.onchange=function(){try{localStorage.setItem('kakao_corner',s.value)}catch(e){}redraw()};l.append(s);
 pane.prepend(l)});
var KV=window.KV={
 draw:function(f){fn=f;now()},redraw:redraw,frame:frame,square:square,
 img:function(k,u){if(!u){delete K.O.img[k];delete imgs[k];return redraw()}var o=imgs[k];if(o&&o.u===u){if(o.im.complete&&o.im.naturalWidth)K.O.img[k]=o.im;return o.im}var im=new Image();o=imgs[k]={u:u,im:im};im.onload=function(){if(imgs[k]===o){K.O.img[k]=im;redraw()}};im.src=u;return im},
 pic:function(u){if(!u)return null;var k='_'+u; /* 사진이 많아도 서로 섞이지 않게 내용 전체를 열쇠로 */KV.img(k,u);return K.O.img[k]||null},
 png:function(name,b){var t=b.textContent;b.disabled=true;b.textContent='저장 중...';(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){now();cv.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=name+'.png';document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t},'image/png')})}};
if(document.fonts){[400,500,600,700,800].forEach(function(w){document.fonts.load(w+' 17px Pretendard','가A').then(redraw,function(){})});document.fonts.ready.then(redraw);document.fonts.addEventListener('loadingdone',redraw)}
})();
