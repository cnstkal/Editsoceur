/* 채팅하기의 장면 줄(알림·채팅 목록·방 들어가기·홈 화면·프로필 보기): 대화 줄 사이 아무 데나 넣고 옮길 수 있다.
   장면이 바뀌어도 같은 대화·같은 사람이 이어진다. KK.TKS={KN 줄 종류, is, noti, start, step, draw} */
(function(){
const {O,lerp,S,T,G,clip,rr,press}=K,A=KK,I=IG,{W,c01,lb,tp}=I,{friends,chats,prof,CY0,CH,nm}=A;
const KN=[['sn_app','홈 화면에서 카톡 열기','장면'],['sn_noti','알림 누르고 들어오기','장면'],['sn_list','채팅 목록으로','장면'],['sn_friends','친구 목록으로','장면'],['sn_in','방 들어가기','장면'],['sn_home','홈 화면으로','장면'],['sn_prof','프로필 보기','장면']],is=r=>String(r.k).indexOf('sn_')===0;
/* 말풍선에 하는 일·서랍·통화는 03-act.js(A.TKS.ext)가 더함 */
const isMsg=r=>/^(x|q|m|p|v|d|f|vo|map|con|cal)$/.test(r.k)&&(!/^[xqm]$/.test(r.k)||!!String(r.x||'').trim()),inRoom=r=>isMsg(r)||/^(day|nw|in|out|sys|rd|ku|kd)$/.test(r.k);
/* 알림에 뜨는 줄: 그 뒤에 내가 말하기 전 상대가 처음 새로 보내는 것. 없으면 그 앞 상대의 마지막 것 */
function noti(l,i){for(const r of l.slice(i+1)){if(!isMsg(r)||r.st)continue;if(r.w)return r;break}
  return l.slice(0,i).reverse().find(r=>isMsg(r)&&r.w)||l.find(r=>isMsg(r)&&r.w&&r.st)||null}
/* 처음 화면: 처음으로 새로 나오는 줄이 정함 */
function start(l){const f=l.find(r=>is(r)||!r.st&&inRoom(r));if(!f)return'room';return f.k==='sn_mo'?f:f.k==='sn_noti'||f.k==='sn_home'||f.k==='sn_app'?'home':f.k==='sn_list'||f.k==='sn_in'?'list':f.k==='sn_friends'?'friends':'room'}
/* st {scr 지금 화면, t, V 장면, seen 방에 들어간 적} 에 장면 하나를 더함 */
function add(st,k,dur,to,o){if(k==='in'&&st.scr==='friends')add(st,'list',1.200,'list');st.V.push(Object.assign({k,a:st.t,d:dur,from:st.scr,to},o));st.t+=dur;st.scr=to;if(to==='room')st.seen=1}
function step(st,r,l,i){const s=st.scr;
  if(r.k==='sn_app'){const to=r.app==='friends'?'friends':'list';if(s!=='home')add(st,'home',1.200,'home');add(st,to,1.700,to)}
  else if(r.k==='sn_mo'){const d=motion(r);if(d)add(st,'mo',d,/^ka-(room|media|msg|drawer|notice|call|voice|face)/.test(r.m)?'room':r,{r})}
  else if(r.k==='sn_noti'){if(s!=='home')add(st,'home',1.200,'home');const n=noti(l,i);add(st,'noti',2.600,'room',{n})}
  else if(r.k==='sn_friends')add(st,'friends',s==='friends'?1.200:1.700,'friends');
  else if(r.k==='sn_list')add(st,'list',s==='list'?1.200:1.700,'list');
  else if(r.k==='sn_in'){if(s==='room')return;add(st,'in',s==='home'?2.300:1.300,'room')}
  else if(r.k==='sn_home')add(st,'home',1.300,'home');
  else if(A.TKS.ext[r.k]){if(s!=='room')add(st,'in',s==='home'?2.300:1.300,'room');const q=A.TKS.ext[r.k].len(r);add(st,'x',q[0],'room',{r,done:q[1]})}
  else if(r.k==='sn_prof'){if(s!=='room')add(st,'in',s==='home'?2.300:1.300,'room');add(st,'prof',3,'room')}}
/* 다른 모션을 장면 한 칸으로 그대로 불러옴: 그 동작의 고르기 값만 잠깐 바꿔 그림. 돌려주는 값은 길이(초) */
function motion(r,u){const c=K.clips.find(c=>c.id===r.m);if(!c)return 0;const k=c.act||(c.opts.find(q=>/^jn_/.test(q.k))||{}).k,had=k&&k in O.opt,old=k&&O.opt[k];if(k){if(r.v)O.opt[k]=r.v;else delete O.opt[k]}
  try{if(u!=null)c.draw(Math.max(0,Math.min(u,c.dur-.001)),393,852);return c.dur}finally{if(k){if(had)O.opt[k]=old;else delete O.opt[k]}}}
const slide=(k,L,R)=>{const u=c01(k);if(u<.999)G({dx:-110*u},()=>{L();lb(()=>G({a:.12*u},()=>rr(-2,-2,397,860,0,'#000')))});if(u>.001)G({dx:393*(1-u)},()=>clip(0,0,393,852,0,R))};
/* 화면 그리기. P 시간표, room() 대화방 그리기, txt(줄) 그 줄의 한 줄 글 */
function draw(t,P,room,txt,g,cx){const N=A.notif,n=g?1:0,V=P.V;let v=null;for(const q of V)if(t>=q.a)v=q;
  const home=()=>{N.home();I.bar(W)};
  /* 목록의 그 방 줄에는 지금까지의 마지막 말이 보임 */
  const list=p=>{const last=P.X.filter(e=>e.at!=null&&e.at<=t&&isMsg(e.r)).pop(),seen=P.V.some(q=>q.to==='room'&&q.a<=t)||P.from==='room',o={p:p||0};if(last)o.s=txt(last.r);if(seen)o.bk=0;chats({r:{[n]:o}})};
  const scr=s=>typeof s==='object'?motion(s,99):s==='room'?room():s==='list'?list():s==='friends'?friends():home();
  if(!v)return scr(P.from);
  const u=t-v.a,a=v.a;
  if(u>=v.d)return scr(v.to);
  if(v.k==='mo')return motion(v.r,u);
  if(typeof v.from==='object'&&/^(list|friends|home|in)$/.test(v.k))return scr(u<.4?v.from:v.to);
  if(v.k==='x'){const e=v.e||{},n=e.tg?cx.n(e.tg):null;if(e.tg&&n==null)return room();return A.TKS.ext[v.r.k].draw({t,a,u,len:v.d,r:v.r,e,g,P,room:cx.R,l:cx.l,n,copt:cx.copt})}
  if(v.k==='noti'){const b=a+1.700,k=S(t,b,.48,1),c=c01(k),q=S(t,a+.4,.5,.86),r=v.n,w=r&&g?r.w:1,body=r?txt(r):K.F('새 메시지','New message');
    const e=g?[[1,2,3],K.L('대학교 친구들','College friends'),nm(w)+': '+body]:[1,nm(1),body];
    if(c<.999)scr(v.from);
    if(k<=.01)G({dy:-150*(1-q)},()=>G({s:1-.03*press(t,b-.13),x:196,y:91},()=>N.card(54,e,{op:1})));
    else clip(lerp(14,0,k),lerp(54,0,k),lerp(365,393,k),lerp(74,852,k),lerp(25,55,c),()=>{G({a:c01(c*2.200)},room);if(c<.4)G({a:1-c*2.500},()=>N.card(54,e,{op:1}))});
    I.bar(c>.6?null:W);tp(190,91,t,b-.050);return}
  if(v.k==='friends'){if(v.from==='friends')return friends();if(v.from==='home'){const k=S(t,a+.5,.45,1);home();if(k>.002)G({s:lerp(.2,1,c01(k)),x:196,y:420,a:c01(k*2)},()=>clip(0,0,393,852,55,()=>friends()));tp(52,250,t,a+.45);return}
    if(v.from==='room'){slide(1-S(t,a+.4,.5,1),()=>friends(),room);tp(37,80,t,a+.35);return}if(u<.55)scr(v.from);else friends();tp(39,800,t,a+.5);return}
  if(v.k==='list'){if(v.from==='list')return list();if(v.from==='friends'){if(u<.55)friends();else list();tp(118,800,t,a+.5);return}if(v.from==='home'){const k=S(t,a+.5,.45,1);home();if(k>.002)G({s:lerp(.2,1,c01(k)),x:196,y:420,a:c01(k*2)},()=>clip(0,0,393,852,55,()=>list()));tp(52,250,t,a+.45);return}
    slide(1-S(t,a+.4,.5,1),()=>list(),room);tp(37,80,t,a+.35);return}
  if(v.k==='in'){let b=a+.4;if(v.from==='home'){const k=S(t,a+.5,.45,1);b=a+1.400;if(t<a+1){home();if(k>.002)G({s:lerp(.2,1,c01(k)),x:196,y:420,a:c01(k*2)},()=>clip(0,0,393,852,55,()=>list()));tp(52,250,t,a+.45);return}}
    slide(S(t,b+.1,.5,1),()=>list(press(t,b-.1)),room);tp(190,CY0+CH*n+34,t,b);return}
  if(v.k==='home'){if(v.from==='home')return home();const k=c01(S(t,a+.4,.45,1));if(k<.001)return scr(v.from);home();if(k<.999)G({s:1-.8*k,x:196,y:560,a:1-k},()=>clip(0,0,393,852,55,()=>scr(v.from)));tp(196,838,t,a+.35);return}
  if(v.k==='prof'){const b=a+2.200,k=S(t,a+.5,.45,1)-S(t,b,.42,1);const m=P.X.filter(e=>e.w&&e.m&&e.m.ry!=null&&e.at<=t).pop(),who=m&&g?m.w:1;room();
    if(k>.002){/* 늘 아래에서 서서히 올라오고 닫을 때 내려감(사용자 요청: 하드 컷 아님) */G({dy:852*(1-c01(k))},()=>clip(0,0,393,852,55,()=>prof(who,{px:press(t,b-.13)})));I.bar(k>.95?W:null)}tp(30,m?Math.max(130,m.m.ry+10):600,t,a+.4);tp(38,80,t,b-.050);return}}
A.TKS={KN,is,isMsg,inRoom,noti,start,step,draw};
})();
