(function(){
S.png='soundcloud-playback.png';

function auto(){var a=[],v=.5,i;for(i=0;i<100;i++){v=Math.max(.12,Math.min(1,v+(Math.random()-.5)*.45));a.push(Math.round(v*100)/100)}return a}
var SHAPE=[30,42,35,55,48,62,40,58,70,52,45,66,50,38,60,72,64,80,58,68,85,92,78,96,88,100,82,94,76,90,86,98,70,55,42,50,36,48,62,44,58,40,66,52,74,60,46,68,56,78,64,84,72,90,82,96,100,88,94,80,92,86,74,98,68,52,40,46,34,54,42,60,50,38,64,48,56,44,70,58,82,76,90,84,100,94,86,98,78,88,72,64,56,60,48,40,34,28,22,16].map(function(v){return v/100});
S.init=function(){S.D={t:'Golden Hour: Pt.5 Ateez - BAD,',s:'MAMACITA, TOXIN, Fallin’, Body',a:'ATEEZ',len:'3:48',from:'1:22',to:'1:37',likes:'4184',cmts:'78',img:'',bgMode:'green',cm:'',kb:'',wv:SHAPE.slice()};video('')};
/* 배경 영상: 미리보기에서는 소리 없이 되풀이 */
function video(u){var old=window.SCV;if(old){old.pause();URL.revokeObjectURL(old.src);window.SCV=null}
 if(!u)return;var v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.src=u;window.SCV=v;v.onloadeddata=function(){if(window.VW)VW.redraw()};v.play().catch(function(){});
 (function tick(){if(window.SCV!==v)return;if(!v.paused&&window.VW&&!document.querySelector('.vw-an'))VW.redraw();setTimeout(tick,66)})()}
S.init();
S.css='*{box-sizing:border-box;margin:0;letter-spacing:-.02em}button,input{font-family:inherit}html,body{height:100%;background:transparent;color:#fff;font-family:Pretendard,-apple-system,"Apple SD Gothic Neo",Arial,sans-serif;overflow:hidden}'+
'.screen{position:relative;height:100%;display:flex;flex-direction:column;background:transparent}.player{flex:1;display:flex;flex-direction:column;min-height:0;background:transparent}'+
'.cover{position:relative;flex:1;border-radius:0 0 28px 28px;overflow:hidden;background:transparent}.cover>img{width:100%;height:100%;object-fit:cover;display:block}'+
'.tinfo{position:absolute;left:16px;top:36px;display:flex;flex-direction:column;align-items:flex-start;max-width:78%}'+
'.tinfo span{background:#000;color:#fff;font-weight:700;font-size:16px;line-height:26px;padding:0 5px}.tinfo .gray{color:#bbb}'+
'.tinfo .behind{margin-top:2px;font-weight:500;font-size:15px;display:flex;gap:8px;align-items:center;padding:0 5px 0 8px;line-height:24px}'+
'.down{position:absolute;right:16px;top:36px;width:40px;height:40px;border-radius:50%;background:#000;border:0;display:flex;align-items:center;justify-content:center}'+
'.ico{position:absolute;right:20px;width:24px;height:24px}.i1{top:82px}.i2{top:120px}'+
'.acts{height:84px;display:flex;justify-content:space-around;align-items:center;padding:0 14px}.acts span{display:flex;align-items:center;gap:6px;font-size:22px}.acts b{font-size:17px}.acts .m{font-size:12px;letter-spacing:2px}';
S.js="";
var e=S.esc;
S.view=function(){var D=S.D,bg=D.bgMode==='green'?'#00ff00':'transparent';
 return '<div class="screen"><div class="player"><div class="cover" style="background:'+bg+'">'+(D.img?'<img src="'+D.img+'" alt="cover">':'')+
 '<div class="tinfo"><span>'+e(D.t)+'</span><span>'+e(D.s)+'</span><span class="gray">'+e(D.a)+'</span><span class="behind"><svg width="16" height="16" viewBox="0 0 16 16" fill="#fff"><path d="M2 6h1.5v4H2zM5 3h1.5v10H5zM8 5h1.5v6H8zM11 2h1.5v12H11z"/></svg>Behind this track</span></div>'+
 '<button class="down"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M5 9l7 7 7-7"/></svg></button>'+
 '<svg class="ico i1" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7"><circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M19 6v6M16 9h6"/></svg>'+
 '<svg class="ico i2" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7"><rect x="2" y="5" width="12" height="9" rx="1"/><path d="M6 19h4M8 14v5"/><rect x="16" y="3" width="6" height="17" rx="1.5"/></svg>'+
 '</div>'+
 '<div class="acts"><span>♡ <b>'+e(D.likes)+'</b></span><span><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7"><path d="M3 4h18v13H10l-5 4v-4H3z"/></svg> <b>'+e(D.cmts)+'</b></span>'+
 '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7"><path d="M12 15V3M8 7l4-4 4 4M5 11v10h14V11"/></svg>'+
 '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7"><path d="M3 6h14M3 12h14M3 18h8M15 14l6 4-6 4z"/></svg><span class="m">•••</span></div></div></div>'};
/* 주파수: 곡 전체 모양을 손가락·마우스로 그림 */
function pad(el){var c=document.createElement('canvas'),D=S.D,last=null;c.className='sc-pad';c.width=600;c.height=192;el.appendChild(c);
 function draw(){var x=c.getContext('2d'),n=D.wv.length,w=c.width/n,i;x.clearRect(0,0,c.width,c.height);for(i=0;i<n;i++){var h=Math.max(3,D.wv[i]*(c.height-12));x.fillStyle='#ff5500';x.fillRect(i*w+1,c.height-h,w-2,h)}}
 function at(e){var r=c.getBoundingClientRect(),n=D.wv.length,i=Math.max(0,Math.min(n-1,Math.floor((e.clientX-r.left)/r.width*n))),v=Math.max(.05,Math.min(1,1-(e.clientY-r.top)/r.height));
  if(last){var a=Math.min(last[0],i),b=Math.max(last[0],i),j;for(j=a;j<=b;j++)D.wv[j]=Math.round((last[0]===i?v:last[1]+(v-last[1])*(j-last[0])/(i-last[0]))*100)/100}else D.wv[i]=v;last=[i,v];draw();if(window.VW)VW.redraw()}
 c.onpointerdown=function(e){c.setPointerCapture(e.pointerId);last=null;at(e)};c.onpointermove=function(e){if(c.hasPointerCapture(e.pointerId))at(e)};c.onpointerup=c.onpointercancel=function(){last=null};draw()}
S.panels=[
 {t:'기본',build:function(el){var D=S.D;
  S.box(el,'배경',function(b){S.sel(b,'바탕',D,'bgMode',[['green','그린스크린'],['transparent','투명']]);
   var i=document.createElement('input');i.type='file';i.accept='image/*,video/*';if(D.img)i.dataset.cur=D.img;
   i.onchange=function(){var f=i.files[0];D.img='';video('');delete i.dataset.cur;if(!f){S.render();return}if(/^video\//.test(f.type)){video(URL.createObjectURL(f));S.render();return}var r=new FileReader();r.onload=function(){D.img=r.result;S.render()};r.readAsDataURL(f)};S.row(b,'배경 사진·영상',i)});
  S.box(el,'드롭 코멘트',function(b){S.text(b,'코멘트',D,'cm');S.sel(b,'영상에서',D,'kb',[['','적어 두기'],['1','키보드로 치기']],function(){S.build()});if(D.kb&&window.KEYSUG)b.appendChild(KEYSUG.row())})}},
 {t:'곡',build:function(el){var D=S.D;
  S.box(el,'곡 정보',function(b){S.text(b,'곡 제목',D,'t');S.text(b,'부제목',D,'s');S.text(b,'아티스트',D,'a')});
  S.box(el,'시간',function(b){S.text(b,'러닝타임',D,'len');S.text(b,'영상 시작',D,'from');S.text(b,'영상 끝',D,'to')});
  S.box(el,'반응',function(b){S.text(b,'좋아요 수',D,'likes');S.text(b,'댓글 수',D,'cmts')});
  S.box(el,'주파수 (끌어서 모양 그리기)',function(b){pad(b);S.btn(b,'자동으로 만들기',function(){D.wv=auto();S.build();S.render()});S.btn(b,'기본 모양',function(){D.wv=SHAPE.slice();S.build();S.render()})})}}
];
S.start();
})();
