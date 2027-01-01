/* 저장: 사진과 작업은 이 기기의 IndexedDB(edit-sticker)에만 둔다. 서버로 보내는 코드는 없다 */
(function(){
const SP=window.SP;let db;const open=()=>db||(db=new Promise((ok,no)=>{const r=indexedDB.open('edit-sticker',1);r.onupgradeneeded=()=>{r.result.createObjectStore('ph',{keyPath:'id'});r.result.createObjectStore('pr',{keyPath:'id'})};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
const rq=(st,md,f)=>open().then(d=>new Promise((ok,no)=>{const t=d.transaction(st,md),r=f(t.objectStore(st));t.oncomplete=()=>ok(r&&r.result);t.onerror=t.onabort=()=>no(t.error)}));
const D=SP.db={put:(s,v)=>rq(s,'readwrite',o=>o.put(v)),get:(s,k)=>rq(s,'readonly',o=>o.get(k)),all:s=>rq(s,'readonly',o=>o.getAll()),del:(s,k)=>rq(s,'readwrite',o=>o.delete(k))};
const uid=SP.uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),two=n=>String(n).padStart(2,'0');SP.day=d=>{d=d||new Date();return d.getFullYear()+'.'+two(d.getMonth()+1)+'.'+two(d.getDate())};
SP.fresh=()=>({id:uid(),t:Date.now(),nm:'',ph:[],fm:'skylove',bgs:'',bdk:'',top:1,ly:'g4',pr:'auto',n:0,auto:0,cells:[],fl:'ppo',st:.85,pf:{},mx:'all',ds:SP.FR.skylove.ds,sd:0,cut:1,bk:'b',fx:{},bd:1,bd2:0,dc:1,it:[],dt:SP.day(),out:{ty:'png',q:'hi',mg:0,pa:0,up:1}});
SP.S=null;const H={u:[],r:[]};const snap=()=>JSON.stringify(SP.S);let last='';
SP.hist=()=>({u:H.u.length,r:H.r.length});
/* 바꾼 뒤 부른다: 되돌리기에 쌓고, 화면을 다시 그리고, 저절로 저장한다 */
SP.commit=()=>{const s=snap();if(s!==last){H.u.push(last);if(H.u.length>60)H.u.shift();H.r=[];last=s;later()}SP.draw&&SP.draw()};
const back=(a,b)=>{if(!a.length)return;b.push(last);last=a.pop();SP.S=JSON.parse(last);later();SP.draw&&SP.draw();SP.panel&&SP.panel()};SP.undo=()=>back(H.u,H.r);SP.redo=()=>back(H.r,H.u);
SP.use=S=>{SP.S=S;H.u=[];H.r=[];last=snap();try{localStorage.setItem('edit-sticker-cur',S.id)}catch(e){}};
let tm;const later=()=>{clearTimeout(tm);tm=setTimeout(SP.save,700)};
SP.save=async()=>{clearTimeout(tm);const S=SP.S;if(!S||!S.ph.length)return;S.t=Date.now();const o=JSON.parse(JSON.stringify(S));try{const c=SP.sheet(S,Math.min(300,300*SP.lay(S).W/SP.lay(S).H*1.4),{keep:0});o.th=c.toDataURL('image/jpeg',.82)}catch(e){}try{await D.put('pr',o);SP.saveErr=0}catch(e){SP.saveErr=1;SP.note&&SP.note('저장 공간이 모자라 자동 저장을 못 했어요. 완성한 사진을 먼저 내려받아 주세요.')}};
addEventListener('pagehide',()=>{if(tm)SP.save()});document.addEventListener('visibilitychange',()=>{if(document.hidden)SP.save()});
const toC=async b=>{const u=URL.createObjectURL(b);try{const i=new Image();i.src=u;await i.decode();const k=Math.min(1,1800/Math.max(i.naturalWidth,i.naturalHeight)),c=SP.mk(i.naturalWidth*k,i.naturalHeight*k),g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,0,0,c.width,c.height);return c}finally{URL.revokeObjectURL(u)}};
/* 파일 한 장 넣기: 줄여서 저장하고 얼굴을 찾는다 */
SP.addFile=async f=>{const c=await toC(f),id=uid(),o={c,w:c.width,h:c.height,f:[],b:null,wait:1};SP.IM[id]=o;const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.93));await D.put('ph',{id,b,o:f,w:o.w,h:o.h,f:[],bd:null}).catch(()=>{});return id};
SP.find=async id=>{const o=SP.IM[id];if(!o||!o.wait)return;const r=await SP.faces(o.c);o.f=r.f;o.b=r.b;o.m=r.m;o.ok=r.ok;o.wait=0;const q=await D.get('ph',id).catch(()=>0);if(q){q.f=r.f;q.bd=r.b;q.mk=r.m?r.m.toDataURL():'';q.ok=r.ok;D.put('ph',q).catch(()=>{})}return r};
SP.loadPh=ids=>Promise.all(ids.map(async id=>{if(SP.IM[id])return;if(/^s\d+$/.test(id))return SP.loadSm([id]);const q=await D.get('ph',id);if(!q)return;const c=await toC(q.b);let m=null;if(q.mk){const i=new Image();i.src=q.mk;await i.decode().then(()=>{m=SP.mk(i.naturalWidth,i.naturalHeight);m.getContext('2d').drawImage(i,0,0)}).catch(()=>{})}SP.IM[id]={c,w:c.width,h:c.height,f:q.f||[],b:q.bd,m,ok:q.ok,wait:q.ok==null||q.mk==null?1:0}}));
/* 내려받을 때만 원본 크기 사진을 잠깐 불러온다 */
SP.hires=async S=>{const U=[];for(const id of new Set(S.cells.map(c=>c.p))){const p=SP.IM[id],q=p&&await D.get('ph',id).catch(()=>0);if(!q||!q.o)continue;const u=URL.createObjectURL(q.o),i=new Image();i.src=u;try{await i.decode();p.hi=i;p.hk=i.naturalWidth/p.w}catch(e){}U.push([p,u])}return()=>U.forEach(([p,u])=>{delete p.hi;delete p.hk;URL.revokeObjectURL(u)})};
SP.setFm=(k,keep)=>{const S=SP.S,f=SP.FR[k];S.fm=f?k:'';S.ds=f?f.ds:null;S.mx='all';S.sd=0;S.bgs='';S.bdk='';S.top=1;S.auto=0;S.bd=1;S.cells.forEach(c=>{delete c.d;delete c.w;delete c.ws});if(f&&!keep)SP.setLy(f.ly,f.ly==='free'?5:f.ly==='big'?4:0);else SP.fill()};
SP.openPr=async id=>{const o=await D.get('pr',id);if(!o)return false;delete o.th;delete o.fr;delete o.tt;if(!SP.LY[o.ly])o.ly='s8';if(o.fm&&!SP.FR[o.fm])o.fm='';await SP.loadPh(o.ph);o.ph=o.ph.filter(p=>SP.IM[p]);SP.use(o);SP.fill();return true};
SP.dup=async id=>{const o=await D.get('pr',id);o.id=uid();o.t=Date.now();o.nm=(o.nm||'')+(o.nm?' ':'')+'복사본';await D.put('pr',o)};
/* 지울 때 다른 작업이 쓰지 않는 사진도 함께 지운다 */
SP.drop=async id=>{const o=await D.get('pr',id);await D.del('pr',id);const A=await D.all('pr'),K=new Set(A.flatMap(x=>x.ph));for(const p of (o?o.ph:[]))if(!K.has(p)&&!(SP.S&&SP.S.id!==id&&SP.S.ph.includes(p))){await D.del('ph',p);if(!/^s\d/.test(p))delete SP.IM[p]}if(SP.S&&SP.S.id===id)SP.S=null};
/* 칸마다 사진 배정: 모자라면 처음부터 다시 쓴다. 같은 사진이 그대로 있는 칸은 맞춰 둔 자리를 지킨다 */
SP.fill=re=>{const S=SP.S,n=SP.count(S),old=S.cells||[];S.cells=[];for(let i=0;i<n;i++){const o=old[i]||{},p=!re&&o.p&&S.ph.includes(o.p)?o.p:S.ph[i%Math.max(1,S.ph.length)];const c=o.p===p?o:{p};if(o.p!==p){/* 같은 사진이 또 나오면 크기·방향을 조금씩 바꾼다 */const v=Math.floor(i/Math.max(1,S.ph.length))%6;if(v){c.z=[1,1.3,.78,1.15,.9,1.45][v];if(v%2)c.m=true;c.r=[0,-6,5,0,-4,7][v]}}['q','d','w','ws'].forEach(k=>{if(o[k]!=null)c[k]=o[k]});S.cells.push(c)}};
SP.setLy=(k,n)=>{const S=SP.S;S.ly=k;S.n=n||0;S.cells=(S.cells||[]).map(c=>{const d=Object.assign({},c);delete d.q;return d});SP.fill(1)};
SP.autoFill=()=>{const S=SP.S,a=SP.autoLy(S.ph.length);if(S.auto)SP.setLy(a[0],a[1]);else SP.fill()}})();
