/* 소리: 파일 없이 그때그때 만든다. 벨소리 가락은 저작권이 끝난 곡과 새로 지은 것뿐 */
(function(){
let ac,out,loop=0,nodes=[];const N={c:0,d:2,e:4,f:5,g:7,a:9,b:11},hz=s=>{const m=/^([a-g])(#|b)?(\d)$/.exec(s);return 440*Math.pow(2,(N[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(m[3]-4)*12-9)/12)};
const ctx=()=>{if(!ac){ac=new(window.AudioContext||webkitAudioContext)();out=ac.createGain();out.connect(ac.destination)}if(ac.state==='suspended')ac.resume();return ac};
/* 한 음. ty: 소리결 */
const note=(f,t,d,v,ty,keep)=>{const o=ac.createOscillator(),q=ac.createGain();o.type=ty==='box'||ty==='bell'?'sine':ty||'triangle';o.frequency.value=f;q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(v,t+.006);q.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(q);q.connect(out);o.start(t);o.stop(t+d+.02);if(keep)nodes.push([o,q]);if(ty==='bell'||ty==='box'){const o2=ac.createOscillator(),q2=ac.createGain();o2.frequency.value=f*(ty==='bell'?2.76:4);q2.gain.setValueAtTime(v*.35,t);q2.gain.exponentialRampToValueAtTime(.0008,t+d*.5);o2.connect(q2);q2.connect(out);o2.start(t);o2.stop(t+d);if(keep)nodes.push([o2,q2])}};
const noise=(t,d,v,f,q0)=>{const n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);const s=ac.createBufferSource(),l=ac.createBiquadFilter(),q=ac.createGain();s.buffer=b;l.type='bandpass';l.frequency.value=f;l.Q.value=q0||1;q.gain.value=v;s.connect(l);l.connect(q);q.connect(out);s.start(t)};
/* 벨소리: [이름, 한 박 초, 소리결, 가락, 받침] 글자 뒤 숫자는 박자(없으면 1), -는 쉼 */
const R=[
['롤리팝 팡팡',.13,'square','g5 e5 g5 c6 - g5 e5 - a5 f5 a5 d6 - a5 f5 - b5 g5 b5 e6 d6 b5 g5 b5 c6:2 g5 e5 c5:2 -:2','c3:4 e3:4 f3:4 a3:4 g3:4 b3:4 c4:4 c3:4'],
['사탕 요정의 춤',.17,'box','g5 e5 g5 f#5 d#5 e5 d5 d5 d5 c#5 c#5 c#5 c5 c5 c5 b4 e5 c5 e5 b4:3 -','e3:2 b3:2 e3:2 b3:2 e3:2 a#3:2 e3:2 a3:2 e3:2 g3:2 e3:2'],
['캐논',.2,'triangle','f#5:2 e5:2 d5:2 c#5:2 b4:2 a4:2 b4:2 c#5:2 d5 f#5 a5 g5 f#5 d5 f#5 e5 d5 b4 d5 a5 g5 b5 a5 g5','d3:2 a3:2 b3:2 f#3:2 g3:2 d3:2 g3:2 a3:2 d3:2 a3:2 b3:2 f#3:2 g3:2 d3:2 g3:2 a3:2'],
['엘리제를 위하여',.16,'triangle','e5 d#5 e5 d#5 e5 b4 d5 c5 a4:3 c4 e4 a4 b4:3 e4 g#4 b4 c5:3 e4 e5 d#5 e5 d#5 e5 b4 d5 c5 a4:3 c4 e4 a4 b4:3 e4 c5 b4 a4:4','-:8 a2 e3 a3 -:3 e2 e3 g#3 -:3 a2 e3 a3 -:11 a2 e3 a3 -:3 e2 e3 g#3 -:3 a2 e3 a3'],
['터키 행진곡',.105,'square','b4 a4 g#4 a4 c5:4 d5 c5 b4 c5 e5:4 f5 e5 d#5 e5 b5 a5 g#5 a5 b5 a5 g#5 a5 c6:4','-:4 a3:2 c4:2 e4:2 c4:2 a3:2 c4:2 e4:2 c4:2 a3:2 c4:2 e4:2'],
['작은 별 오르골',.24,'box','c5 c5 g5 g5 a5 a5 g5:2 f5 f5 e5 e5 d5 d5 c5:2 g5 g5 f5 f5 e5 e5 d5:2','c4 e4 g4 e4 f4 a4 e4 g4 d4 f4 c4 e4 g3 b3 c4 e4 c4 e4 d4 f4 c4 e4 g3 b3'],
['통통 물방울',.12,'sine','c6 - e6 g6 - e6 - c6 - a5 - c6 e6 - - - d6 - f6 a6 - f6 - d6 - b5 - d6 g6 - - -','c4:8 a3:8 d4:8 g3:8'],
['따르릉',.045,'bell','a5 c#6 a5 c#6 a5 c#6 a5 c#6 a5 c#6 a5 c#6 a5 c#6 a5 c#6 a5 c#6 a5 c#6 a5 c#6 a5 c#6 -:20','']];
const M=[['띵동',[['e6',0,.5],['c6',.18,.8]],'bell'],['뾰로롱',[['c6',0,.2],['e6',.07,.2],['g6',.14,.2],['c7',.21,.5]],'sine'],['문자 왔숑',[['g5',0,.12],['g5',.12,.12],['c6',.24,.16],['e6',.4,.4]],'square'],['톡톡',[['a5',0,.09],['a5',.13,.09]],'triangle'],['오르골',[['e6',0,.6],['g6',.15,.6],['b6',.3,.6],['e7',.45,.9]],'box'],['까꿍',[['c6',0,.16],['f6',.16,.35]],'sine']];
const KT=['물방울','피아노','실로폰','딸깍','누름음(DTMF)','없음'],DT={1:[697,1209],2:[697,1336],3:[697,1477],4:[770,1209],5:[770,1336],6:[770,1477],7:[852,1209],8:[852,1336],9:[852,1477],'*':[941,1209],0:[941,1336],'#':[941,1477]},SC=['c5','d5','e5','f5','g5','a5','b5','c6','d6','e6'];
const vol=n=>{const s=LP.S.set;return s.man?0:n/7};
const seq=(s,t,b,f)=>{let x=t;s.split(' ').forEach(q=>{if(!q)return;const [n,l]=q.split(':'),d=(l||1)*b;if(n!=='-')f(hz(n),x,d);x+=d});return x-t};
const sn=LP.sn={R,M,KT,ctx,get ac(){return ac},
 stop(){clearTimeout(loop);loop=0;nodes.forEach(([o,q])=>{try{q.gain.cancelScheduledValues(0);q.gain.value=0;o.stop()}catch(e){}});nodes=[]},
 ring(i,rep,v){if(LP.sim)return;sn.stop();const k=vol(v==null?LP.S.set.vr:v);ctx();const r=R[i]||R[0],go=()=>{const t=ac.currentTime+.05,sq=r[2]==='square'?.09:.2;const d=Math.max(seq(r[3],t,r[1],(f,x,l)=>k&&note(f,x,Math.max(l*1.5,.12),sq*k,r[2],1)),r[4]?seq(r[4],t,r[1],(f,x,l)=>k&&note(f,x,l*1.2,.13*k,'triangle',1)):0);if(rep)loop=setTimeout(()=>{nodes=[];go()},(d+.35)*1000)};go();sn.vib(rep)},
 vib(on){if(LP.S.set.man||LP.S.set.vib)navigator.vibrate&&navigator.vibrate(on?[500,400,500,400,500]:[200])},
 msg(i){if(LP.sim)return;const k=vol(LP.S.set.vm);sn.vib();if(!k)return;ctx();const m=M[i]||M[0];m[1].forEach(q=>note(hz(q[0]),ac.currentTime+.02+q[1],q[2],(m[2]==='square'?.08:.2)*k,m[2]))},
 key(k){if(LP.sim)return;const s=LP.S.set,v=vol(s.vk),y=s.kt;if(!v||y===5)return;ctx();const t=ac.currentTime,n=/^\d$/.test(k)?+k:({'*':10,'#':11,up:7,down:3,left:4,right:6,ok:9}[k]||2);
  if(y===0){const o=ac.createOscillator(),q=ac.createGain();o.frequency.setValueAtTime(500+n*40,t);o.frequency.exponentialRampToValueAtTime(1300+n*60,t+.05);q.gain.setValueAtTime(.16*v,t);q.gain.exponentialRampToValueAtTime(.001,t+.09);o.connect(q);q.connect(out);o.start(t);o.stop(t+.1)}
  else if(y===1)note(hz(SC[n%10]),t,.45,.2*v,'triangle');else if(y===2)note(hz(SC[n%10])*2,t,.3,.16*v,'bell');else if(y===3)noise(t,.025,.7*v,2600,1);
  else if(DT[k])DT[k].forEach(f=>note(f,t,.14,.1*v,'sine'));else noise(t,.02,.5*v,2600,1)},
 fx(n){if(LP.sim)return;const s=LP.S.set,k=vol(s.vk);if(!ac&&!LP.touched)return;ctx();const t=ac.currentTime;
  if(n==='shut'){/* 찰칵은 매너 모드에서도 남 */noise(t,.05,.9,3200,.8);noise(t+.09,.06,.8,2200,.8);return}
  if(!k)return;
  if(n==='open'){noise(t+.16,.03,.8*k,1500,1);if(s.fs)['c5','e5','g5','c6'].forEach((q,i)=>note(hz(q),t+.05+i*.055,.3,.13*k,'sine'))}
  else if(n==='shutf'){noise(t+.24,.05,1*k,1100,1);if(s.fs)['g5','e5','c5'].forEach((q,i)=>note(hz(q),t+.02+i*.06,.25,.12*k,'sine'))}
  else if(n==='pop')note(880,t,.12,.12*k,'sine');else if(n==='err'){note(220,t,.12,.12*k,'square');note(196,t+.13,.18,.12*k,'square')}
  else if(n==='get'){note(990,t,.08,.12*k,'square');note(1320,t+.07,.14,.12*k,'square')}else if(n==='hit')note(330,t,.07,.13*k,'square');else if(n==='over')['e5','c5','a4','f4'].forEach((q,i)=>note(hz(q),t+i*.14,.22,.13*k,'square'));
  else if(n==='send')['c6','g6','c7'].forEach((q,i)=>note(hz(q),t+i*.08,.2,.12*k,'sine'));
  else if(n==='rb'){/* 연결음: 뚜루루 */[440,480].forEach(f=>{const o=ac.createOscillator(),q=ac.createGain();o.frequency.value=f;q.gain.setValueAtTime(.07*k,t);q.gain.setValueAtTime(.07*k,t+.95);q.gain.linearRampToValueAtTime(0,t+1);o.connect(q);q.connect(out);o.start(t);o.stop(t+1.05);nodes.push([o,q])})}
  else if(n==='bye')[0,.25,.5].forEach(x=>note(480,t+x,.18,.1*k,'sine'))},
 /* 통화 상대가 웅얼거리는 소리(말은 아님) */
 talk(){if(LP.sim||!ac)return;const t=ac.currentTime,k=LP.S.set.vc/7;for(let i=0;i<7;i++)note(210+Math.random()*130,t+i*.13+Math.random()*.03,.12,.09*k,'triangle',1)}};
})();
