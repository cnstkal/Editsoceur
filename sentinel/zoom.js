/* 미리보기 돋보기 (포토샵 돋보기처럼): 돋보기를 켜고 누른 곳을 중심으로 확대 · 확대된 상태에서 끌어서 이동 · 축소/맞춤 */
(function(){
var box=document.getElementById('fit');if(!box)return;
var cv=box.firstElementChild,stage=box.parentNode;
var st=document.createElement('style');
st.textContent='.zm-in{position:absolute;left:0;top:0;width:100%;height:100%;transform-origin:0 0}'+
 '.zm-bar{display:flex;justify-content:flex-end;align-items:center;gap:6px;margin:12px 0 0}'+
 '.zm-bar button{display:flex;align-items:center;gap:6px;height:34px;padding:0 12px;border:0;border-radius:17px;background:rgba(20,28,40,.82);color:#fff;font:600 13px Pretendard,sans-serif;cursor:pointer}'+
 '.zm-bar button svg{width:16px;height:16px}'+
 '.zm-bar button.on{background:#e8457a}'+
 '.zm-bar button:disabled{opacity:.4;cursor:default}'+
 '.zm-bar b{min-width:44px;text-align:right;font:600 13px Pretendard,sans-serif;color:#8a8f98}'+
 '#fit.zm-mode{cursor:zoom-in;touch-action:none}#fit.zm-mode.zm-drag{cursor:grabbing}'+
 '#fit.zm-mode *{cursor:inherit!important}';
document.head.appendChild(st);
var wrap=document.createElement('div');wrap.className='zm-in';box.insertBefore(wrap,cv);wrap.appendChild(cv);
var bar=document.createElement('div');bar.className='zm-bar';
bar.innerHTML='<b id="zmPct">100%</b>'+
 '<button type="button" id="zmOut"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6"/></svg>축소</button>'+
 '<button type="button" id="zmFit">맞춤</button>'+
 '<button type="button" id="zmTool"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M11 8v6M8 11h6"/></svg>돋보기</button>';
stage.parentNode.insertBefore(bar,stage.nextSibling);
var $=function(i){return document.getElementById(i)};
var Z=1,tx=0,ty=0,MAX=8,mode=false;
function clamp(){var w=box.clientWidth,h=box.clientHeight;tx=Math.min(0,Math.max(w-w*Z,tx));ty=Math.min(0,Math.max(h-h*Z,ty))}
function apply(){clamp();wrap.style.transform=Z===1?'':'translate('+tx+'px,'+ty+'px) scale('+Z+')';$('zmPct').textContent=Math.round(Z*100)+'%';$('zmOut').disabled=Z===1;$('zmFit').disabled=Z===1}
function zoomAt(x,y,nz){nz=Math.max(1,Math.min(MAX,nz));var px=(x-tx)/Z,py=(y-ty)/Z;Z=nz;tx=box.clientWidth/2-px*Z;ty=box.clientHeight/2-py*Z;apply()}
function reset(){Z=1;tx=ty=0;apply()}
function setMode(on){mode=on;box.classList.toggle('zm-mode',on);$('zmTool').classList.toggle('on',on);if(on&&document.activeElement&&document.activeElement.blur)document.activeElement.blur()}
$('zmTool').onclick=function(){setMode(!mode)};
$('zmOut').onclick=function(){zoomAt(box.clientWidth/2,box.clientHeight/2,Z/2)};
$('zmFit').onclick=reset;
/* 돋보기 모드: 누르면(왼쪽 클릭) 그 자리 2배씩 확대, 오른쪽 클릭은 축소, 끌면 이동 (글자 편집은 막음) */
var down=null;
box.addEventListener('pointerdown',function(e){
 if(!mode&&Z===1)return;
 if(!mode)return;
 e.preventDefault();e.stopPropagation();
 var r=box.getBoundingClientRect();
 if(e.button===2){zoomAt(e.clientX-r.left,e.clientY-r.top,Z/2);return} // PC: 오른쪽 클릭은 그 자리 축소
 down={x:e.clientX,y:e.clientY,tx:tx,ty:ty,moved:false,rx:r.left,ry:r.top};
 try{box.setPointerCapture(e.pointerId)}catch(_){}
},true);
box.addEventListener('pointermove',function(e){
 if(!down)return;var dx=e.clientX-down.x,dy=e.clientY-down.y;
 if(!down.moved&&Math.abs(dx)+Math.abs(dy)>6&&Z>1){down.moved=true;box.classList.add('zm-drag')}
 if(down.moved){tx=down.tx+dx;ty=down.ty+dy;apply()}
},true);
box.addEventListener('pointerup',function(e){
 if(!down)return;var d=down;down=null;box.classList.remove('zm-drag');
 if(!d.moved)zoomAt(e.clientX-d.rx,e.clientY-d.ry,Z*2);
},true);
box.addEventListener('pointercancel',function(){down=null;box.classList.remove('zm-drag')},true);
['mousedown','click','dblclick','contextmenu'].forEach(function(t){box.addEventListener(t,function(e){if(mode){e.preventDefault();e.stopPropagation()}},true)});
/* 저장할 때는 원래 크기로 */
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#savePng,#anim');if(t&&Z!==1)reset()},true);
window.addEventListener('resize',function(){if(Z!==1)apply()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){setMode(false);reset()}});
apply();
})();
