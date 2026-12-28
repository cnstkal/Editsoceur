/* 롤리팝폰 모션 도구(LPMO)와 01 폴더·02 바깥 LED. 직접 써보기와 같은 화면(os/)·몸체(dev.js)를 LP.sim=1 로 켜고,
   매 장면마다 누른 단추 차례(ev)를 처음부터 다시 눌러 지금 순간(t)의 모습을 만든다. 그래서 같은 t는 언제나 같은 그림이다 */
(function(){
const ez=(t,a,d)=>{const u=Math.max(0,Math.min(1,(t-a)/d));return u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2};
const {E,Lin,T,slot,quiet,D:Dk}=K,A=LP.A,seg=IG.seg,op=(k,d)=>{const v=(K.O.opt||{})[k];return v==null||v===''?d:v},cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),S2=2;
LP.sim=1;LP.sn&&Object.keys(LP.sn).forEach(k=>{if(typeof LP.sn[k]==='function'&&k!=='ctx')LP.sn[k]=()=>{}});
const MODEL=seg('mdl','모델',[['','아쿠아 블루'],['pink','큐티 핑크'],['titan','보이쉬 티탄']]),VIEW=seg('vw','보이는 범위',[['','휴대폰 전체'],['s','화면만']]);
const BASE=new Date(2009,2,25,15,24,0).getTime();
/* 사진 자리: 넣은 것이 없으면 샘플 장면 */
const pim0=LP.pim;LP.pim=id=>/^sl/.test(id)?(slot(id,'사진')||quiet(()=>LP.smp(2.200))):pim0(id);
/* 노래 제목 칸 */
let song=null;const cur0=LP.mp.cur;LP.mp.cur=function(){return song||cur0.call(this)};
/* ── 속 화면 ── set() 처음 값, ev [[초, 단추 이름 또는 함수]…] */
const old=document.createElement('canvas');old.width=LP.cv.width;old.height=LP.cv.height;const og=old.getContext('2d');
const reset=(t0,set)=>{LP.fix=BASE;LP.t=t0||0;LP.S=null;LP.load();LP.S.color=op('mdl','aqua');LP.S.set.sim=0;LP.pop=null;LP.st=[];LP.ledalarm=0;LP.ledcall=null;LP.ledmsg=0;LP.ledshot=0;LP.vsh=null;LP.tst=null;LP.tss=null;LP.ledon=-99;LP.open=1;LP.mp.on=0;song=null;LP.st=[A.idle()];set&&set()};
const at=(t,q)=>{LP.t=t;LP.fix=BASE+t*1000};
const run=(t,set,ev)=>{reset(0,set);let last=null,n0=LP.st.length;const list=ev.filter(e=>e[0]<=t);for(let i=0;i<list.length;i++){const e=list[i],a=LP.top();n0=LP.st.length;at(e[0]);typeof e[1]==='function'?e[1]():e[1].length>1&&e[1][0]==='='?LP.long(e[1].slice(1)):LP.key(e[1]);if(LP.top()!==a)last={i,t:e[0],d:LP.st.length>=n0?1:-1}}
  const g=LP.g,P=()=>{g.save();LP.render();g.restore()};at(t);
  if(last&&t-last.t<.2){const u=t-last.t;reset(0,set);list.slice(0,last.i).forEach(e=>{at(e[0]);typeof e[1]==='function'?e[1]():e[1][0]==='='&&e[1].length>1?LP.long(e[1].slice(1)):LP.key(e[1])});at(last.t);P();og.drawImage(LP.cv,0,0);
    list.slice(last.i).forEach(e=>{at(e[0]);typeof e[1]==='function'?e[1]():LP.key(e[1])});at(t);P();const k=1-Math.pow(1-u/.2,3),o=k*720*last.d,q=tmp();q.getContext('2d').drawImage(LP.cv,0,0);g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(old,-o,0);g.drawImage(q,last.d*720-o,0);g.restore()}else P()};
let tc;const tmp=()=>{if(!tc){tc=document.createElement('canvas');tc.width=720;tc.height=1200}return tc};
const down=(t,ev)=>{for(const e of ev)if(typeof e[1]==='string'&&t>=e[0]-.03&&t<e[0]+(e[2]||.13))return e[1][0]==='='&&e[1].length>1?e[1].slice(1):e[1];return''};
/* ── 몸체 그림 떠 두기 ── */
const CV={},part=(n,k,s,key,col,o)=>{let c=CV[n];if(!c)c=CV[n]=DV.make(k,s);if(c._k!==key){DV.paint(c,k,col,o);c._k=key}return c};
let tg=null;const ctx=()=>tg||K.c();
/* 나타나는 동안: 폰 전체를 한 장으로 그린 뒤 투명도를 주어 겹친 부품이 비치지 않게 함 */
const fl=document.createElement('canvas');
const soft=(w,h,u,a,f)=>{const G=K.c();if(a<=0)return;if(a>=1){G.save();G.translate(0,u);f();G.restore();return}fl.width=w*1.5;fl.height=h*1.5;tg=fl.getContext('2d');tg.scale(1.5,1.5);try{f()}finally{tg=null}quiet(()=>{G.save();G.globalAlpha*=a;G.drawImage(fl,0,u,w,h);G.restore()})};
const base=(col,dn,lit,shut)=>quiet(()=>ctx().drawImage(part('b'+(shut?1:0),'base',S2,[col,dn,lit].join(),col,{dn,lit,shut}),-10,-50,429,880));
const inn=(col,dark)=>{const c=CV.i||(CV.i=DV.make('lidIn',S2)),k=LP.sec(LP.t);DV.paint(c,'lidIn',col,{sec:k,t:LP.t});const g=c.getContext('2d'),r=DV.SC;g.setTransform(S2,0,0,S2,10*S2,815*S2);g.drawImage(LP.cv,...r);if(dark){g.fillStyle='rgba(4,6,8,'+dark+')';g.fillRect(...r)}return c};
const out=(col,led)=>{const c=CV.o||(CV.o=DV.make('lidOut',S2));DV.paint(c,'lidOut',col,{led:led===0?null:LP.led(LP.t),sec:led===0?null:LP.sec(LP.t),t:LP.t});return c};
/* 폰 한 대. (cx, 축 y) 자리, k 0 펼침 ~ 1 닫힘 */
const phone=(cx,y,k,o)=>quiet(()=>{o=o||{};const g=ctx(),c=o.col||op('mdl','aqua');g.save();g.translate(cx,y);if(o.s)g.scale(o.s,o.s);g.translate(-204.5,0);base(c,o.dn||'',k>.5?0:1,k>.5);DV.fold(g,k,Math.cos(k*Math.PI)>=0?inn(c,cl(k*3)):null,Math.cos(k*Math.PI)<0?out(c,o.led):null);g.restore()});
/* ── 등록 ── */
K.FOLD=['','01_Fold','02_LED','03_Screen'];
const V=(f,id,n,box,d,sp,fn,o)=>{o=o||{};const s=sp.split('|');Dk(f,K.clips.length+1,'lp-'+id,n,box,d,[s[0],s[1],s[2],'',s[3]].join('|'),fn,{});const c=K.clips[K.clips.length-1];c.rl=o.rl||2;c.src='';c.parts=o.parts||null;c.ond=0;c.opts=o.opts||[];if(o.hold!=null)c.hold=o.hold;if(o.loop)c.loop=1;if(o.form)c.form={n:o.fn||'바꿀 내용',l:o.form}};
const FB=[660,1660],CB=[470,900],OB=[()=>op('vw')==='s'?996:470,1660];
const OX=330,OY=845,CX=235,CY=66;
/* 화면이 나오는 모션: 펼친 폰 또는 화면만 */
const scene=(id,n,d,sp,set,ev,o)=>{o=o||{};V(3,id,n,OB,d,sp,(t,w,h)=>{const e=typeof ev==='function'?ev():ev;run(t,set,e);const u=E(t,0,.45);soft(w,h,(1-u)*90,cl(t/.25),()=>{if(op('vw')==='s')quiet(()=>{const g=ctx();g.save();g.beginPath();g.roundRect(0,0,996,1660,26);g.clip();g.imageSmoothingQuality='high';g.drawImage(LP.cv,0,0,996,1660);g.restore()});else phone(235,OY,0,{dn:down(t,e)})})},Object.assign({opts:[MODEL,VIEW].concat(o.op||[])},o))};
window.LPMO={V,T,op,seg,MODEL,VIEW,run,reset,at,phone,scene,down,FB,CB,OX,OY,CX,CY,cl,BASE,setSong:s=>{song=s},A};
/* ══ 01 폴더 ══ */
const idle=()=>{LP.S.msg.forEach(m=>m.rd=1);LP.S.log.forEach(l=>l.sn=1);LP.S.set.ledt=T('LOLLIPOP')};
/* k 에 따라 폰이 화면 가운데에 오게: 펼침 축 845, 닫힘은 몸체 가운데 */
const fy=k=>OY-(1-Math.cos(k*Math.PI))/2*390;
V(1,'open','폴더 열기',FB,3.2,'닫힌 롤리팝폰|LED 끔 → 폴더 펼침 → 화면 켜짐|아래에서 올라옴|함께 사라짐',t=>{const k=1-ez(t,.75,.85);reset(0,idle);LP.ledon=0;LP.S.set.led=4;at(t);LP.g.save();LP.render();LP.g.restore();const u=E(t,0,.45),wk=cl((t-1.45)/.25);soft(660,1660,(1-u)*90,cl(t/.25),()=>phoneW(OX,fy(k),k,wk))},{opts:[MODEL],parts:[.7,1.8]});
/* 화면이 늦게 켜지는 판 */
function phoneW(x,y,k,wk,o){quiet(()=>{const g=ctx(),c=(o&&o.col)||op('mdl','aqua');g.save();g.translate(x-204.5,y);base(c,'',wk>.2?1:0,k>.5);DV.fold(g,k,Math.cos(k*Math.PI)>=0?inn(c,(1-wk)*.94):null,Math.cos(k*Math.PI)<0?out(c):null);g.restore()})}
V(1,'close','폴더 닫기',FB,4,'펼친 롤리팝폰|화면 꺼짐 → 폴더 접힘 → LED 시계|아래에서 올라옴|함께 사라짐',t=>{const k=ez(t,.8,.8);reset(0,idle);LP.S.set.led=op('af')==='t'?2:op('af')==='h'?4:1;LP.ledon=1.65;at(t);if(t<1.6)LP.ledon=99;LP.g.save();LP.render();LP.g.restore();const u=E(t,0,.45);soft(660,1660,(1-u)*90,cl(t/.25),()=>phoneW(OX,fy(k),k,1-cl((t-.95)/.2)))},{opts:[MODEL,seg('af','닫은 뒤 LED',[['','시계'],['h','하트'],['t','흐르는 글자']])],parts:[.8,3.6],form:[['text','LOLLIPOP','흐르는 글자','LOLLIPOP']],fn:'LED 글자'});
V(1,'three','세 가지 모델',[1500,900],4.2,'롤리팝폰 세 대|하나씩 올라옴 → LED 그림 차례로 켜짐|한 대씩 올라옴|함께 사라짐',t=>{reset(0,idle);['pink','aqua','titan'].forEach((c,i)=>{const u=E(t,.12+[0,.12,.24][i],.55),g=K.c();if(u<=0)return;LP.S.color=c;at(t);LP.tst=(o,q,m)=>{const e=t-.9-i*.25;if(e>0)m.pat(o,[21,0,6][i],e)};LP.tss=t>.9+i*.25?{c:[6,4,2][i],p:0}:null;if(!LP.tss)LP.tss=undefined;g.save();g.translate(15+i*500,0);soft(470,900,(1-u)*130,cl(u*1.6),()=>phone(CX,CY,1,{col:c}));g.restore()})},{parts:[.1,2.5]});
/* ══ 02 바깥 LED ══ */
const closed=(id,n,d,sp,pre,o)=>V(2,id,n,CB,d,sp,(t,w,h)=>{reset(0,()=>{idle();pre&&pre(t,0)});at(t);pre&&pre(t,1);const u=E(t,0,.45),sh=o.sh&&o.sh(t)||0;soft(w,h,(1-u)*90,cl(t/.25),()=>phone(CX+sh,CY,1,{}))},Object.assign({},o,{opts:[MODEL].concat(o.opts||[])}));
const SC=seg('lt','시크릿 라이팅',LP.SECN.map((n,i)=>[i?String(i):'',n])),SP=seg('lp','켜지는 모양',LP.SECP.map((n,i)=>[i?String(i):'',n]));
closed('led','LED 그림',5,'닫힌 롤리팝폰|LED 그림 움직임|아래에서 올라옴|함께 사라짐',(t,k)=>{if(k)return;LP.tst=(o,q,m)=>{if(t>.45)m.pat(o,+op('pt',0),t-.45)};LP.tss=t>.45?{c:4,p:0}:undefined},{opts:[seg('pt','그림',LP.LEDN.map((n,i)=>[i?String(i):'',n]))],parts:[.4,4.5]});
closed('text','LED에 흐르는 글자',6,'닫힌 롤리팝폰|글자가 옆으로 흐름|아래에서 올라옴|함께 사라짐',(t,k)=>{if(k)return;const s=T('사랑해 ♥');LP.tst=(o,q,m)=>{if(t>.4)m.scr(o,s,t-.4)};LP.tss=t>.4?{c:0,p:2}:undefined},{form:[['text','사랑해 ♥','흐르는 글자','I LOVE U']],fn:'LED 글자',parts:[.4,5.5]});
closed('clock','LED 시계',4,'닫힌 롤리팝폰|LED 시계 켜짐|아래에서 올라옴|함께 사라짐',(t,k)=>{if(k){const v=String(op('tm','15:24')).split(':');LP.fix=new Date(2009,2,25,+v[0],+v[1],Math.floor(t)).getTime();return}LP.tst=(o,q,m)=>{if(t>.4)m.clk(o,t)};LP.tss=t>.4?{c:4,p:0}:undefined},{opts:[{k:'tm',n:'시각',type:'time',v:'15:24'}],parts:[.4,3.6]});
closed('secret','시크릿 라이팅',4.5,'닫힌 롤리팝폰|투명창 불빛|아래에서 올라옴|함께 사라짐',(t,k)=>{if(k)return;LP.tst=()=>{};LP.tss=t>.4?{c:+op('lt',0),p:+op('lp',0)}:undefined},{opts:[SC,SP],parts:[.4,4.2]});
closed('call','전화 올 때 LED',6,'닫힌 롤리팝폰|LED 그림 → 이름 흐름, 떨림|아래에서 올라옴|함께 사라짐',(t,k)=>{if(k)return;const s=T('지은이');LP.tst=(o,q,m)=>{const e=t-.6;if(e<0)return;e<2.3?m.pat(o,+op('pt',0),e):m.scr(o,s,e-2.3)};LP.tss=t>.6?{c:+op('lt',0),p:1}:undefined},{opts:[seg('pt','그림',LP.LEDN.map((n,i)=>[i?String(i):'',n])),SC],form:[['text','지은이','전화 건 사람','Jieun']],fn:'전화',sh:t=>t>.6&&(t-.6)%1.5<.9?Math.sin(t*95)*3:0,parts:[.6,5.6]});
closed('sms','문자 왔을 때 LED',4.5,'닫힌 롤리팝폰|편지 봉투 → 새 문자 수|아래에서 올라옴|함께 사라짐',(t,k)=>{if(k)return;const n=+op('ct',1);LP.S.msg=[...Array(n)].map((_,i)=>({id:'q'+i,c:'c2',b:'in',x:'',t:0,rd:0}));if(t>.6){LP.ledmsg=.6;LP.S.set.sec=4}},{opts:[{k:'ct',n:'새 문자 수',type:'range',v:1,min:1,max:9,int:1,unit:'건'}],sh:t=>t>.6&&t<1.1?Math.sin(t*95)*3:0,parts:[.6,4]});
closed('eq','음악에 맞춘 LED',5,'닫힌 롤리팝폰|막대가 음악처럼 오르내림|아래에서 올라옴|함께 사라짐',(t,k)=>{if(k)return;if(t>.4)LP.mp.on=1;LP.S.set.secp=3;LP.S.set.sec=+op('lt',4)},{opts:[SC],parts:[.4,4.6]});
})();
