/* 회의 참가자: 한 사람씩 이름·비디오·마이크·사진을 정하고 최대 20명까지 더한다(O.opt.zppl). 회의·공유 모션이 같은 명단을 씀 */
(function(){
const {O}=K,MAX=20,AL=[0,1,2,7,5,4,6,3],
/* 앞의 8명은 원래 샘플 인물, 그 뒤는 사진 없는 새 사람 */
base=b=>{const n=ZM.PP[b][0];return{id:'p'+b,b,n:O.edit[n]!=null?O.edit[n]:n,v:b===6?0:1,a:b===6?0:1}},
DEF=n=>AL.slice(0,n).map(base),
next=L=>{const b=AL.find(b=>!L.some(p=>p.b===b));if(b!=null)return base(b);let i=L.length+1;while(L.some(p=>p.n==='참가자 '+i))i++;return{id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),b:7+i,n:'참가자 '+i,v:0,a:1}},
/* 자리 번호 → 사람. 모션 속 역할(말하는 사람 등)은 자리 번호로 정해져 있다 */
map=n=>{const P=(O.opt.zppl||DEF(n)).slice(0,MAX),m={L:P.map((_,i)=>i<8?AL[i]:i)};P.forEach((p,i)=>m[m.L[i]]=p);return m},
ui=n=>(v,save,h)=>{const box=document.createElement('div');let L=(v||DEF(n)).map(p=>Object.assign({},p)),open=null;
 const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e},btn=(s,c,f)=>{const b=el('button',c,s);b.type='button';b.onclick=e=>{e.preventDefault();e.stopPropagation();f()};return b},
 put=()=>{save(L,1);draw()},chk=(s,k,p)=>{const l=el('label','ln',s),i=el('input');i.type='checkbox';i.checked=!!p[k];i.onchange=()=>{p[k]=i.checked?1:0;put()};l.append(i);return l};
 const draw=()=>{box.textContent='';box.append(el('p','none','지금 '+L.length+'명 · 최대 '+MAX+'명'));L.forEach((p,i)=>{const d=el('details','plc'),s=el('summary','',(i+1)+'. '+p.n),l=el('label','cmf','이름'),x=el('input'),k=(p.v?'tk_zm':'tk_za')+p.id,ph=t=>h.photos(t,[k],{p:{[k]:p.v?'카메라 화면':'프로필 사진'},own:1,solo:1});if(h.m==='p'){const e=el('div','plc');e.append(el('b','',(i+1)+'. '+p.n));ph(e);box.append(e);return}d.open=open===p.id;d.ontoggle=()=>{if(d.open)open=p.id;else if(open===p.id)open=null};
   x.value=p.n;x.oninput=()=>{p.n=x.value;s.textContent=(i+1)+'. '+p.n;save(L,1)};l.append(x);d.append(s,l,chk('비디오 켜기','v',p),chk('마이크 켜기','a',p));if(h.m!=='t')ph(d);const rm=btn('지우기','ghost',()=>{L.splice(i,1);put()});rm.disabled=L.length<2;d.append(rm);box.append(d)});
  if(h.m==='p')return;const add=btn('＋ 참가자 추가','main',()=>{if(L.length>=MAX)return;const p=next(L);L.push(p);open=p.id;put()}),all=btn(MAX+'명까지 채우기','ghost',()=>{while(L.length<MAX)L.push(next(L));put()}),r=el('div','acts');add.disabled=all.disabled=L.length>=MAX;r.append(add,all);box.append(r);
  box.append(btn('참가자 처음으로 되돌리기','ghost',()=>{L=DEF(n);save(null,1);draw()}))};
 draw();return box};
ZM.people={map,opt:n=>({k:'zppl',n:'참가자',type:'ui',v:null,ui:ui(n)})};
})();
