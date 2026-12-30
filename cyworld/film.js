/* '영상' 탭(사용자 요청): 미니홈피 등장 방식, 화면을 담아 순서대로 이어붙인 영상(하두리와 같은 방식). more.js 다음에 불러온다. */
(function(){
const {G,press}=K,M=CYMO,R=RMO;
const NAMES={'cy-open':'미니홈피','cy-guest':'방명록·일촌평','cy-photo':'사진첩','cy-diary':'다이어리','cy-note':'쪽지','cy-ilchon':'일촌 맺기'};
/* 누르면 그 화면으로 가는 곳(창 안 좌표): 오른쪽 메뉴, 아래 '일촌 신청'·'쪽지 보내기' */
const LINK={'cy-open':[815,119],'cy-diary':[815,181],'cy-photo':[815,212],'cy-guest':[815,274],'cy-ilchon':[130,608],'cy-note':[215,608]};
/* 미니홈피에서 넘어갈 때 누를 곳(사용자 요청): '새 소식'의 그 종류 글, 글 숫자칸, 오른쪽 메뉴. 홈 오른쪽 칸의 왼쪽 위는 (248,111) */
const KIND={'cy-diary':['dy',0,'일기','다이어리'],'cy-photo':['pt',1,'사진','사진첩'],'cy-guest':['gb',3,'방명','방명록']};
const newsAt=id=>(CYX.H.news||[]).slice(0,5).findIndex(n=>n.k===KIND[base(id)][0]);
function via(prev,id){if(prev!=='cy-open'||!KIND[base(id)])return'tab';const v=(CYX.H.via||{})[id]||'news';return v==='news'&&newsAt(id)<0?'tab':v}
function spot(prev,id){const v=via(prev,id);if(v==='news')return[318,130+newsAt(id)*20];if(v==='cnt'){const i=KIND[base(id)][1];return[578+(i%2)*110,140+Math.floor(i/2)*28]}return LINK[base(id)]}
/* 더 추가한 사진첩(cy-photo2~4)은 '사진첩'과 같게 다루고, 있을 때만 보임 */
const base=id=>id.replace(/\d+$/,''),albums=()=>(CYX.X&&CYX.X.al)||[],have=id=>!!NAMES[base(id)]&&(base(id)===id||albums().includes(+id.slice(8))),
  label=id=>base(id)==='cy-photo'&&albums().length?'사진첩 '+(id.slice(8)||1):NAMES[base(id)],ids=()=>Object.keys(NAMES).flatMap(k=>k==='cy-photo'?[k,...albums().slice().sort().map(n=>k+n)]:[k]);
const film=()=>(CYX.H.film||['cy-open','cy-photo']).filter(have),mouseOn=()=>CYX.H.mouse!=='n',clipOf=id=>K.clips.find(c=>c.id===id);
/* 처음부터 떠 있기: 순서대로 뜨는 조건을 뺌 */
const flat=o=>CYX.H.load==='on'&&o&&o.ld?{...o,ld:undefined}:o,hp=M.hp,home=M.home;M.hp=(u,t,o)=>hp(u,t,flat(o));M.home=(u,t,o)=>home(u,t,flat(o));
/* 마우스: 앞 화면에서 누른 자리부터 이어지게 하고, 끝 자리를 기억 */
let FROM=null,CAP=null;
/* 싸이월드 마우스: 조금 작게, 누를 때 동그라미가 퍼짐(사용자 요청) */
const A0=K.ptr,small=(x,y,k)=>G({s:.78-.14*(k||0),x,y},()=>A0(x,y,0));
const m0=(t,p)=>{if(IG.opt('mc')==='n')return;p.forEach(q=>{const d=t-q[0];if(q[3]&&d>=0&&d<.45)IG.lu(()=>{const g=K.c();g.save();g.globalAlpha*=1-d/.45;g.beginPath();g.arc(q[1],q[2],5+d*48,0,7);g.lineWidth=4.5;g.strokeStyle='#fff';g.stroke();g.lineWidth=2.5;g.strokeStyle='#f07818';g.stroke();g.restore()})});K.mouse(t,p,small,.6,press)};
R.mouse=(t,p)=>{if(FROM)p=[[p[0][0],...FROM]].concat(p.slice(1));if(CAP){const z=p[p.length-1];CAP.at=[z[1],z[2]]}m0(t,p)};
/* 화면 하나를 그 화면의 설정대로 t 초 모습으로 */
function scene(id,t,from,mouse,cap){const s=IOS26.ALL.find(s=>s.c.id===id),c=s.c,keep=K.O.opt;K.O.opt=Object.assign({},s.o,CYX.S.opt[s.k],{bg:'',mc:mouse&&mouseOn()?'':'n',play:1});FROM=from;CAP=cap||null;c.vid=true;
  try{c.draw(t,1064,688)}finally{K.O.opt=keep;FROM=CAP=null;c.vid=false}}
const lengthOf=id=>{const c=clipOf(id);return c.plan?c.plan():c.dur},MOVE=1.1;
const rate=()=>({slow:.75,mid:1,fast:1.35})[K.O.opt.spd]||1;
function timeline(){const L=film(),T=[];let at=0;L.forEach((id,i)=>{const d=lengthOf(id),len=d+(+(CYX.H.hold||[])[i]||0)*rate();T.push({id,at,d,len,move:i<L.length-1?MOVE:0});at+=len+(i<L.length-1?MOVE:0)});return{T,total:at}}
(function(){const base=clipOf('cy-guest'),n=Object.assign({},base,{id:'cy-film',name:'이어붙인 영상',opts:[],shown:null});
  Object.defineProperty(n,'box',{get:()=>CYX.noframe()?[1018,597]:[1064,688],set(){},configurable:true});
  Object.defineProperty(n,'dur',{value:8,writable:true,configurable:true,enumerable:true});
  n.plan=()=>Math.max(1,timeline().total/rate());
  n.draw=t=>{const {T,total}=timeline();if(!T.length)return;let s=Math.min(t*rate(),total),i=0;while(i<T.length-1&&s>=T[i].at+T[i].len+T[i].move)i++;
    const g=T[i],u=s-g.at,from=i?spot(T[i-1].id,g.id):null;
    if(!g.move||u<g.len){scene(g.id,Math.min(u,g.d),from,1);return}
    /* 끝난 화면에서 다음 메뉴를 눌러 넘어감 */
    const cap={};scene(g.id,g.d,from,0,cap);if(mouseOn()){const keep=K.O.opt;K.O.opt={mc:''};G(CYX.noframe()?{dx:-3,dy:-29}:{dx:20,dy:20},()=>m0(u-g.len,[[0,...(cap.at||[560,420])],[.75,...spot(g.id,T[i+1].id),1]]));K.O.opt=keep}};
  K.clips.push(n)})();
const FILM=()=>({c:clipOf('cy-film'),k:'cy-film@film',o:{video:1,fps:30},t:0,n:'이어붙인 영상'});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#saveMp4'),on=document.querySelector('.ps-side .ps-seg button.on');
  if(!b||!on||on.textContent!=='영상'||!film().length)return;e.stopImmediatePropagation();e.preventDefault();IOS26.clip(FILM())},true);
