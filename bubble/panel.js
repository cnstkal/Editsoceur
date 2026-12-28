/* 편집칸만. 그림은 view/p/bubble.js (Edit_video 버블 화면) */
(function(){
var ed=document.getElementById('buEd'),els=[].slice.call(ed.querySelectorAll('[data-k]')),imgs={};
function redraw(){window.VW&&VW.redraw()}
window.BUV=function(){return{text:els.map(function(e){return[e.getAttribute('data-k'),e.value]}),img:imgs}};
ed.addEventListener('input',function(e){if(e.target.type!=='file')redraw()});
ed.addEventListener('change',function(e){var t=e.target,k=t.getAttribute('data-slot');if(!k)return;var f=t.files[0];if(!f){delete imgs[k];redraw();return}
 var u=URL.createObjectURL(f),im=new Image();im.onload=function(){imgs[k]=im;redraw()};im.onerror=function(){alert('사진을 열지 못했어요.')};im.src=u});
document.getElementById('reset').onclick=function(){els.forEach(function(e){e.value=e.defaultValue});[].forEach.call(ed.querySelectorAll('[data-slot]'),function(i){i.value='';i.dispatchEvent(new Event('change',{bubbles:true}))});redraw()};
})();
