/* 바깥 LED: 11칸 × 20줄 = 220개(실물 사진에서 셈). 기본 그림 22개, 시계, 흐르는 글자, 내 그림. 흰 불빛 한 가지 */
(function(){
const {g,D,A}=LP,C=11,R=20,N=220;LP.LC=C;LP.LR=R;
/* 그림: 줄은 /로, 켜진 점은 #. 둘째 장이 있으면 번갈아 */
const P=[
['하트','.##...##./####.####/#########/#########/#########/.#######./..#####../...###.../....#....',0,'burst'],
['기린','...#.#...../...######../...#######./.....#...../.....#...../.....#...../.....#...../.....#...../.....#...../....##...../....##..#../....##.##../....#####../...##.##.#./..######.#./###########/##########.',0,'cloud'],
['비행기','...#####.../.....#...../....###..../....###..../.#########./###########/###########/.#########./....###..../....###..../....###..../.....#...../...#####...',0,'cloud'],
['자동차','...#####.../..#.#.#.#../.##.#.#.##./###########/##.#####.##/###########/.###...###./.#.#...#.#./.###...###.',0,'road'],
['강아지','.##.....##./####...####/###########/#.##.#.##.#/#.#######.#/#.###.###.#/..###.###../..##.#.##../...#####.../....###....','.##.....##./.###...###./###########/#.##.#.##.#/#.#######.#/#.###.###.#/..###.###../..##.#.##../...#####.../....##.....'],
['고양이','#.........#/##.......##/###.....###/###########/##.##.##.##/##.##.##.##/#####.#####/#.###.###.#/.####.####./..#######..','#.........#/##.......##/###.....###/###########/###########/##..#.#..##/#####.#####/#.###.###.#/.####.####./..#######..'],
['토끼','..##...##../..##...##../..##...##../..##...##../..##...##../.#########./###########/##.#####.##/#####.#####/####.#.####/.#########./..#######..','...........//..##...##../.###...###./.##.....##./.#########./###########/##.#####.##/#####.#####/####.#.####/.#########./..#######..'],
['물고기','...........//..####....#/.######..##/##.#######./#########../##########./.######..##/..####....#','...........//..####...../.######..##/##.########/#########../########.##/.######...#/..####.....',0,'bub'],
['병아리','....####.../...######../...##.###../.#######.../..######.../...######.#/..#########/.#########./.#########./..#######../....#.#..../...##.##...','....####.../...######../...##.###../.#######.../..######.../#..######../#########../.#########./.#########./..#######../....#.#..../...##.##...'],
['나비','##.......##/###.#.#.###/####.#.####/.####.####./..#######../...#####.../..###.###../.###...###./.##.....##.','...........//.##.#.#.##./.###.#.###./.####.####./..#######../...#####.../...##.##.../..##...##../...........'],
['꽃','....###..../..#.###.#../.####.####./.###...###./..#.....#../.###...###./.####.####./..#.###.#../....###..../.....#...../.##..#..##./..##.#.##../...#####.../.....#...../.....#.....',0,'sway'],
['나무','.....#...../....###..../...#####.../....###..../...#####.../..#######../.#########./...#####.../..#######../.#########./###########/.....#...../....###..../....###....',0,'snow'],
['별','.....#...../....###..../....###..../###########/.#########./..#######../..#######../.####.####./.##.....##./.#.......#.',0,'twk'],
['해','.....#...../.#...#...#./..#.....#../....###..../...#####.../##.#####.##/...#####.../....###..../..#.....#../.#...#...#./.....#.....','...........//..#..#..#../....###..../...#####.../.#.#####.#./...#####.../....###..../..#..#..#../...........'],
['우산','.....#...../...#####.../.#########./###########/#.###.###.#/.....#...../.....#...../.....#...../.....#...../...#.#...../...###.....',0,'rain'],
['집','.....#...../....###.##./...#######./..#######../.#########./###########/.#########./.##..#####./.##..##..#./.#####..##./.#####..##.',0,'smoke'],
['케이크','.....#...../.....#...../....###..../....###..../.#########./#.##.#.##.#/###########/.#########./.##.###.##./.#########./###########','....#....../.....#...../....###..../....###..../.#########./#.##.#.##.#/###########/.#########./.##.###.##./.#########./###########'],
['선물','..##...##../.#..#.#..#./..##.#.##../###########/###########/.....#...../.####.####./.####.####./.####.####./.####.####./.####.####.',0,'hop'],
['음표','...########/...########/...#......#/...#......#/...#......#/...#......#/.###....###/####...####/####...####/.##.....##.',0,'hop'],
['막대사탕','...#####.../..#.....#../.#..###..#./#..#...#..#/#..#.#.#..#/#..#..##..#/#...#....#./.#...####../..#......../...#####.../.....#...../.....#...../.....#...../.....#...../.....#...../.....#.....',0,'twk'],
['웃는 얼굴','...#####.../..#.....#../.#.......#./#..#...#..#/#..#...#..#/#.........#/#.#.....#.#/#..#...#..#/.#..###..#./..#.....#../...#####...','...#####.../..#.....#../.#.......#./#.........#/#.##...##.#/#.........#/#.#######.#/#..#####..#/.#..###..#./..#.....#../...#####...'],
['우는 얼굴','...#####.../..#.....#../.#.......#./#.##...##.#/#..#...#..#/#.........#/#...###...#/#..#...#..#/.#.......#./..#.....#../...#####...',0,'tear']];
LP.LEDP=P;LP.LEDN=P.map(p=>p[0]);LP.LEDI=['시계와 그림','시계','흐르는 글자','내가 그린 그림'].concat(LP.LEDN);
LP.SECN=['빨강','주황','노랑','초록','하늘','파랑','보라'];LP.SECC=['#ff3040','#ff8a1e','#ffd61e','#35d65a','#25d3ff','#2f62ff','#b04cff'];LP.SECP=['은은하게','깜빡깜빡','좌우로 흐르기','가운데서 퍼지기','반짝반짝'];
const rn=(a,b)=>{const x=Math.sin(a*127.100+b*311.700)*43758.545;return x-Math.floor(x)};
const put=(o,m,x,y,v)=>{for(let j=0;j<m.length;j++)for(let i=0;i<m[j].length;i++)if(m[j][i]==='#')dot(o,x+i,y+j,v)},dot=(o,x,y,v)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<C&&y>=0&&y<R)o[y*C+x]=Math.max(o[y*C+x],v==null?1:v)};
const pat=(o,i,t)=>{const p=P[i]||P[0],k=p.length>3&&typeof p[3]==='string'?p[3]:p[4]||'',b=typeof p[2]==='string'&&p[2]&&Math.floor(t*2.200)%2,m=(b?p[2]:p[1]).split('/'),w=m[0].length,y0=k==='cloud'?Math.min(R-m.length,7):Math.floor((R-m.length)/2);let dx=0,dy=0;
  if(k==='hop')dy=-Math.round(Math.abs(Math.sin(t*4))*3);if(k==='sway')dx=Math.round(Math.sin(t*2)*.9);if(k==='road')dy=Math.floor(t*6)%2;
  if(k==='burst'){const e=t%2.400,s=Math.min(1,e*3);if(e<.25)put(o,['.#.#.','#####','.###.','..#..'],3,8);else put(o,m,1,y0);if(e>.5)for(let q=0;q<26;q++){const a=rn(q,1)*6.280,d=(e-.5)*(5+rn(q,2)*7);const x=5+Math.cos(a)*(3+d),y=9+Math.sin(a)*(4+d*1.200);if(d<11)dot(o,x,y,.9)}return}
  put(o,m,Math.floor((C-w)/2)+dx,y0+dy);
  if(k==='cloud'){const x=((t*3)%22)-7;put(o,['.####.','######'],x,1);if(i===1)put(o,['..#','##.'],8,1,t%1>.5?1:0)}
  else if(k==='road'){for(let x=0;x<C;x++)if((x+Math.floor(t*8))%4<2)dot(o,x,y0+11)}
  else if(k==='bub'){for(let q=0;q<3;q++){const e=(t*.7+q/3)%1;dot(o,1+Math.sin(e*8+q)*1,7-e*8)}}
  else if(k==='twk'){for(let q=0;q<9;q++){const s=Math.floor(t*2.500+q*.37),x=Math.floor(rn(q,s)*C),y=Math.floor(rn(s,q)*R);if(y<y0-1||y>y0+m.length)dot(o,x,y,.9)}}
  else if(k==='snow'){for(let q=0;q<8;q++)dot(o,rn(q,3)*C,(t*3+rn(q,5)*R)%R,.7)}
  else if(k==='rain'){for(let q=0;q<9;q++){const y=(t*12+rn(q,7)*8)%5,x=q*1.300;dot(o,x,y-1);}}
  else if(k==='smoke'){for(let q=0;q<4;q++){const e=(t*.6+q/4)%1;dot(o,8+Math.sin(e*6+q)*1.200,4-e*5)}}
  else if(k==='tear'){const e=(t*1.200)%1;dot(o,3,10+e*7);dot(o,7,10+((e+.5)%1)*7)}};
