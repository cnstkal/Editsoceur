/* PC방 카운터: 좌석·손님·대화·주문 자료와 저장(이 기기 안에만) */
window.PB=(()=>{const P={},KEY='pcbang-2';
P.SOON=600;const CF=()=>({title:'PC방 카운터 관리 프로그램',rate:1200,menu:MENU0.map(m=>[...m]),col:{free:'#1a1a1a',rsv:'#6b5d1c',use:'#2f4a9c',soon:'#b0620c',over:'#a32620'}});
const MENU0=[['신라면',4000],['짜파게티',4500],['치즈라면',4800],['김치볶음밥',6500],['제육덮밥',7000],['핫도그',2800],['감자튀김',3500],['만두',4000],['콜라',1500],['사이다',1500],['아이스티',2500],['아메리카노',2500],['이온음료',1800],['과자',1500]];
P.APP=['롤플레잉','총싸움 게임','축구 게임','인터넷','동영상','카드 게임','레이싱 게임','문서 작업'];
const NM='김민수 이지훈 박서준 최유진 정다은 강현우 조수빈 윤태호 장예린 임동현 한소희 오재석 신유나 서준영 권혁진 황보라 안지민 송민재 류하늘 홍성우 전은지 고대현 문채원 양승호 손예지 배준혁 백수아 허진우 남궁민 심규리 노태윤 하은채 곽민규 성시우 차은별 주영훈 우다현 구본석 나윤서 진세라 지상훈 엄태준 채송화 원도윤 천유림'.split(' ');
P.RATE=1200;P.MENU=MENU0;const rnd=s=>()=>(s=s*16807%2147483647)/2147483647;
const at=(h,m)=>String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');
P.now=()=>{const d=new Date();return at(d.getHours(),d.getMinutes())};
const ago=m=>{const d=new Date(Date.now()-m*6e4);return at(d.getHours(),d.getMinutes())};
/* used·left 는 초. left 가 null 이면 후불(쓴 만큼) */
const fresh=()=>{const R=rnd(20040523),S=[];let k=0;const free=[5,9,16,17,26,31,38,42,47,48,55,60],rsv={20:['서가영','19:00'],34:['유동건','20:30'],51:['민경서','18:40']},soon={7:410,28:95,44:560},over=[36];
 for(let n=1;n<=60;n++){const s={n,st:'free',chat:[],ord:[],un:0};if(rsv[n])Object.assign(s,{st:'rsv',name:rsv[n][0],rt:rsv[n][1]});else if(!free.includes(n)){const post=R()<.22&&!soon[n]&&n!==36&&n!==23;s.st='use';s.name=NM[k++%NM.length];s.mem=R()<.75;s.used=Math.floor(600+R()*13800);s.left=post?null:soon[n]||(over.includes(n)?0:Math.floor(900+R()*12600));s.paid=post?0:Math.round((s.used+s.left)/3600*P.RATE/100)*100;s.due=0;s.app=P.APP[Math.floor(R()*P.APP.length)]}S.push(s)}
 const c=(n,m,L)=>S[n-1].chat=L.map((t,i)=>({w:i%2?'c':'g',t,at:ago(m-Math.floor(i/2))}));
 c(1,14,['저기요.','네, 말씀하세요.','마우스가 안 움직여요.','확인해 드리겠습니다.']);c(12,9,['라면 하나 주문할게요.','네, 가져다드리겠습니다.']);c(23,6,['시간 1시간 추가해주세요.','네, 추가해 드렸습니다.']);c(7,3,['자리 옮겨도 되나요?']);S[6].un=1;c(33,2,['헤드셋 소리가 한쪽만 나와요.']);S[32].un=1;
 const o=(n,id,i,q,st,m,pd)=>{S[n-1].ord.push({id,i,q,st,at:ago(m),pd});if(!pd)S[n-1].due+=P.MENU[i][1]*q};o(12,1,0,1,1,9,0);o(3,2,8,2,2,31,1);o(28,3,6,1,2,40,1);o(41,4,4,1,0,4,0);o(41,5,9,1,0,4,0);
 return{S,oid:6,sale:184500,mac:['안녕하세요.','피카라이브 담당자입니다.','잠시만 기다려 주세요.','주문하신 상품 가져다드리겠습니다.','이용 시간이 종료되었습니다.','자리 확인 부탁드립니다.','','','',''],log:[],opt:{auto:1,snd:1,spd:1}}};
let D;try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!D||!D.S||!D.S.length)D=fresh();P.D=D;D.cfg=Object.assign(CF(),D.cfg);D.cfg.col=Object.assign(CF().col,D.cfg.col);P.RATE=D.cfg.rate;P.MENU=D.cfg.menu;
P.setCfg=()=>{P.RATE=D.cfg.rate;P.MENU=D.cfg.menu;P.emit('cfg')};
/* 상품 자리 바꾸기·지우기(to 가 음수면 지움): 이미 한 주문이 가리키는 번호도 같이 맞춤 */
P.moveMenu=(i,to)=>{const M=D.cfg.menu;if(to===-9){if(M.length<2)return;(D.ex||[]).forEach(s=>s.ord=[]);D.S.forEach(s=>s.ord.filter(o=>o.i===i).forEach(o=>P.cancel(s.n,o.id)));M.splice(i,1);D.S.forEach(s=>s.ord.forEach(o=>{if(o.i>i)o.i--}))}else{if(to<0||to>=M.length)return;M.splice(to,0,M.splice(i,1)[0]);D.S.forEach(s=>s.ord.forEach(o=>{o.i=o.i===i?to:o.i===to?i:o.i}))}P.emit('order')};
/* 좌석 수: 줄이면 뒤쪽 좌석은 따로 두었다가 다시 늘릴 때 그대로 돌려줌 */
P.MAX=200;P.resize=n=>{n=Math.max(1,Math.min(P.MAX,Math.round(+n)||1));const S=D.S,X=D.ex=D.ex||[];while(S.length>n){const s=S.pop();P.emit('gone',s.n);X.push(s)}while(S.length<n)S.push(X.pop()||{n:S.length+1,st:'free',chat:[],ord:[],un:0});P.emit('size');P.emit('order')};
let tm;P.save=()=>{clearTimeout(tm);tm=setTimeout(P.flush,300)};P.flush=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};addEventListener('pagehide',()=>P.flush());
P.reset=()=>{clearTimeout(tm);P.flush=()=>{};localStorage.removeItem(KEY);location.reload()};
const L={};P.on=(e,f)=>(L[e]=L[e]||[]).push(f);P.emit=(e,...a)=>(L[e]||[]).forEach(f=>f(...a));
P.seat=n=>D.S[n-1];P.using=()=>D.S.filter(s=>s.st==='use');
P.won=v=>Math.round(v).toLocaleString('ko-KR')+'원';
P.hm=s=>{s=Math.max(0,Math.floor(s));return at(Math.floor(s/3600),Math.floor(s/60)%60)};P.hms=s=>P.hm(s)+':'+String(Math.max(0,Math.floor(s))%60).padStart(2,'0');
/* 좌석 모습: free rsv use soon over */
P.look=s=>s.st!=='use'||s.left==null?s.st:s.left<=0?'over':s.left<=P.SOON?'soon':'use';
P.ST={free:'빈자리',rsv:'예약',use:'사용 중',soon:'종료 임박',over:'시간 종료'};
P.fee=s=>s.left==null?Math.ceil(s.used/600)*P.RATE/6:0;
P.owe=s=>s.st==='use'?(s.due||0)+P.fee(s):0;
P.pay=s=>s.st!=='use'?'':P.owe(s)?'미결제 '+P.won(P.owe(s)):'결제 완료';
P.note=t=>{D.log.unshift({at:P.now(),t});D.log.length=Math.min(D.log.length,200);P.emit('log')};
const ch=s=>{P.emit('seat',s.n);P.save()};P.touch=ch;
P.add=(n,min)=>{const s=P.seat(n);if(s.st!=='use'||s.left==null)return 0;const m=Math.max(min*60,-s.left),f=Math.round(m/3600*P.RATE/100)*100;s.left+=m;s.due=(s.due||0)+f;if(s.due<0){s.back=(s.back||0)-s.due;s.due=0}s.warn=s.left<=0?2:s.left<=P.SOON?1:0;P.note(`PC ${n}번 ${s.name}님 시간 ${m<0?'빼기':'추가'} ${Math.round(Math.abs(m)/60)}분`);ch(s);return m};
P.open=(n,o)=>{const s=P.seat(n);Object.assign(s,{st:'use',name:o.name||'비회원',mem:!!o.name,used:0,left:o.min?o.min*60:null,due:o.min?Math.round(o.min/60*P.RATE/100)*100:0,paid:0,app:'인터넷',chat:[],ord:[],un:0,warn:0,rt:'',back:0});P.note(`PC ${n}번 ${s.name}님 이용 시작`);ch(s)};
const wipe=P.wipe=s=>{const n=s.n;Object.keys(s).forEach(k=>delete s[k]);Object.assign(s,{n,st:'free',chat:[],ord:[],un:0})};
P.settle=n=>{const s=P.seat(n),v=P.owe(s);if(!v)return 0;D.sale+=v;s.paid=(s.paid||0)+v;s.due=0;s.ord.forEach(o=>o.pd=1);if(s.left==null){s.left=0;s.warn=2}P.note(`PC ${n}번 ${s.name}님 ${P.won(v)} 결제`);ch(s);P.emit('order');return v};
P.end=n=>{const s=P.seat(n);P.settle(n);if(s.back)D.sale-=s.back;P.note(`PC ${n}번 ${s.name}님 이용 종료`);P.emit('gone',n);wipe(s);ch(s);P.emit('order')};
P.move=(a,b)=>{const x=P.seat(a),y=P.seat(b);if(x.st!=='use'||y.st!=='free')return 0;const c=Object.assign({},x,{n:b});wipe(x);Object.assign(y,c);P.note(`${y.name}님 PC ${a}번에서 ${b}번으로 이동`);P.emit('moved',a,b);ch(x);ch(y);P.emit('order');return 1};
P.reserve=(n,name,rt)=>{const s=P.seat(n);Object.assign(s,{st:'rsv',name,rt});P.note(`PC ${n}번 ${name}님 ${rt} 예약`);ch(s)};P.unres=n=>{const s=P.seat(n);P.note(`PC ${n}번 예약 취소`);wipe(s);ch(s)};
/* 메시지: w c 카운터 · g 손님 · s 안내 */
P.say=(n,t,w,tag)=>{const s=P.seat(n);if(s.st!=='use')return 0;s.chat.push({w,t,at:P.now(),tag});if(s.chat.length>300)s.chat.shift();if(w==='g')s.un=(s.un||0)+1;P.emit('msg',n,w,t);ch(s);return 1};
P.read=n=>{const s=P.seat(n);if(s.un){s.un=0;ch(s);P.emit('unread')}};
P.order=(n,i,q)=>{const s=P.seat(n);if(s.st!=='use')return;s.ord.push({id:D.oid++,i,q,st:0,at:P.now(),pd:0});s.due=(s.due||0)+P.MENU[i][1]*q;P.note(`PC ${n}번 ${P.MENU[i][0]} ${q}개 주문`);ch(s);P.emit('order',n)};
P.cancel=(n,id)=>{const s=P.seat(n),k=s.ord.findIndex(o=>o.id===id);if(k<0)return;const o=s.ord[k],v=P.MENU[o.i][1]*o.q;if(o.pd)s.back=(s.back||0)+v;else s.due=Math.max(0,s.due-v);s.ord.splice(k,1);P.note(`PC ${n}번 ${P.MENU[o.i][0]} 주문 취소`);ch(s);P.emit('order')};
P.OS=['접수','준비 중','전달 완료'];
/* 시계 */
let last=Date.now();P.tick=()=>{const t=Date.now(),d=Math.min(5,(t-last)/1000)*D.opt.spd;last=t;D.S.forEach(s=>{if(s.st!=='use')return;if(s.left==null){s.used+=d;return}const m=Math.min(d,s.left);s.used+=m;s.left-=m;const w=s.left<=0?2:s.left<=P.SOON?1:0;if(w>(s.warn||0)&&s.warn!=null)P.emit('time',s.n,w);s.warn=w});P.emit('tick')};
return P})();
