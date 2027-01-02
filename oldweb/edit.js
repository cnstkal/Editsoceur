/* 옛 PC 화면 편집 탭 공용(네이버·다모임, 사용자 요청): 문구를 '기사 제목'처럼 이름 붙인 칸으로, 묶음은 네모로. '영상' 탭에서 화면을 담아 이어붙인다.
   OLDEDIT(cfg) — spec:{화면:()=>[[탭, 묶음, [[이름, 원래 문구, 긴 글] | 함수], [[사진 이름, 자리]]]]}, names:{화면:이름}, def:처음 영상 순서,
   link(앞,다음,opt):다음 화면으로 가려고 누를 창 안 자리, start(화면,몇 번째,load):시작 시각, top:{화면:위로 올린 시각}, other(화면,opt):칸 대신 화면에서 찾은 글을 쓸지,
   fix:창 틀이 꼭 있어야 하는 화면, derive(key,S):따라 바꿀 칸. 값은 S.edit, 영상 설정은 S.nv. ready.js 다음, shell.js 앞에 부른다. */
window.OLDEDIT=cfg=>{
const {G}=K,R=RMO;
const TABS=['화면','기본','게시글','댓글','채팅','목록','사진','영상','설정'],CONTENT=['기본','게시글','댓글','채팅','목록','사진'];
const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
const NAMES=cfg.names,home=Object.keys(NAMES)[0];
let S={nv:{},opt:{}};
const film=()=>(S.nv.film||cfg.def).filter(id=>NAMES[id]),mouseOn=()=>S.nv.mouse!=='n',clipOf=id=>K.clips.find(c=>c.id===id),screen=id=>IOS26.ALL.find(s=>s.c.id===id),optOf=id=>{const s=window.IOS26&&screen(id);return s&&S.opt[s.k]||{}};
/* 마우스: 앞 화면에서 누른 자리부터 이어지게 하고, 끝 자리를 기억 */
let FROM=null,CAP=null;const m0=R.mouse;R.mouse=(t,p)=>{if(FROM){const s=FROM.s,o=p.filter(k=>k[0]<=s).pop()||p[0];p=[[s,...FROM.at]].concat(p.filter(k=>k[0]>s&&!(!k[3]&&k[1]===o[1]&&k[2]===o[2])))}if(CAP){const z=p[p.length-1];CAP.at=[z[1],z[2]]}m0(t,p)};
function scene(id,t,from,mouse,cap){const s=screen(id),c=s.c,keep=K.O.opt;K.O.opt=Object.assign({},s.o,S.opt[s.k],{bg:'',mc:mouse&&mouseOn()?'':'n',play:1});FROM=from;CAP=cap||null;c.vid=true;
  try{c.draw(t,977,581)}finally{K.O.opt=keep;FROM=CAP=null;c.vid=false}}
const MOVE=1.2;
function timeline(){const L=film(),T=[];let t=0;L.forEach((id,i)=>{const s=cfg.start(id,i,S.nv.load),d=clipOf(id).dur-s,len=d+(+(S.nv.hold||[])[i]||0)*rate(),move=i<L.length-1?MOVE:0;T.push({id,at:t,s,d,len,move});t+=len+move});return{T,total:t}}
const rate=()=>({slow:.75,mid:1,fast:1.35})[K.O.opt.spd]||1;
(function(){const n=Object.assign({},clipOf(home),{id:'ed-film',name:'이어붙인 영상',opts:[],shown:null});
  Object.defineProperty(n,'dur',{value:8,writable:true,configurable:true,enumerable:true});
  n.plan=()=>Math.max(1,timeline().total/rate());
  n.draw=t=>{const {T,total}=timeline();if(!T.length)return;let now=Math.min(t*rate(),total),i=0;while(i<T.length-1&&now>=T[i].at+T[i].len+T[i].move)i++;
    const g=T[i],u=now-g.at,end=g.s+g.d,from=i?{s:g.s,at:cfg.link(T[i-1].id,g.id,optOf(T[i-1].id))}:null;
    if(!g.move||u<g.len){scene(g.id,Math.min(g.s+u,end),from,1);return}
    /* 아래로 내려간 화면은 먼저 위로 올린 뒤 누름 */
    const v=u-g.len,cap={},up=(cfg.top||{})[g.id];scene(g.id,up!=null&&v>.2?up:end,from,0,cap);
    if(mouseOn()){const keep=K.O.opt,l=cfg.link(g.id,T[i+1].id,optOf(g.id));K.O.opt={mc:''};G({dx:20,dy:14},()=>m0(v,[[0,...(cap.at||[560,420])],[.8,...l,1]]));K.O.opt=keep}};
  K.clips.push(n)})();
const FILM=()=>({c:clipOf('ed-film'),k:'ed-film@film',o:{video:1,fps:30,fix:film().some(id=>id===cfg.fix)?1:0},t:0,n:'이어붙인 영상'});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#saveMp4'),on=document.querySelector('.ps-side .ps-seg button.on');
  if(!b||!on||on.textContent!=='영상'||!film().length)return;e.stopImmediatePropagation();e.preventDefault();IOS26.clip(FILM())},true);