/* 5×7 숫자, 3×7 숫자(눕혔을 때) */
const F5=['.###.#...##...##...##...##...#.###.','..#...##....#....#....#....#...###.','.###.#...#....#...#...#...#...#####','.###.#...#....#..##.....##...#.###.','...#...##..#.#.#..#.#####...#....#.','######....####.....#....##...#.###.','.###.#....#....####.#...##...#.###.','#####....#...#...#...#...#....#....','.###.#...##...#.###.#...##...#.###.','.###.#...##...#.####....#....#.###.'].map(s=>s.match(/.{5}/g)),F3=['####.##.##.##.##.####','.#.##..#..#..#..#.###','###..#..#####..#..###','###..#..####..#..####','#.##.##.####..#..#..#','####..#..###..#..####','####..#..####.##.####','###..#..#..#..#..#..#','####.##.#####.##.####','####.##.####..#..####'].map(s=>s.match(/.{3}/g));
const clk=(o,t)=>{const n=LP.now(),h=n.getHours()%12||12,m=n.getMinutes(),H=LP.p2(h),M=LP.p2(m),bl=Math.floor(t*2)%2;if(LP.lay){/* 눕힘: 20×11에 그려 돌린다 */const q=[];const p=(x,y)=>q.push([x,y]);const X=[1,5,11,15];[...H+M].forEach((d,i)=>F3[d].forEach((r,j)=>[...r].forEach((c,k)=>{if(c==='#')p(X[i]+k+(i>1?1:0),2+j)})));if(bl){p(10,4);p(10,6)}q.forEach(a=>dot(o,LP.lay>0?C-1-a[1]:a[1],LP.lay>0?a[0]:R-1-a[0]));return}
  put(o,F5[H[0]],0,2);put(o,F5[H[1]],6,2);put(o,F5[M[0]],0,11);put(o,F5[M[1]],6,11);if(bl){}for(let i=0;i<C;i++)if(i<=n.getSeconds()/60*C)dot(o,i,19,.55)};
