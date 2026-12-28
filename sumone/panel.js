/* 편집칸만. 그림은 view/p/sumone.js (Edit_video 썸원 모션) */
(function(){
var $=function(i){return document.getElementById(i)};
var els=[].slice.call(document.querySelectorAll('#soEd [data-k]')),sp=$('oSp'),wr=$('oWr');
function redraw(){window.VW&&VW.redraw()}
/* 반려몽 목록은 그림 파일이 뜬 뒤에 채움 */
function species(){if(!sp||sp.options.length)return;if(!window.SOA){setTimeout(species,200);return}SOA.SPK.forEach(function(k,i){var o=document.createElement('option');o.value=i?k:'';o.textContent=SOA.SP[k].n;sp.appendChild(o)})}
window.SO={values:function(){var o={};if(sp){o.sp=sp.value;o.wr=wr.value}return{text:els.map(function(e){return[e.getAttribute('data-k'),e.value]}),opt:o}}};
$('soEd').addEventListener('input',redraw);$('soEd').addEventListener('change',redraw);
$('reset').onclick=function(){els.forEach(function(e){e.value=e.defaultValue});if(sp){sp.selectedIndex=0;wr.selectedIndex=0}redraw()};
species();
})();
