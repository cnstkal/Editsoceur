/* 미리보기 확대 버튼: 누르면 화면 가득 크게 보기 (그 상태에서도 글자 수정 가능) · Esc나 닫기로 돌아오기 */
(function(){
var box=document.getElementById('fit');if(!box)return;
var cv=box.firstElementChild,stage=box.parentNode;
var st=document.createElement('style');
st.textContent='.zm-btn{display:flex;margin:12px 0 0 auto;align-items:center;gap:6px;height:34px;padding:0 12px;border:0;border-radius:17px;background:rgba(20,28,40,.82);color:#fff;font:600 13px Pretendard,sans-serif;cursor:pointer;backdrop-filter:blur(4px)}'+
 '.zm-btn svg{width:16px;height:16px}'+
 '.zm-bg{position:fixed;inset:0;z-index:9998;background:rgba(5,8,12,.88)}'+
 'body.zm-on #fit{position:fixed!important;z-index:9999;left:50%;top:calc(50% - 28px);transform:translate(-50%,-50%);border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.5)}'+
 'body.zm-on .zm-btn{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);margin:0;z-index:10000;background:#fff;color:#111}'+
 'body.zm-on{overflow:hidden}';
document.head.appendChild(st);
var bg=document.createElement('div');bg.className='zm-bg';bg.hidden=true;document.body.appendChild(bg);
var btn=document.createElement('button');btn.type='button';btn.className='zm-btn';stage.parentNode.insertBefore(btn,stage.nextSibling);
var IN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>크게 보기',
    OUT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>닫기';
function size(){
 if(!document.body.classList.contains('zm-on')){box.style.width='';return}
 var W=cv.offsetWidth,H=cv.offsetHeight,vw=innerWidth-24,vh=innerHeight-80;
 box.style.width=Math.min(vw,vh*W/H)+'px';
}
function set(on){
 document.body.classList.toggle('zm-on',on);bg.hidden=!on;btn.innerHTML=on?OUT:IN;
 size();window.dispatchEvent(new Event('resize'));
}
btn.onclick=function(){set(!document.body.classList.contains('zm-on'))};
bg.onclick=function(){set(false)};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.body.classList.contains('zm-on'))set(false)});
window.addEventListener('resize',function(){if(document.body.classList.contains('zm-on')){var w=box.style.width;size();if(w!==box.style.width)window.dispatchEvent(new Event('resize'))}});
document.addEventListener('click',function(e){if(e.target.id==='savePng'&&document.body.classList.contains('zm-on'))set(false)},true);
set(false);
})();
