/* 편집칸만. 그림은 view/p/tinder-card.js 가 Edit_video 틴더로 그림 */
(function(){
var $=function(i){return document.getElementById(i)};
var DEF={iName:'떵',iAge:'28',iGoal:'진지한 연애',iPos:20,iPosX:50,iZoom:100};
var ed=document.querySelector('.editor'),g=[].slice.call(ed.querySelectorAll(':scope > .ps-pn')),bar=document.createElement('div');
bar.className='ps-seg';g.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=p.getAttribute('data-t');if(!i)b.className='on';b.onclick=function(){g.forEach(function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i)})};bar.appendChild(b)});ed.parentNode.insertBefore(bar,ed);
window.TDIMG='';
function redraw(){window.VW&&VW.redraw()}
function fill(){for(var k in DEF)$(k).value=DEF[k];$('iRecent').checked=true;redraw()}
$('iPhoto').addEventListener('change',function(){var f=this.files[0];if(!f){window.TDIMG='';redraw();return}var r=new FileReader();r.onload=function(){window.TDIMG=r.result;redraw()};r.readAsDataURL(f)});
$('reset').onclick=function(){window.TDIMG='';$('iPhoto').value='';fill();$('iPhoto').dispatchEvent(new Event('change',{bubbles:true}))};
fill();
})();