/* 흐르는 글자: 점 글꼴을 작은 캔버스에 찍어 읽는다 */
const tc={};const bits=s=>{if(tc[s])return tc[s];const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});x.font='12px LPD';const w=Math.ceil(x.measureText(s).width)+2;c.width=w;c.height=14;x.font='12px LPD';x.fillStyle='#fff';x.textBaseline='alphabetic';x.fillText(s,0,11);const d=x.getImageData(0,0,w,14).data,b=[];for(let i=0;i<w;i++){b[i]=[];for(let j=0;j<14;j++)b[i][j]=d[(j*w+i)*4+3]>110}if(document.fonts&&document.fonts.check('12px LPD'))tc[s]=b;return b};
const scr=(o,s,t,y)=>{const b=bits(s),lay=LP.lay,W=lay?R:C,L=b.length+W,q=Math.floor(t*11)%L;for(let i=0;i<W;i++){const c=b[i+q-W];if(c)for(let j=0;j<14;j++)if(c[j]){if(lay){const v=j-1;lay>0?dot(o,C-1-v,i):dot(o,v,R-1-i)}else dot(o,i,(y==null?3:y)+j)}}};
const mine=(o,t)=>{const S=LP.S.led,f=S.filter(Boolean);if(!f.length)return pat(o,19,t);const m=f[Math.floor(t*2)%f.length];for(let i=0;i<N;i++)if(m[i]==='1')o[i]=1};
const show=(o,i,t)=>{if(i===0){Math.floor(t/5)%2?pat(o,Math.floor(t/10)%22,t%5):clk(o,t)}else if(i===1)clk(o,t);else if(i===2)scr(o,LP.S.set.ledt,t);else if(i===3)mine(o,t);else pat(o,i-4,t)};
/* 지금 켜질 점 밝기 220개 */
LP.ledon=0;/* 마지막으로 켜진 때 */
LP.led=t=>{const o=new Float32Array(N),S=LP.S,c=LP.incall&&LP.incall();if(LP.tst){LP.tst(o,t,{pat,clk,scr,show});return o}
  if(LP.ledalarm){pat(o,13,t);for(let i=0;i<N;i++)if(Math.floor(t*6)%2)o[i]*=.35}
  else if(c&&c.s==='ring'){const e=t-c.t0;e%7<4.200?pat(o,LP.ledcall||0,e):scr(o,LP.nm(c.who),e%7-4.200)}
  else if(LP.vsh&&t-LP.vsh.t<1.500){const v=S.set[LP.vsh.k];for(let i=0;i<v;i++)for(let x=0;x<2+i*1.300;x++)dot(o,x,18-i*2.500)}
  else if(LP.ledshot&&t-LP.ledshot<1.200)put(o,F5[0],3,6);
  else if(LP.ledmsg&&t-LP.ledmsg<9){const e=t-LP.ledmsg,n=S.msg.filter(m=>m.b==='in'&&!m.rd).length;if(e%3<1.700)put(o,['###########','##.......##','#.##...##.#','#...###...#','#....#....#','#.........#','###########'],0,6-Math.round(Math.abs(Math.sin(e*5))*2));else put(o,F5[Math.min(9,n)],3,6)}
  else if(LP.mp&&LP.mp.on)LP.mp.bars(C).forEach((v,i)=>{for(let j=0;j<Math.round(v*R);j++)dot(o,i,R-1-j)});
  else if(t-LP.ledon<LP.ledfor)show(o,S.set.led,t-LP.ledon);
  return o};LP.ledfor=20;
