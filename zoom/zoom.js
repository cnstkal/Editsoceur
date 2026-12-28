/* 줌 회의 창(사용자 요청): 탭은 기본·참가자·채팅. 그림은 view/lib/zoom(Edit_video 줌)의 회의 창을 캔버스에 그림.
   참가자 수만큼 칸이 생기고, 영상은 참가자가 순서대로 들어오고 나감 */
(function(){
const $=i=>document.getElementById(i),{O,clamp,lerp,E,S,G,cover,rr,cir,clip,txt,tw,wrap}=K,Z=ZM,q=Z.q;
O.lang='ko';O.opt={};O.edit={};O.nobar=true;O.touch=false;
const W=1200,H=750,R=3,MAX=40,STORE='editsoceur-zoom-v2',NAMES=['최산','윤호'],STEP={slow:1.6,mid:1,fast:.6};
const person=i=>({n:NAMES[i]||'참가자 '+(i+1),v:true,m:true,io:i?'in':'stay',pic:''});
const fresh=()=>({a:true,v:true,gs:'#00ff00',spd:'mid',cnt:2,p:[person(0),person(1)],chat:false,pop:false,msg:[{u:1,t:'산아'}]});
let D=fresh(),IMG=[];
try{const s=JSON.parse(localStorage.getItem(STORE));if(s&&s.p)D=Object.assign(fresh(),s)}catch(e){}
const keep=()=>{try{localStorage.setItem(STORE,JSON.stringify(D))}catch(e){}};
const people=()=>{while(D.p.length<D.cnt)D.p.push(person(D.p.length));return D.p.slice(0,D.cnt)};
const image=i=>{const u=D.p[i]&&D.p[i].pic;if(!u)return null;let im=IMG[i];if(!im||im.u!==u){im=IMG[i]=new Image();im.u=u;im.onload=()=>show();im.src=u}return im.complete&&im.naturalWidth?im:null};
const cut=(s,w,z,wt)=>{s=String(s);if(tw(s,z,wt)<=w)return s;const a=Array.from(s);while(a.length&&tw(a.join('')+'…',z,wt)>w)a.pop();return a.join('')+'…'};
const nameOf=i=>(D.p[i]||person(i)).n;

/* ── 영상 시간표: 처음 1초 → 들어올 사람 순서대로 → 잠깐 → 나갈 사람 순서대로 → 끝 ── */
function plan(){const L=people(),st=STEP[D.spd]||1,ev=[];let t=1;
  L.forEach((p,i)=>{if(p.io==='in'||p.io==='both'){ev.push({t,i,on:1});t+=st}});
  if(L.some(p=>p.io==='out'||p.io==='both')){t+=1.2;L.forEach((p,i)=>{if(p.io==='out'||p.io==='both'){ev.push({t,i,on:0});t+=st}})}
  return{ev,sec:Math.max(3,t+1.5),start:L.map((p,i)=>i).filter(i=>L[i].io==='stay'||L[i].io==='out')}}
/* 시각 t 에 화면에 있는 사람 (바뀌기 전 목록, 바뀐 뒤 목록, 바뀐 정도) */
function at(P,t){let cur=P.start.slice(),prev=cur,k=1;for(const e of P.ev){if(t<e.t)break;prev=cur;cur=e.on?cur.concat(e.i).sort((a,b)=>a-b):cur.filter(i=>i!==e.i);k=clamp((t-e.t)/.4,0,1)}return{prev,cur,k}}

/* ── 그리기 ── */
function tile(i,x,y,w,h){const p=D.p[i],z=Math.max(11,13*Math.min(1.2,w/360+.15));
  clip(x,y,w,h,R,()=>{if(!p.v){rr(x,y,w,h,0,'#242933');txt(cut(p.n,w-20,z*1.7,600),x+w/2,y+h/2+z*.6,z*1.7,600,'#fff','center');return}
    const im=image(i);if(im)cover(im,x,y,w,h);else rr(x,y,w,h,0,D.gs)});
  const s=cut(p.n,w-50,z,500),b=tw(s,z,500)+(p.m?19:0)+16;
  rr(x+6,y+h-z-17,b,z+11,R,'rgba(15,17,21,.68)');if(p.m)q('micoff',x+20,y+h-z/2-11.5,14,'#ff5a5a');txt(s,x+14+(p.m?19:0),y+h-12.5,z,500,'#fff')}
function gallery(a,x,y,w,h){const where=L=>{const P=L.length?Z.cells(L.length,x,y,w,h):[],m={};L.forEach((u,i)=>m[u]=P[i]);return m},A=where(a.prev),B=where(a.cur),e=S(a.k*.4,0,.4,1);
  const k=clamp(a.k,0,1),ease=k<1?1-Math.pow(1-k,3):1;
  a.prev.filter(u=>!(u in B)).forEach(u=>{if(k<1){const r=A[u];G({a:1-ease,s:1-.2*ease,x:r[0]+r[2]/2,y:r[1]+r[3]/2},()=>tile(u,...r))}});
  a.cur.forEach(u=>{const r=B[u],o=A[u];if(o)tile(u,...o.map((v,i)=>lerp(v,r[i],ease)));else G({a:ease,s:.8+.2*ease,x:r[0]+r[2]/2,y:r[1]+r[3]/2},()=>tile(u,...r))})}
/* 채팅 칸. 글은 입력칸 가까이부터 쌓임 */
const PW=322;
function chatPanel(x,y,h){const c=Z.c;rr(x,y,PW,h,R,c('bg'));clip(x,y,PW,h,R,()=>{txt('채팅',x+PW/2,y+30,15,700,c('tx'),'center');rr(x,y+46,PW,1,0,c('ln'));
  let b=y+h-92;for(let i=D.msg.length-1;i>=0&&b>y+50;i--){const m=D.msg[i],ls=wrap(m.t||' ',PW-72,14,500),hh=24+ls.length*21;b-=hh+10;
    const n=nameOf(m.u),a=Array.from(n.trim()||'?');rr(x+14,b+2,30,30,8,['#0f8a5f','#7a4dd8','#c2527a','#2f7fb8','#b8662f','#4a7a3a','#a03f3f'][m.u%7]);txt(a.slice(-2).join(''),x+29,b+21,11,700,'#fff','center');
    txt(cut(n,150,13,700),x+54,b+13,13,700,c('tx'));txt('오전 9:08',x+60+tw(cut(n,150,13,700),13,700),b+13,11,500,c('t2'));ls.forEach((l,j)=>txt(l,x+54,b+35+j*21,14,500,c('tx')))}
  rr(x,y+h-86,PW,86,0,c('bg'));txt('받는 사람:  모두',x+14,y+h-66,12,500,c('t2'));rr(x+12,y+h-56,PW-24,44,R+3,c('bg'),c('ln'),1);txt('메시지를 여기에 입력하세요.',x+24,y+h-29,13,500,c('t2'));q('send',x+PW-32,y+h-34,18,c('bl'))})}
function popup(){const m=D.msg[D.msg.length-1];if(!m)return;const n=nameOf(m.u),t=n+'님이 모두에게',w=Math.min(330,Math.max(tw(t,13,600),tw(m.t,14))+78),cx=D.chat?(W-PW-10)/2:W/2;
  K.shade(18,5,'rgba(0,0,0,.45)',()=>rr(cx-w/2,598,w,66,6,'#fff'));cir(cx-w/2+32,631,17,'#7c5cf0');txt(Array.from(n)[0]||'?',cx-w/2+32,637,15,700,'#fff','center');txt(cut(t,w-76,13,600),cx-w/2+60,626,13,600,'#1b1d22');txt(cut(m.t,w-76,14),cx-w/2+60,647,14,400,'#4a4f59')}
function draw(cv,px,a){cv.width=Math.round(W*px)&~1;cv.height=Math.round(H*px)&~1;const x=cv.getContext('2d');x.setTransform(cv.width/W,0,0,cv.height/H,0,0);
  a=a||(()=>{const all=people().map((p,i)=>i);return{prev:all,cur:all,k:1}})();
  K.on(x,()=>{rr(0,0,W,H,0,'#0f1115');
    Z.meet({nd:1,n:a.cur.length,ti:'Zoom Workplace',tm:'로그인',mu:D.a,vo:D.v,ov:()=>{if(D.chat)chatPanel(W-PW-10,50,H-130);if(D.pop)popup()}},(X,Y,w,h)=>gallery(a,X,Y,D.chat?w-PW-8:w,h))})}
const cv=$('cv');
function show(){draw(cv,2)}
const fonts=Promise.all([400,500,600,700].map(w=>document.fonts.load(w+' 17px Pretendard','가A').catch(()=>{})));

/* ── 편집칸 ── */
const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
function toggle(name,v,fn){const d=el('div','ps-tg'),l=el('label','sw'),i=el('input');i.type='checkbox';i.checked=v;i.onchange=()=>fn(i.checked);l.append(i,el('i'));d.append(el('span','',name),l);return d}
function field(name,input){const l=el('label','',name);l.append(input);return l}
function select(list,v,fn){const s=el('select');s.setAttribute('data-nokeep','');list.forEach(o=>s.add(new Option(o[1],o[0])));s.value=v;s.onchange=()=>fn(s.value);return s}
function text(v,fn){const i=el('input');i.value=v;i.setAttribute('data-nokeep','');i.oninput=()=>fn(i.value);return i}
const change=()=>{keep();show()};
function basic(){const b=$('paneA');b.innerHTML='';
  b.append(toggle('내 오디오 꺼짐',D.a,v=>{D.a=v;change()}),toggle('내 비디오 꺼짐',D.v,v=>{D.v=v;change()}));
  const g=el('input');g.type='color';g.value=D.gs;g.setAttribute('data-nokeep','');g.oninput=()=>{D.gs=g.value;change()};
  b.append(field('배경 색상',g),field('영상 빠르기',select([['slow','느리게'],['mid','보통'],['fast','빠르게']],D.spd,v=>{D.spd=v;change()})))}
function loadPic(i,f){const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const m=Math.min(1,900/Math.max(im.width,im.height)),c=el('canvas');c.width=Math.round(im.width*m);c.height=Math.round(im.height*m);c.getContext('2d').drawImage(im,0,0,c.width,c.height);D.p[i].pic=c.toDataURL('image/jpeg',.85);URL.revokeObjectURL(u);change()};im.src=u}
function cards(){const box=$('plist');box.innerHTML='';people().forEach((p,i)=>{const d=el('div','zp');d.append(el('b','','참가자 '+(i+1)));
  d.append(field('이름',text(p.n,v=>{p.n=v;change();senders()})),toggle('비디오 켜기',p.v,v=>{p.v=v;change()}),toggle('음소거',p.m,v=>{p.m=v;change()}),
    field('영상에서',select([['stay','처음부터 끝까지'],['in','나중에 들어옴'],['out','있다가 나감'],['both','들어왔다 나감']],p.io,v=>{p.io=v;change()})));
  const f=el('input');f.type='file';f.accept='image/*';f.id='iP'+i;f.onchange=()=>{const one=f.files&&f.files[0];if(one)loadPic(i,one);else{p.pic='';change()}};d.append(field('사진',f));box.append(d)});
  thumbs();setTimeout(thumbs,200)}
function thumbs(){people().forEach((p,i)=>{if(!p.pic)return;const f=$('iP'+i),c=f&&f.closest('.upl');if(!c)return;c.querySelector('.upl-th img').src=p.pic;c.querySelector('.upl-th span').hidden=true})}
function senders(){const b=$('mlist');if(!b)return;b.querySelectorAll('select').forEach(s=>{[].forEach.call(s.options,(o,i)=>o.text=nameOf(i))})}
function chat(){const b=$('paneC');b.innerHTML='';
  b.append(toggle('채팅 켜기',D.chat,v=>{D.chat=v;change();chat()}));
  if(!D.chat)return;
  b.append(toggle('새 메시지 알림 팝업',D.pop,v=>{D.pop=v;change()}));
  const L=el('div');L.id='mlist';D.msg.forEach((m,i)=>{const d=el('div','zp');d.append(field('보낸 사람',select(people().map((p,k)=>[k,p.n]),Math.min(m.u,D.cnt-1),v=>{m.u=+v;change()})),field('메시지',text(m.t,v=>{m.t=v;change()})));
    const x=el('button','zdel','지우기');x.type='button';x.onclick=()=>{D.msg.splice(i,1);change();chat()};d.append(x);L.append(d)});
  const add=el('button','zadd','+ 메시지 추가');add.type='button';add.onclick=()=>{D.msg.push({u:D.cnt>1?1:0,t:''});change();chat()};
  const png=el('button','zadd','채팅만 PNG 저장');png.type='button';png.onclick=()=>fonts.then(()=>{const c=el('canvas'),h=H-130;c.width=PW*3;c.height=h*3;const x=c.getContext('2d');x.setTransform(3,0,0,3,0,0);K.on(x,()=>chatPanel(0,0,h));c.toBlob(f=>f&&down(f,'zoom-chat.png'),'image/png')});
  b.append(L,add,png)}
function count(n){D.cnt=Math.max(1,Math.min(MAX,n||1));people();cards();chat();change()}
$('iCnt').oninput=function(){if(this.value)count(parseInt(this.value,10))};/* 벗어날 때는 숫자만 맞춤(칸을 다시 만들면 그때 누른 단추가 사라짐) */
$('iCnt').onchange=function(){const n=parseInt(this.value,10);if(Math.max(1,Math.min(MAX,n||1))!==D.cnt)count(n);this.value=D.cnt};
function all(){$('iCnt').value=D.cnt;basic();cards();chat();show()}
$('reset').onclick=()=>{D=fresh();IMG=[];try{localStorage.removeItem(STORE)}catch(e){}all()};

/* ── 저장 ── */
const down=(blob,name)=>{const a=el('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove()};
$('savePng').onclick=()=>fonts.then(()=>{const c=el('canvas');draw(c,2.4);c.toBlob(f=>f?down(f,'zoom.png'):alert('PNG 저장에 실패했습니다.'),'image/png')});
let busy=false;
/* 영상: 만든 뒤 공통 저장 미리보기 창(save-preview.js)에서 '저장' */
$('anim').onclick=()=>fonts.then(async()=>{if(busy)return;const msg=$('vmsg');
  if(!window.VideoEncoder){msg.textContent='이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어 주세요.';return}
  busy=true;$('anim').disabled=true;let enc,bad;
  const fps=30,P=plan(),px=1.6,c=el('canvas'),n=Math.ceil(P.sec*fps);
  try{draw(c,px,at(P,0));const cfg={codec:'avc1.640033',width:c.width,height:c.height,bitrate:14e6,framerate:fps};if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw 0;
    const mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:c.width,height:c.height,frameRate:fps},fastStart:'in-memory'});
    enc=new VideoEncoder({output:(a,m)=>mux.addVideoChunk(a,m),error:e=>bad=e});enc.configure(cfg);
    for(let i=0;i<n;i++){if(bad)throw bad;draw(c,px,at(P,i/fps));const f=new VideoFrame(c,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});enc.encode(f,{keyFrame:i%(fps*2)===0});f.close();if(i%6===0)msg.textContent='영상 만드는 중... '+Math.round(i/n*100)+'%';do{await new Promise(r=>setTimeout(r,0))}while(enc.encodeQueueSize>6&&!bad)}
    await enc.flush();if(bad)throw bad;mux.finalize();msg.textContent='';down(new Blob([mux.target.buffer],{type:'video/mp4'}),'zoom.mp4')}
  catch(e){msg.textContent='영상을 만들지 못했어요. 다시 눌러 주세요.'}
  if(enc&&enc.state!=='closed')enc.close();busy=false;$('anim').disabled=false});

/* 탭 */
(function(){const ed=document.querySelector('.editor'),g=[].slice.call(ed.querySelectorAll('.ps-pn')),bar=el('div','ps-seg');
  g.forEach((p,i)=>{const b=el('button',i?'':'on',p.getAttribute('data-t'));b.type='button';b.onclick=()=>{g.forEach((x,j)=>x.hidden=j!==i);[].forEach.call(bar.children,(c,j)=>c.classList.toggle('on',j===i))};bar.appendChild(b)});
  ed.parentNode.insertBefore(bar,ed)})();
all();fonts.then(show);
})();