/* ── 편집칸 ── */
const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
/* 영상에서 그 화면이 기본으로 머무는 초(보통 빠르기) */
const secs=id=>Math.round(lengthOf(id)/rate()*10)/10;
/* 화면 탭: 사진첩 더 추가하기(지금 고른 사진첩을 그대로 복사하고, 복사본은 목록부터) */
function addAlbum(api){const X=CYX.X,n=[2,3,4].find(k=>!albums().includes(k));if(!n)return;
  const cur=api.now().c.id,from=base(cur)==='cy-photo'?cur:'cy-photo',P=JSON.parse(JSON.stringify(X['ph'+from.slice(8)]||X.ph)),id='cy-photo'+n;
  const renew=(list,key)=>(list||[]).forEach(e=>{const o=e.id;e.id=++X.seq;if(key)api.copy(key+o,key+e.id)});
  renew(P.pics,'cy-ph-');renew(P.lst,'cy-ls-');P.first='list';X['ph'+n]=P;X.own[id]=JSON.parse(JSON.stringify(X.own[from]||{}));
  api.copy('cy-'+from.slice(3)+'-me','cy-'+id.slice(3)+'-me');X.al=albums().concat(n);api.keep();buttons(api);IOS26.pick(IOS26.ALL.find(s=>s.c.id===id),1)}
function buttons(api){const all=[...document.querySelectorAll('.sc-grid button')].filter(b=>b.s&&base(b.s.c.id)==='cy-photo');if(!all.length)return;
  all.forEach(b=>{const id=b.s.c.id,ok=have(id);b.style.display=ok?'':'none';if(ok){b.s.n=label(id);b.lastChild.textContent=b.s.n}});
  const grid=all[0].parentNode;let add=grid.querySelector('.cy-add');if(!add){add=el('button','cy-add','＋ 사진첩 추가');add.type='button';add.style.justifyContent='center';grid.insertBefore(add,all[all.length-1].nextSibling)}
  add.onclick=()=>addAlbum(api);add.style.display=albums().length<3?'':'none'}