/* 시크릿 라이팅: 투명창 0~1 자리마다 세기. null이면 꺼짐 */
LP.sec=t=>{const s=LP.S.set,c=LP.incall&&LP.incall(),q=c&&c.s==='ring'?LP.pc(c.who):null;if(LP.tss)return LP.tss;const on=(c&&c.s==='ring')||LP.ledalarm||(LP.ledmsg&&t-LP.ledmsg<9)||s.secon||t-LP.ledon<6||(LP.mp&&LP.mp.on);return on?{c:q&&q.lc?q.lc-1:s.sec,p:s.secp}:null};
LP.secv=(p,x,t)=>p===0?.75+.25*Math.sin(t*2):p===1?(Math.floor(t*3)%2?1:.08):p===2?Math.max(.08,1-Math.abs(((t*.7)%1.600)-.3-x)*2.600):p===3?Math.max(.08,1-Math.abs(Math.abs(x-.5)*2-(t%1.200))*2):.15+.85*Math.pow(Math.abs(Math.sin(t*4+Math.floor(x*9)*2.300)),4);
/* 켜진 점 찍기(몸체·미리 보기 공용) */
LP.dots=(G,o,x,y,p,r,glow)=>{for(let i=0;i<N;i++){if(!o[i])continue;const X=x+(i%C)*p,Y=y+Math.floor(i/C)*p;if(glow){const q=G.createRadialGradient(X,Y,0,X,Y,p*.95);q.addColorStop(0,'rgba(255,255,255,'+.6*o[i]+')');q.addColorStop(1,'rgba(255,255,255,0)');G.fillStyle=q;G.fillRect(X-p,Y-p,p*2,p*2)}G.beginPath();G.arc(X,Y,r,0,7);G.fillStyle='rgba(255,255,255,'+(.25+.75*o[i])+')';G.fill()}};
const BC=()=>({aqua:'#0c9ccb',pink:'#ee7096',titan:'#5f6064'})[LP.S.color];
LP.ledmini=(x,y,i,h)=>{const o=new Float32Array(N);pat(o,i,LP.t);const w=h*.62;D.rr(x,y,w,h,3,BC());LP.dots(g,o,x+w*.14,y+h*.08,h*.044,h*.017)};
/* 고르는 동안 화면 구석에 작은 롤리팝폰으로 미리 보여 줌 */
let tr=null;LP.ledtry=(i,idle)=>{tr={i,idle,t:LP.t,k:'l',s:LP.top()};LP.dirty=1};LP.sectry=(c,p)=>{tr=c==null?null:{c,p:p||0,t:LP.t,k:'s',s:LP.top()};LP.dirty=1};
const rd=LP.render;LP.render=()=>{rd();if(!tr)return;if(LP.t-tr.t>6||LP.pop||tr.s!==LP.top()){tr=null;return}LP.dirty=1;const x=164,y=236,w=66,h=132,o=new Float32Array(N),t=LP.t-tr.t;if(tr.k==='l')tr.idle?show(o,tr.i,t):pat(o,tr.i,t);D.rr(x-3,y-3,w+6,h+6,9,'#fff');D.rr(x,y,w,h,7,BC());LP.dots(g,o,x+11,y+18,4.400,1.700);D.r(x,y+h-15,w,15,'#e8ebec');if(tr.k==='s')for(let i=0;i<22;i++){g.globalAlpha=LP.secv(tr.p,i/21,t);D.r(x+i*3,y+h-15,3.200,15,LP.SECC[tr.c])}g.globalAlpha=1;D.rr(x,y,w,h,7);g.strokeStyle='#333';g.lineWidth=1;g.stroke()};
/* LED 그림 그리기: 두 장을 번갈아 보여 줌 */
A.ledpaint=()=>{const fr=[0,1].map(i=>(LP.S.led[i]||'0'.repeat(N)).split(''));return{t:'LED 그림',x:5,y:9,f:0,sk(){return['메뉴',fr[this.f][this.y*C+this.x]==='1'?'끄기':'켜기','이전']},draw(){LP.bg();LP.title(this.t,(this.f+1)+'/2 장');const p=15.500,X=12,Y=54;D.rr(X-5,Y-4,C*p+10,R*p+8,8,BC());for(let i=0;i<N;i++){const x=X+(i%C)*p+p/2,y=Y+Math.floor(i/C)*p+p/2;D.c(x,y,fr[this.f][i]==='1'?5:1.500,fr[this.f][i]==='1'?'#fff':'rgba(255,255,255,.35)')}g.strokeStyle='#ffe066';g.lineWidth=2;D.rr(X+this.x*p,Y+this.y*p,p,p,4);g.stroke();const o=new Float32Array(N),m=fr.map(f=>f.join('')).filter(f=>f.includes('1'));if(m.length){const q=m[Math.floor(LP.t*2)%m.length];for(let i=0;i<N;i++)if(q[i]==='1')o[i]=1}D.rr(193,60,40,72,4,BC());LP.dots(g,o,198,66,3,1.200);['미리','보기'].forEach((s,i)=>D.tx(s,213,148+i*14,12,LP.th().d,'center'));['5 찍기','* 장','# 저장'].forEach((s,i)=>D.tx(s,213,210+i*18,12,LP.th().d,'center'))},tick(){LP.dirty=1},
 save(){const v=fr.map(f=>f.join('')).filter(f=>f.includes('1'));LP.S.led=v;if(v.length)LP.S.set.led=3;LP.save();LP.back();LP.alert(v.length?'저장하고 닫았을 때\n그림으로 지정했습니다':'그림을 비웠습니다')},
 key(k){if(k==='left'||k==='4')this.x=(this.x+C-1)%C;else if(k==='right'||k==='6')this.x=(this.x+1)%C;else if(k==='up'||k==='2')this.y=(this.y+R-1)%R;else if(k==='down'||k==='8')this.y=(this.y+1)%R;else if(k==='ok'||k==='5'){const i=this.y*C+this.x;fr[this.f][i]=fr[this.f][i]==='1'?'0':'1'}else if(k==='*')this.f=1-this.f;else if(k==='#')this.save();else if(k==='ml')LP.menu([['저장',()=>this.save()],['다른 장  (*)',()=>{this.f=1-this.f}],['기본 그림 불러오기',()=>LP.pick('기본 그림',LP.LEDN,0,i=>{const o=new Float32Array(N);pat(o,i,.9);fr[this.f]=[...o].map(v=>v?'1':'0')},i=>LP.ledtry(i))],['이 장 지우기',()=>{fr[this.f]=Array(N).fill('0')}]]);else return false}}};
LP.pat=pat;
})();
