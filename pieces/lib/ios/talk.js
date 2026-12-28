/* 채팅 한 모션으로 묶기 (프롬·버블): 누가 무엇을 보낼지 한 줄씩 정하면 차례대로 오고 감. 앱의 base·screens 뒤, 채팅 파일 앞에 불러옴
   줄 = {id, w:'a'상대|'me'나, k:'x'메시지|'q'답장(인용)|'p'사진|'v'동영상|'d'음성|'e'이모티콘, x 글·이모지, q 인용할 말, d 음성 초, pl 0이면 안 누름}. set.opt.talk 에 저장, 사진은 칸 tk_<id>
   K.mix(V,f,id,이름,설명,rl,[옵션 키,이름],[[값,이름,길이,parts,그리기],…]) 비슷한 모션을 한 칸에. K.MOVE[옛 id]=(옛 고르기 값)=>[새 id,새 고르기 값] 합친 모션을 이어서 목록에서 옮김 */
(function(){
const {O,S,E,G,lerp,clip,cover}=K,{lp,ty,kb,KT,seg,opt}=IG,KN={x:'메시지',q:'답장',p:'사진',v:'동영상',d:'음성',e:'이모티콘'},ed=s=>O.edit[s]!=null?O.edit[s]:s,row=(id,w,k,x,o)=>Object.assign({id,w,k},x!=null?{x:ed(x)}:{},o),last=()=>K.clips[K.clips.length-1];
/* 고르기에 따라 길이와 구간이 달라지는 모션 */
const vary=(c,f)=>['dur','parts'].forEach(k=>Object.defineProperty(c,k,{get:()=>f()[k],set(){},enumerable:true}));
K.MOVE=K.MOVE||{};
K.mix=(V,f,id,name,sp,rl,q,L)=>{const on=()=>L.find(e=>e[0]===opt(q[0]))||L[0];V(f,id,name,L[0][2],sp,rl,t=>on()[4](t),{parts:L[0][3],opts:[seg(q[0],q[1],L.map(e=>[e[0],e[1]]))]});vary(last(),()=>({dur:on()[2],parts:on()[3]}))};
/* ── 시간표 ── */
const mem={},txt=r=>r.k==='x'||r.k==='q',ok=r=>!(txt(r)||r.k==='e')||String(r.x||'').trim(),GAP={'':1,f:.6,s:1.700};
function plan(A){const R=(Array.isArray((O.opt||{}).talk)?(O.opt||{}).talk:A.def()).filter(ok),key=JSON.stringify([A.id,R,opt('tst'),opt('tty'),opt('tgp'),opt('tdt'),O.lang]);if(mem.k===key)return mem.v;
  const g=GAP[opt('tgp')]||1,type=opt('tty')!=='x',L=[];let t=opt('tst')==='l'?1.700:.6,up=0;
  R.forEach((r,i)=>{const n=R[i+1],me=r.w==='me',e={r};if(me&&txt(r)&&type){if(!up){e.on=t;up=1;t+=.5}const x=A.say(r.x),z=KY.strokes(x).length;e.rt=Math.min(15,Math.max(9,z/3.200));e.ty=t;e.x=x;e.send=ty(0,t,x,e.rt).end+.35;e.at=e.send+.03;t=e.at+.75*g;if(n&&!(n.w==='me'&&txt(n))){e.off=e.at+.5;up=0;t=e.at+Math.max(.95,1.150*g)}}else{if(!me&&A.dots&&opt('tdt')!=='x'&&!(R[i-1]&&R[i-1].w==='a')){e.dt=t+.2;t+=1.200*g}e.at=t;t+=(n&&n.w===r.w?.85:1.150)*g}
    if(r.k==='d'&&r.pl!==0){e.play=e.at+.8;e.pe=e.play+Math.min(3,Math.max(1,(r.d||6)*.45));t=Math.max(t,e.pe+.35)}L.push(e)});
  const z=L[L.length-1],a=L[0]?L[0].on||L[0].at:.6,b=z?Math.max(z.at+.6,(z.pe||0)+.2):1.400;mem.k=key;return mem.v={L,dur:b+.8,parts:[a,b]}}
/* 내용 하나를 대화방이 아는 모양으로 */
function box(r,i,A){const im=K.slot('tk_'+r.id,KN[r.k]+' ('+(i+1)+'번째)'),v=r.k==='v';let w=v?130:216,h=v?230:162;if(im){w=216;h=216*im.height/im.width;if(h>280){h=280;w=Math.max(120,280*im.width/im.height)}h=Math.max(100,h)}
  return{w,h,dr:(x,y,w,h,t)=>lp(()=>clip(x,y,w,h,16,()=>{K.rr(x,y,w,h,0,'#e6dccd');im?cover(im,x,y,w,h):A.art?A.art(r,v,x,y,w,h,t):v?YA.draw(3,x,y,w,h,0):NA.pic([4,6,7,8,2][(r.n||0)%5],x,y,w,h,0)}))}}
function draw(t,A){const P=plan(A),L=P.L,pre=opt('tpr')!=='x',D=A.DM(),base=pre?D:D.slice(0,1),out=[],q0={a:'',me:''};let left=3,up=0,on=null,s='',ps=0,grp=-1;base.forEach(m=>{if(m.x)q0[m.me?'me':'a']=m.x});
  const mm=(()=>{const v=String(opt('ttm','')||A.tm||'9:41').split(':');return v[0]*60+ +v[1]})(),vis=L.filter(e=>t>e.at),V=[];
  L.forEach((e,i)=>{const r=e.r,me=r.w==='me',p=L[i-1],f=!p||p.r.w!==r.w;if(f)grp++;const n=L[i+1],end=!n||n.r.w!==r.w||t<=n.at,old=q0[me?'a':'me'];if(txt(r))q0[r.w]=A.say(r.x);
    if(e.on!=null&&t>e.on){up+=S(t,e.on,.4,1);on=t}if(e.off!=null&&t>e.off){up-=S(t,e.off,.35,1);on=null}
    if(e.ty!=null&&t>=e.ty&&t<e.send)s=ty(t,e.ty,e.x,e.rt).s;if(e.send!=null)ps=Math.max(ps,A.pr(t,e.send));
    if(t>e.at){left=me?left-1:3;const m={me,f:f?1:0,k:opt('tap')==='c'?1:S(t,e.at,.42,.72),tm:end&&A.time?A.time(mm+grp):null,age:t-e.at};
      if(txt(r)){m.x=A.say(r.x);if(r.k==='q')m.q=A.say(r.q)||old}else if(r.k==='e'){m.e=r.x;m.sk=t-e.at}else if(r.k==='d'){m.d=r.d||6;if(e.play)m.u=Math.max(0,Math.min(1,(t-e.play)/(e.pe-e.play)))}else{Object.assign(m,box(r,i,A));m[r.k]=1}
      if(m.k==null)m.k=1;if(e.play)V.push([base.length+out.length,e,m]);out.push(m)}});
  const dt=L.find(e=>e.dt!=null&&t>=e.dt&&t<=e.at);if(dt)out.push({dots:1,f:1,k:opt('tap')==='c'?1:S(t,dt.dt,.3,.9)});const w=L.slice(vis.length).filter(e=>e.r.w==='me').length&&(!L[vis.length]||L[vis.length].r.w==='me'),lo=base.concat(out),B=lerp(A.B,KT-A.up,up);
  const go=()=>{const rc=A.room({t,m:lo,b:B,kb:up>.01,s,on,ps,left:Math.max(w?1:0,left)});let y=null;L.forEach(e=>{if(e.ty!=null&&t>=e.ty-.2&&t<(e.off||1e9)+.4)y=ty(t,e.ty,e.x,e.rt)});kb(up,y);return rc};
  let rc;if(opt('tst')==='l'&&t<1.500)IG.push(S(t,.6,.42,1),()=>A.list(A.pr(t,.6)),()=>{rc=go()});else rc=go();
  K.at('talk',L.map(e=>[e.r.w,e.at]));if(opt('tst')==='l')A.hit(200,A.ly,t,.6);
  L.forEach(e=>{if(e.on!=null)A.hit(170,A.B+28,t,e.on);if(e.send!=null)A.hit(A.sx,KT-A.sy,t,e.send);if(e.off!=null)A.hit(300,300,t,e.off)});
  V.forEach(([j,e,m])=>{if(rc&&rc[j])A.hit(m.me?194:91,rc[j]+24,t,e.play)})}
/* ── 편집 칸 ── */
let who='a';const nm=(A,n)=>(A.kn||{})[n]||KN[n];const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e},btn=(s,a,f,c)=>{const b=el('button',c||'ghost',s);b.type='button';b.setAttribute('aria-label',a);b.onclick=f;return b};
function ui(A,v,save,h){const w=el('div','tk');let R=JSON.parse(JSON.stringify(Array.isArray(v)?v:A.def()));const sw=(on,f,n)=>{const g=el('div','seg');g.setAttribute('role','group');g.setAttribute('aria-label',n);[['a',A.you],['me','나']].forEach(p=>{const b=btn(p[1],p[1],()=>f(p[0]),' ');b.setAttribute('aria-pressed',p[0]===on);g.append(b)});return g},put=soft=>save(JSON.parse(JSON.stringify(R)),soft),re=()=>{put();show()};
  const show=()=>{w.innerHTML='';R.forEach((r,i)=>{const c=el('div','tkr'),a=el('div','tkh'),b=el('div','tkb'),k=el('select'),inp=(key,n,ph,mode)=>{const e=el('input');e.value=r[key]==null?'':r[key];e.placeholder=ph;e.setAttribute('aria-label',(i+1)+'번째 '+n);if(mode)e.type=mode;else e.dataset.w=1;e.oninput=()=>{r[key]=mode?Math.min(59,Math.max(1,+e.value||1)):e.value;put(1)};return e};
      const mv=(d,n,s)=>{const e=btn(s,(i+1)+'번째 '+n,()=>{R.splice(i+d,0,R.splice(i,1)[0]);re()});e.disabled=!R[i+d];return e};
      a.append(el('i','num',String(i+1)),sw(r.w,x=>{r.w=x;re()},(i+1)+'번째 보내는 사람'),mv(-1,'위로','↑'),mv(1,'아래로','↓'),btn('✕',(i+1)+'번째 지우기',()=>{R.splice(i,1);re()}));
      Object.keys(KN).forEach(n=>{const o=el('option','',nm(A,n));o.value=n;k.append(o)});k.value=r.k;k.setAttribute('aria-label',(i+1)+'번째 보낼 것');k.onchange=()=>{const was=r.k;r.k=k.value;if(r.k==='e'&&!txt({k:'e'})&&was!=='e'){r.t=r.x;r.x=r.e||(A.stk?A.stk[0][0]:'🫶')}else if(was==='e'){r.e=r.x;r.x=r.t||''}re()};b.append(k);
      if(txt(r))b.append(inp('x','글','보낼 말'));if(r.k==='e'){if(A.stk){const q=el('select');A.stk.forEach(z=>{const o=el('option','',z[1]);o.value=z[0];q.append(o)});q.value=A.stk.some(z=>z[0]===r.x)?r.x:A.stk[0][0];q.setAttribute('aria-label',(i+1)+'번째 스티커 고르기');q.onchange=()=>{r.x=q.value;put()};b.append(q)}else b.append(inp('x','이모티콘','🫶'))}
      if(r.k==='d'){const l=el('label','tkc','눌러 듣기'),x=el('input');x.type='checkbox';x.checked=r.pl!==0;x.onchange=()=>{if(x.checked)delete r.pl;else r.pl=0;put()};l.prepend(x);const n=inp('d','음성 길이(초)','6','number');n.value=r.d||6;b.append(n,el('span','','초'),l)}
      c.append(a,b);if(r.k==='q')c.append(inp('q','인용할 말','인용할 말 (비우면 바로 앞에 한 말)'));if(r.k==='p'||r.k==='v'){const d=el('div','tkp');h.photos(d,['tk_'+r.id],{p:{['tk_'+r.id]:KN[r.k]},own:1});c.append(d)}w.append(c)});
    const f=el('div','tka');f.append(el('b','','추가하기'),sw(who,x=>{who=x;show()},'추가할 때 보내는 사람'));const g=el('div','tkg');Object.keys(KN).forEach(n=>g.append(btn('+ '+nm(A,n),nm(A,n)+' 추가',()=>{const ids=R.filter(r=>r.k==='p').length;R.push(Object.assign({id:Date.now().toString(36),w:who,k:n},n==='e'?{x:A.stk?A.stk[0][0]:'🫶'}:n==='d'?{d:6}:n==='p'?{n:ids}:txt({k:n})?{x:who==='me'?'응 알겠어!':'오늘 하루 어땠어?'}:{}));re()})));f.append(g);
    if(Array.isArray((O.opt||{}).talk))f.append(btn('처음 대화로 되돌리기','처음 대화로 되돌리기',()=>{R=A.def();save(null);show()},'ghost wide'));f.append(el('p','none',A.hint));w.append(f)};show();return w}
/* 모션 등록: V 앱의 등록 함수, A 앱마다 다른 것 {id,you,DM,room,list,B,up,sx,sy,ly,tm,time,say,def,hit,pr,hint} */
K.talk=(V,f,id,name,sp,rl,A)=>{A.id=id;A.say=A.say||(s=>String(s==null?'':s));V(f,id,name,6,sp,rl,t=>draw(t,A),{parts:[.6,5],opts:[{k:'talk',n:'보낼 것 (위에서부터 차례대로)',type:'ui',ui:(v,save,h)=>ui(A,v,save,h)},seg('tst','시작',[['','대화방에서'],['l','목록에서 들어가며']]),seg('tty','내가 글 보낼 때',[['','치는 모습 보이기'],['x','바로 보내기']]),seg('tap','말풍선이 나타나는 방식',[['','올라오며'],['c','바로 (하드 컷)']]),...(A.dots?[seg('tdt','답장 전 입력 중 표시',[['','보이기'],['x','없애기']])]:[]),seg('tgp','사이 간격',[['f','짧게'],['','보통'],['s','길게']]),seg('tpr','앞에 나눈 대화',[['','보이기'],['x','없애기']]),...(A.time?[{k:'ttm',n:'보낸 시각',type:'time',v:A.tm}]:[]),...(A.opts||[])]});const c=last();vary(c,()=>plan(A));
  /* 줄에 적은 글은 문구 칸에 또 나오지 않게 함 */
  c.mine=s=>{const z=x=>String(x||'').replace(/\s/g,''),v=z(s),w=plan(A).L.map(e=>z(A.say(e.r.x))+' '+z(A.say(e.r.q)));if(v&&w.some(x=>x.indexOf(v)>=0||v.length>1&&x.indexOf(v.slice(0,-1))>=0||v.slice(-1)==='…'&&x.indexOf(v.slice(0,-1))>=0))return true;return!!A.tre&&A.tre.test(s)}};
K.talk.row=row;K.talk.vary=vary;
})();
