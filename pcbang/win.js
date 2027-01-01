/* 창 틀: 끌기·앞으로·최소화·닫기, 확인 창 */
(()=>{const P=PB;
const h=P.h=(t,a,...c)=>{const e=document.createElement(t);for(const k in a||{}){const v=a[k];if(v==null||v===false)continue;if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='value')e.value=v;else if(k==='checked'||k==='disabled')e[k]=v;else e.setAttribute(k,v===true?'':v)}e.append(...c.flat(9).filter(x=>x!=null&&x!==false));return e};
P.btn=(t,f,o)=>h('button',Object.assign({type:'button',onclick:f},o),t);
const W=new Map();let z=10,k=0;P.W=W;
const front=w=>{w.el.style.zIndex=++z;W.forEach(x=>x.el.classList.toggle('act',x===w));P.cur=w;bar()};P.front=front;
const bar=()=>{const b=document.getElementById('task');if(!b)return;b.replaceChildren(...[...W.values()].filter(w=>!w.modal).map(w=>h('button',{type:'button',class:'tk'+(P.cur===w&&!w.min?' on':'')+(w.hot?' hot':''),onclick:()=>{if(w.min){w.min=0;w.el.hidden=false;front(w)}else if(P.cur===w){w.min=1;w.el.hidden=true;P.cur=null;bar()}else front(w)}},h('i',{class:'ic '+(w.ic||'msg')}),h('span',{},w.short||w.title))))};P.bar=bar;
/* o: id title short ic w h x y modal body onclose */
P.win=o=>{const old=W.get(o.id);if(old){old.min=0;old.el.hidden=false;front(old);return old}
 const w=Object.assign({},o),t=h('b',{},o.title),tb=h('div',{class:'tt'},t),bd=h('div',{class:'bd'}),el=h('div',{class:'win',role:'dialog','aria-label':o.title},tb,bd);
 w.el=el;w.bd=bd;w.setTitle=(s,sh)=>{t.textContent=w.title=s;el.setAttribute('aria-label',s);if(sh)w.short=sh;bar()};
 w.close=()=>{if(!W.has(o.id))return;W.delete(o.id);el.remove();cover&&cover.remove();o.onclose&&o.onclose();bar()};
 const cover=o.modal&&h('div',{class:'cover',onpointerdown:()=>{el.classList.remove('blink');void el.offsetWidth;el.classList.add('blink')}}),desk=document.getElementById('desk');
 const dw=desk.clientWidth,dh=desk.clientHeight,ww=Math.min(o.w,dw-8);el.style.width=ww+'px';if(o.h)el.style.height=Math.min(o.h,dh-8)+'px';if(cover){cover.style.zIndex=++z;desk.append(cover)}desk.append(el);W.set(o.id,w);o.body&&bd.append(...[o.body(w)].flat(9).filter(Boolean));
 const eh=el.offsetHeight,s=o.modal?0:(k++%7)*24,px=o.x!=null?o.x+s:(dw-ww)/2,py=o.y!=null?o.y+s:(dh-eh)/2.4;const put=(a,b)=>{el.style.left=Math.round(Math.min(Math.max(a,60-ww),dw-60))+'px';el.style.top=Math.round(Math.min(Math.max(b,0),desk.clientHeight-28))+'px'};put(Math.max(4,Math.min(px,dw-ww-4)),Math.max(2,Math.min(py,dh-eh-30)));
 tb.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const sx=e.clientX-el.offsetLeft,sy=e.clientY-el.offsetTop;tb.setPointerCapture(e.pointerId);const mv=e=>put(e.clientX-sx,e.clientY-sy),up=()=>{tb.removeEventListener('pointermove',mv)};tb.addEventListener('pointermove',mv);tb.addEventListener('pointerup',up,{once:true});tb.addEventListener('pointercancel',up,{once:true})});
 el.addEventListener('pointerdown',()=>P.cur!==w&&front(w),true);el.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.isComposing){e.stopPropagation();w.close()}});front(w);return w};
P.ask=(title,text,ok,o)=>{o=o||{};let n=0;const b=P.btn(o.yes||'확인',()=>{w.close();ok&&ok()},{class:'def'}),w=P.win({id:'ask'+Date.now()+Math.random(),title,ic:'warn',w:o.w||320,modal:1,body:()=>[h('div',{class:'ask'},h('i',{class:'big '+(ok?'q':'i')}),h('p',{},text)),h('div',{class:'bt'},b,ok&&P.btn('취소',()=>w.close()))]});b.focus();return w};
/* 오른쪽 클릭·위 메뉴 */
P.menu=(x,y,L)=>{P.unmenu();const m=h('div',{class:'mn',role:'menu'},L.map(i=>i==='-'?h('hr'):h('button',{type:'button',role:'menuitem',disabled:!!i[2],onclick:()=>{P.unmenu();i[1]()}},h('s',{},i[3]?'✓':''),i[0]))),d=document.getElementById('desk'),r=d.getBoundingClientRect();d.append(m);m.style.left=Math.max(0,Math.min(x-r.left,d.clientWidth-m.offsetWidth-2))+'px';m.style.top=Math.max(0,Math.min(y-r.top,d.clientHeight-m.offsetHeight-2))+'px'};
P.unmenu=()=>document.querySelectorAll('.mn').forEach(m=>m.remove());addEventListener('pointerdown',e=>{if(!e.target.closest('.mn'))P.unmenu()},true);addEventListener('keydown',e=>{if(e.key==='Escape')P.unmenu()});
let ac;P.beep=(a,b)=>{if(!P.D.opt.snd)return;try{ac=ac||new AudioContext();if(ac.state==='suspended'){ac.resume();if(!navigator.userActivation||!navigator.userActivation.hasBeenActive)return}[a||880,b||1175].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.13;o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.26)})}catch(e){}};
})();