/* ── 편집칸: 칸이 없는 탭은 안 띄움 ── */
let shown=['화면','기본'];
function showTabs(){const bar=document.querySelector('.ps-side .ps-seg');if(!bar)return false;let lost=0;[...bar.children].forEach(b=>{const ok=shown.includes(b.textContent);b.style.setProperty('display',ok?'':'none',ok?'':'important');if(!ok&&b.classList.contains('on'))lost=1});if(lost)bar.firstChild.click();return true}
new MutationObserver((m,ob)=>{if(showTabs())ob.disconnect()}).observe(document.querySelector('.ps-side'),{childList:true,subtree:true});
window.SCRP=function(api){
  S=api.S;const cur=api.cur,id=cur.c.id,keep=()=>{api.keep();api.later()},again=()=>{api.keep();api.fields();api.later()};
  const box={};CONTENT.forEach(t=>{box[t]=document.getElementById('ed-'+t);box[t].innerHTML=''});
  const opt=()=>S.opt[cur.k]=S.opt[cur.k]||{};
  const select=(name,value,list,on)=>{const l=el('label','',name),s=el('select');s.setAttribute('data-nokeep','');list.forEach(p=>{const o=el('option','',p[1]);o.value=p[0];s.append(o)});s.value=value;s.onchange=()=>on(s.value);l.append(s);return l};
  /* 해·할 일 같은 고르기는 기본 탭 맨 위로(설정 탭에서는 뺌) */
  const top=el('div','xc'),pull=(cur.c.opts||[]).filter(o=>o.type==='seg'&&o.k!=='mc'&&o.k!=='bg');
  pull.forEach(o=>top.append(select(o.n,opt()[o.k]||'',o.l,v=>{opt()[o.k]=v;again()})));
  if(pull.length){box['기본'].append(top);[...document.querySelectorAll('#opts label,#opts .sc-opt')].forEach(e=>{if(pull.some(o=>e.textContent.startsWith(o.n)))e.remove()})}
  /* 다른 해의 화면은 문구가 달라서 화면에서 찾은 칸을 그대로 씀 */
  const other=cfg.other&&cfg.other(id,opt());
  api.texts.hidden=!other;document.getElementById('pics').hidden=!other;
  const used=new Set(),val=k=>S.edit[k]!=null?S.edit[k]:k,set=(k,v)=>{if(v===k)delete S.edit[k];else S.edit[k]=v};
  const field=(name,key,area)=>{if(used.has(key))return null;used.add(key);const l=el('label','',name),i=el(area?'textarea':'input');i.value=val(key);if(area)i.rows=Math.max(2,key.split('\n').length);i.setAttribute('data-nokeep','');i.autocomplete='off';
    i.oninput=()=>{set(key,i.value);if(cfg.derive)cfg.derive(key,val,set);keep()};l.append(i);return l};
  if(!other)cfg.spec[id](opt()).forEach(([tab,title,rows,ph])=>{const fs=rows.map(r=>typeof r==='function'?r({el,S,keep,set}):field(...r)).filter(Boolean);
    if(fs.length){const d=el('div','xc');fs.forEach(f=>d.append(f));box[tab].append(el('h4','',title),d)}
    if(ph&&ph.length){const d=el('div','xc');ph.forEach(([name,k])=>{if(used.has(k))return;used.add(k);d.append(api.file(k,name))});if(d.children.length)box['사진'].append(el('h4','',title),d)}});
  /* 영상 탭 */
  const v=document.getElementById('ed-vid');v.innerHTML='';const H=S.nv,sets=el('div','xc');
  sets.append(select('첫 화면 시작',H.load||'',[['','주소 치는 것부터'],['on','다 떠 있는 것부터']],x=>{H.load=x;keep()}),select('마우스 화살표',H.mouse||'',[['','보이기'],['n','숨기기']],x=>{H.mouse=x;keep()}));
  v.append(el('h4','','영상 설정'),sets,el('h4','','화면 담기'));const grid=el('div','sc-grid');v.append(grid);
  Object.keys(NAMES).forEach(x=>{const b=el('button'),cv=el('canvas');b.type='button';cv.width=cv.height=2;b.append(cv,'+ '+NAMES[x]);b.onclick=()=>{const a=(H.hold||[]).slice(0,film().length);a[film().length]=0;H.hold=a;H.film=film().concat(x);again()};grid.append(b);
    setTimeout(()=>{const s=window.IOS26&&screen(x);if(s&&b.isConnected)IOS26.draw(cv,s,s.t<0?-s.t*s.c.dur:s.t,.25)},300)});
  const L=film();v.append(el('h4','','영상 순서 ('+L.length+')'));
  L.forEach((x,i)=>{const d=el('div','xc'),ops=el('div','ops');[['u','↑'],['d','↓'],['x','✕ 삭제']].forEach(([a,s])=>{const k=el('button','xb',s);k.type='button';k.setAttribute('data-a',a);
      k.onclick=()=>{const n=film();const h=film().map((_,k)=>+(H.hold||[])[k]||0);if(a==='x'){n.splice(i,1);h.splice(i,1)}else{const j=a==='u'?i-1:i+1;if(j<0||j>=n.length)return;n[i]=n[j];n[j]=x;const t=h[i];h[i]=h[j];h[j]=t}H.film=n;H.hold=h;again()};ops.append(k)});d.append(el('b','',(i+1)+'. '+NAMES[x]+' · 기본 '+Math.round(timeline().T[i].d/rate()*10)/10+'초'),ops);{const hl=el('label','','머무는 시간(초)'),hs=el('input');hs.type='text';hs.inputMode='decimal';hs.autocomplete='off';hs.placeholder='0';hs.setAttribute('data-nokeep','');hs.value=(H.hold||[])[i]||'';hs.oninput=function(){const t=hs.value.replace(/[^\d.]/g,'');if(t!==hs.value)hs.value=t;const a=(H.hold||[]).slice();a[i]=Math.min(600,parseFloat(t)||0);H.hold=a;keep()};hl.append(hs);d.append(hl)};v.append(d)});
  v.append(el('p','sc-hint',L.length?"이 탭에서 아래 '영상 저장'을 누르면 위 순서대로 이어서 저장돼요.":'화면을 눌러 담아 주세요.'));
  shown=TABS.filter(t=>t==='화면'||t==='영상'||t==='설정'||t==='기본'||box[t]&&box[t].children.length||other&&t==='사진');showTabs()};
window.SCRP.init=s=>{S=s;if(!s.nv)s.nv={}};
};