window.CYFILM=api=>{buttons(api);const box=document.getElementById('cyVid');box.innerHTML='';const H=CYX.H,keep=()=>{api.keep();api.later()},again=()=>{api.keep();api.fields();api.later()};
  const select=(name,k,list)=>{const l=el('label','',name),s=el('select');s.setAttribute('data-nokeep','');list.forEach(p=>{const o=el('option','',p[1]);o.value=p[0];s.append(o)});s.value=H[k]||'';s.onchange=()=>{H[k]=s.value;keep()};l.append(s);return l};
  const top=el('div','xc');top.append(select('미니홈피 등장','load',[['','순서대로 뜨기'],['on','처음부터 떠 있기']]),select('마우스 화살표','mouse',[['','보이기'],['n','숨기기']]));box.append(el('h4','','영상 설정'),top);
  box.append(el('h4','','화면 담기'));const grid=el('div','sc-grid');box.append(grid);
  ids().forEach(id=>{const b=el('button'),cv=el('canvas');b.type='button';cv.width=cv.height=2;b.append(cv,'+ '+label(id)+' · '+secs(id)+'초');b.onclick=()=>{const a=(H.hold||[]).slice(0,film().length);a[film().length]=0;H.hold=a;H.film=film().concat(id);again()};grid.append(b);
    setTimeout(()=>{const s=window.IOS26&&IOS26.ALL.find(s=>s.c.id===id);if(s&&b.isConnected)IOS26.draw(cv,s,s.t<0?-s.t*s.c.dur:s.t,.25)},250)});
  const L=film();box.append(el('h4','','영상 순서 ('+L.length+')'));
  L.forEach((id,i)=>{const d=el('div','xc'),ops=el('div','ops');[['u','↑'],['d','↓'],['x','✕ 삭제']].forEach(([a,s])=>{const k=el('button','xb',s);k.type='button';k.setAttribute('data-a',a);
      k.onclick=()=>{const n=film();const h=film().map((_,k)=>+(H.hold||[])[k]||0);if(a==='x'){n.splice(i,1);h.splice(i,1)}else{const j=a==='u'?i-1:i+1;if(j<0||j>=n.length)return;n[i]=n[j];n[j]=id;const t=h[i];h[i]=h[j];h[j]=t}H.film=n;H.hold=h;again()};ops.append(k)});d.append(el('b','',(i+1)+'. '+label(id)+' · 기본 '+secs(id)+'초'),ops);{const hl=el('label','','머무는 시간(초)'),hs=el('input');hs.type='text';hs.inputMode='decimal';hs.autocomplete='off';hs.placeholder='0';hs.setAttribute('data-nokeep','');hs.value=(H.hold||[])[i]||'';hs.oninput=function(){const t=hs.value.replace(/[^\d.]/g,'');if(t!==hs.value)hs.value=t;const a=(H.hold||[]).slice();a[i]=Math.min(600,parseFloat(t)||0);H.hold=a;keep();sum()};hl.append(hs);d.append(hl)}
    if(i&&L[i-1]==='cy-open'&&KIND[base(id)]){const [, ,tag,menu]=KIND[base(id)],l=el('label','','누를 곳'),se=el('select');se.setAttribute('data-nokeep','');
      (newsAt(id)<0?[]:[['news',"새 소식의 '"+tag+"' 글"]]).concat([['cnt',"'"+menu+"' 숫자칸"],['tab',"오른쪽 '"+menu+"' 메뉴"]]).forEach(p=>{const o=el('option','',p[1]);o.value=p[0];se.append(o)});
      se.value=via('cy-open',id);se.onchange=()=>{H.via=Object.assign({},H.via,{[id]:se.value});keep()};l.append(se);d.append(l)}box.append(d)});
  const tot=el('p','sc-hint'),sum=()=>{tot.textContent=L.length?'영상 전체 약 '+Math.round(timeline().total/rate()*10)/10+'초 (화면 넘어갈 때 '+MOVE+'초씩 포함)':''};box.append(tot);sum();
  box.append(el('p','sc-hint',L.length?"이 탭에서 아래 '영상 저장'을 누르면 위 순서대로 이어서 저장돼요.":'화면을 눌러 담아 주세요.'))};
})();
