/* 직접 써보기: 폴더 여닫기(CSS 3D), 물리 단추·PC 자판, 바깥 LED, 제작 도구 */
(function(){
const $=s=>document.querySelector(s),B=document.body,DP=Math.min(2.5,Math.max(1.5,(window.devicePixelRatio||1)*1)),now=()=>performance.now()/1000;
LP.t=now();LP.load();const S=LP.S;LP.st=[LP.A.idle()];LP.ledon=-99;
$('#lcd').prepend(LP.cv);
/* ── 몸체 그림 ── */
let u=.5,wide=0;const cb=$('#cb'),ci=$('#ci'),co=$('#co'),ck=$('#ck'),PS=()=>Math.min(2,Math.max(.8,u*DP*1.15));let ps=0,stat=null,dn='',lit=1;
const drawB=()=>DV.paint(cb,'base',S.color,{dn,lit,ez:S.set.ez,shut:fold>.5}),drawAll=()=>{ps=PS();DV.make('base',ps,cb);DV.make('lidIn',ps,ci);DV.make('lidOut',ps,co);DV.make('back',ps,ck);drawB();DV.paint(ci,'lidIn',S.color,{sec:LP.sec(LP.t),t:LP.t});DV.paint(ck,'back',S.color);stat=DV.paint(DV.make('lidOut',ps),'lidOut',S.color,{});drawO(1)};
let was='';const drawO=f=>{const k=fold>.02||f;if(!k)return;const s=LP.sec(LP.t),o=LP.led(LP.t),key=s?'':Array.from(o,v=>v?Math.round(v*9):0).join('');if(!f&&!s&&key===was)return;was=key;const g=co.getContext('2d');if(s)DV.paint(co,'lidOut',S.color,{led:o,sec:s,t:LP.t});else{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,co.width,co.height);g.drawImage(stat,0,0);g.setTransform(ps,0,0,ps,10*ps,40*ps);LP.dots(g,o,205-66.5,160,13.3,4.7,1)}};
/* 화면 쪽 투명창 불빛은 열려 있을 때만 */
let inS=0;const drawI=()=>{const s=LP.sec(LP.t);if(s||inS)DV.paint(ci,'lidIn',S.color,{sec:s,t:LP.t});inS=!!s};
/* ── 크기: 넓으면 전체, 좁으면 위아래 끝을 조금 잘라 단추와 화면을 키움 ── */
let fold=0,tgt=0,lay=0,flip=0;
const size=()=>{const w=innerWidth,h=innerHeight;wide=w>=1080&&h>=560;B.classList.toggle('wide',wide);const top=wide?20:30;const uo=wide?Math.min((h-34)/1640,.72):Math.min((w-(w<560?74:20))/418,(h-top-6)/(h<900?1330:1500),.75);const uc=Math.min((h-120)/880,(w-60)/440,.86);
  const lerp=(a,b)=>a+(b-a)*fold,q=uo;if(Math.abs(q-u)>.001||!ps){u=q;B.style.setProperty('--u',u+'px');if(Math.abs(PS()-ps)>.12)drawAll()}
  const mg=wide?Math.min(300,(h-150)*.6,(w-292)*.34):0,cx=wide?(w-292)/2-(fold<.5?mg/2+34:0):w/2-(w<560?26*(1-fold):0),cyo=wide?h/2+12:Math.max(top+h*.0,0)+(805-150)*u+4,cyc=h/2-380*uc*1.0+8;SX={cx:lerp(wide?(w-292)/2-mg/2-34:cx,wide?(w-292)/2:w/2),cy:lerp(cyo,cyc),k:lerp(1,uc/uo)};
  const m=$('#mag');m.style.display=wide&&fold<.5&&w>1080?'block':'none';if(wide){m.style.width=mg+'px';m.style.height=mg/.6+'px';m.style.left=SX.cx+214*u+60+'px';m.style.top=(h-mg/.6)/2+8+'px'}place()};
let SX={cx:0,cy:0,k:1},hf=0;const place=()=>{const h=fold>.5;if(h!==!!hf&&ps){hf=h;drawB()}$('#edge').style.visibility=fold>.03&&fold<.97?'visible':'hidden';$('#ph').style.transform=`translate3d(${SX.cx}px,${SX.cy}px,0) scale(${SX.k})`;$('#lid').style.transform=`rotateX(${-180*fold}deg)`;$('#lid').style.pointerEvents='auto';$('#in').style.visibility=fold>.5?'hidden':'visible';$('#out').style.visibility=fold<.5?'hidden':'visible'};
const turn=()=>{const h=380*u;$('#rot').style.transform=flip?`translateY(0) rotateY(180deg)`:lay?`translate(${h}px,${h}px) rotateZ(90deg)`:'';LP.lay=lay?-1:0};
/* ── 여닫기 ── */
let fa=0;const setF=(o,quiet)=>{const c=o?0:1;if(tgt===c)return;tgt=c;LP.open=o;S.shutd=c;LP.touched=1;if(lay||flip){lay=flip=0;turn();side()}if(!quiet)LP.sn.fx(o?'open':'shutf');const tp=LP.top();if(o){wake();const c=LP.incall();if(c&&c.s==='ring'&&S.set.ans)c.pick();if(tp.id==='cam')tp.on()}else{LP.ledon=LP.t+.3;const c=LP.incall();if(c&&c.s!=='ring'){while(LP.incall()&&LP.top()!==c)LP.back();c.stop()}else if(tp.hide)tp.hide()}
  const a=fold,t0=now(),D=matchMedia('(prefers-reduced-motion:reduce)').matches?.01:.46;cancelAnimationFrame(fa);const go=()=>{const q=Math.min(1,(now()-t0)/D),e=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2;fold=a+(c-a)*e;size();if(q<1)fa=requestAnimationFrame(go);else{drawO(1)}};go();$('#fold').textContent=o?'폴더 닫기':'폴더 열기';LP.save();LP.dirty=1};
LP.open=1;
/* ── 조명 ── */
let last=now();const wake=LP.wake=()=>{last=now();LP.dirty=1};
const light=()=>{const s=LP.top(),keep=!S.set.lit||['cam','call','ringing','candy','block','worm','mole'].includes(s.id)||(s.id==='pv'&&s.ss),on=keep||now()-last<S.set.lit,b=[.62,.46,.3,.16,.06,0][S.set.bri],o=fold>.6?.96:on?b:.93;$('#dim').style.opacity=o;const l=on&&fold<.6?1:0;if(l!==lit){lit=l;drawB()}return on};
/* ── 단추 ── */
let pend=null,LT=0,RT=0,cur='',longd=0,slept=0;const SIDE=['volu','vold','cam'];
const down=(k,vis)=>{LP.touched=1;LP.sn.ctx();const dark=!light();wake();cur=k;longd=0;dn=vis||k;drawB();LP.sn.key(k);navigator.vibrate&&S.set.vib&&S.set.man&&navigator.vibrate(12);
  if(fold>.5){/* 닫힌 채 옆 단추: 시계와 불빛 */const c=LP.incall(),t=LP.top();if(c&&c.s==='ring')LP.sn.stop();else if(t.id==='ringing')LP.key('end');else if(LP.mp.on&&k!=='cam')LP.setv('vp',k==='volu'?1:-1),LP.mp.vol();LP.ledon=LP.t;LP.ledmsg=0;return}
  slept=dark&&k!=='end'&&k!=='send';if(slept)return;hit(k);clearTimeout(LT);clearInterval(RT);LT=setTimeout(()=>{if(['up','down','left','right'].includes(k)){if(LP.top().id==='mp3'&&LP.long(k)){RT=setInterval(()=>LP.long(k),450);return}RT=setInterval(()=>{hit(k)},['worm','mole'].includes(LP.top().id)?400:95)}else if(k==='clr'||k==='mr'){longd=1;if(!LP.long(k)&&k==='clr')RT=setInterval(()=>LP.pop||hit(k),110)}else{longd=1;LP.long(k)}wake()},k==='clr'?650:520)};
const hit=k=>{const t=LP.top(),c=LP.incall();
  if(k==='volu'||k==='vold'){if(t.id==='mp3'||t.id==='call'||t.t==='벨소리 크기')LP.key(k);else if(LP.mp.on){LP.setv('vp',k==='volu'?1:-1);LP.mp.vol()}else LP.setv('vr',k==='volu'?1:-1);return}
  if(k==='cam'){if(LP.pop)return;t.id==='cam'?LP.key('cam'):c||t.id==='ringing'?0:(LP.top().id==='idle'?0:LP.home(),LP.go(LP.A.cam()));return}
  if(k==='mp3'){if(LP.pop)return;t.id==='mp3'?LP.key('ok'):c||t.id==='ringing'?0:(LP.home(),LP.go(LP.A.mp3()));return}
  if(c&&c.s==='ring'&&t!==c)return;if(k==='end'&&c&&t!==c){while(LP.top()!==c)LP.back();c.key('end');return}LP.key(k)};
const up=()=>{clearTimeout(LT);clearInterval(RT);if(dn){dn='';drawB()}cur=''};
const kz=$('#keys');DV.K.concat([['volu','소리 크게',-22,108,34,92,4],['vold','소리 작게',-22,200,34,92,4],['cam2','옆 카메라 단추',397,300,34,84,4]]).forEach(k=>{const b=document.createElement('button');b.type='button';b.tabIndex=-1;b.setAttribute('aria-label',k[1]);b.dataset.k=k[0];const f=(v,n)=>b.style[n]=`calc(${v}*var(--u))`;f(k[2]+10,'left');f(k[3]+50,'top');f(k[4],'width');f(k[5],'height');b.style.borderRadius=`calc(${k[6]}*var(--u))`;if(k[0]==='ok')b.style.zIndex=2;
  b.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}down(k[0]==='cam2'?'cam':k[0],k[0])});['pointerup','pointercancel','lostpointercapture'].forEach(n=>b.addEventListener(n,up));b.addEventListener('click',()=>run());b.addEventListener('contextmenu',e=>e.preventDefault());kz.appendChild(b)});
/* 파일 고르기는 손을 뗀 뒤에 열어야 휴대폰에서도 열림 */
const run=()=>{if(pend){const p=pend;pend=null;p()}};function ask(id){pend=()=>$(id).click();setTimeout(()=>{if(pend&&navigator.userActivation&&navigator.userActivation.isActive)run()},350)}
LP.addmus=()=>ask('#fm');LP.addpic=()=>ask('#fp');
const KM={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'ok',NumpadEnter:'ok',Escape:'end',Backspace:'clr',Delete:'clr',KeyQ:'ml',KeyE:'mr',F1:'ml',F2:'mr',KeyS:'send',KeyC:'cam',KeyM:'mp3',Equal:'volu',Minus:'vold',NumpadAdd:'volu',NumpadSubtract:'vold',NumpadMultiply:'*',NumpadDecimal:'#',NumpadDivide:'#',PageUp:'volu',PageDown:'vold'};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/^(SELECT|INPUT)$/.test(e.target.tagName))return;if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat)setF(!LP.open);return}const k=/^[0-9*#]$/.test(e.key)?e.key:KM[e.code];if(!k)return;if(k==='ok'&&(e.target.tagName==='BUTTON'||e.target.tagName==='A'))return;e.preventDefault();if(e.repeat||(fold>.5&&!SIDE.includes(k)))return;down(k,k);e.code&&(held=e.code)});let held='';
addEventListener('keyup',e=>{if(e.code===held||cur){up();run()}});addEventListener('blur',up);
/* 덮개: 누르거나 끌어서 여닫기 */
[['#opn',1],['#shut',0]].forEach(q=>{const b=$(q[0]);let y=0,m=0;b.addEventListener('pointerdown',e=>{y=e.clientY;m=0;try{b.setPointerCapture(e.pointerId)}catch(x){}});b.addEventListener('pointermove',e=>{if(!m&&e.buttons&&(q[1]?y-e.clientY:e.clientY-y)>30){m=1;setF(q[1])}});b.addEventListener('click',()=>{if(!m)setF(q[1]);m=0})});
$('#fold').onclick=()=>setF(!LP.open);$('#tg').onclick=()=>{const o=B.classList.toggle('tool');$('#tg').setAttribute('aria-expanded',o);$('#tg').textContent=o?'닫기':'도구'};
/* ── 파일 넣기 ── */
$('#fm').onchange=async e=>{let n=0;for(const f of e.target.files){const id='u'+LP.id();try{await LP.put(id,f);S.mus.push({id,n:f.name.replace(/\.[^.]+$/,''),a:''});n++}catch(x){}}e.target.value='';LP.save();LP.alert(n?n+'곡을 넣었습니다\n음악 목록 맨 아래에\n있습니다':'파일을\n저장하지 못했습니다',0,n?'o':'x')};
$('#fp').onchange=async e=>{let n=0;for(const f of e.target.files){try{const im=await createImageBitmap(f),k=Math.min(1,1280/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);await LP.addph(await new Promise(r=>c.toBlob(r,'image/jpeg',.88)),f.name);n++}catch(x){}}e.target.value='';LP.alert(n?'사진 '+n+'장을\n앨범에 넣었습니다':'사진을\n열지 못했습니다',0,n?'o':'x')};
const save=(b,n)=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3)};LP.dl=async p=>{const b=await LP.get(p.id);b&&save(b,'lollipop-'+p.id+'.jpg')};
/* 지금 모습 그대로 투명 바탕 PNG */
const shot=()=>{const s=2,o=fold<.5,c=document.createElement('canvas'),g=c.getContext('2d'),H=o?1650:890;c.width=440*s;c.height=H*s;g.scale(s,s);g.translate(15,o?825:50);const b=DV.paint(DV.make('base',s),'base',S.color,{lit,ez:S.set.ez,shut:!o});g.drawImage(b,-10,-50,429,880);if(o){g.drawImage(DV.paint(DV.make('lidIn',s),'lidIn',S.color,{sec:LP.sec(LP.t),t:LP.t}),-10,-815,429,865);g.drawImage(LP.cv,...DV.SC)}else g.drawImage(DV.paint(DV.make('lidOut',s),'lidOut',S.color,{led:LP.led(LP.t),sec:LP.sec(LP.t),t:LP.t}),-10,-40,429,860);c.toBlob(b=>save(b,'lollipop.png'))};
/* ── 도구 칸 ── */
const act={};const side=()=>{const p=(v)=>`aria-pressed="${!!v}"`,sel=($('#who')||{}).value||'c2';$('#side').innerHTML=`<h2>몸체 색</h2><div class="row sw">${[['aqua','아쿠아 블루'],['pink','큐티 핑크'],['titan','보이쉬 티탄']].map(c=>`<button type="button" data-c="${c[0]}" ${p(S.color===c[0])}><i style="background:${DV.CL[c[0]].m}"></i>${c[1]}</button>`).join('')}</div>
<h2>전화·문자 받아 보기</h2><select id="who" aria-label="누구에게서">${S.pb.map(c=>`<option value="${c.id}" ${c.id===sel?'selected':''}>${c.n.replace(/[<>&]/g,'')}</option>`).join('')}<option value="01000009999">모르는 번호</option></select><div class="row"><button type="button" data-a="ring">전화 걸려 오기</button><button type="button" data-a="sms">문자 오기</button></div>
<h2>닫힌 폰 움직이기</h2><div class="row"><button type="button" data-a="lay" ${p(lay)}>눕히기<br>LED 시계 회전</button><button type="button" data-a="flip" ${p(flip)}>뒤집어 놓기<br>모션 무음</button></div>
<h2>파일</h2><div class="row"><button type="button" data-a="mus">음악 넣기</button><button type="button" data-a="pic">사진 넣기</button><button type="button" data-a="shot">폰 모습 저장</button><button type="button" data-a="lcd">화면만 저장</button></div>
<h2>PC 자판</h2><dl><dt>0~9 * #</dt><dd>숫자 단추</dd><dt>방향키</dt><dd>방향 단추</dd><dt>Enter</dt><dd>가운데 확인</dd><dt>Q / E</dt><dd>왼쪽·오른쪽 소프트키</dd><dt>S / Esc</dt><dd>통화 / 종료</dd><dt>Backspace</dt><dd>C 취소·지우기</dd><dt>C / M</dt><dd>카메라 / MP3</dd><dt>- / =</dt><dd>소리 크기</dd><dt>Space</dt><dd>폴더 여닫기</dd></dl>
<p>천지인: 1 ㅣ, 2 ㆍ, 3 ㅡ 로 모음을 만듭니다. 설정에서 실물 자판의 나랏글로 바꿀 수 있습니다.</p><p>통화·답장·블루투스는 연습용이라 실제로 연결되지 않습니다. 저장한 내용은 이 브라우저에만 남습니다.</p>`};LP.rekey=drawB;
const col=c=>{S.color=c;LP.save();drawAll();side();LP.dirty=1};
$('#side').onclick=e=>{const b=e.target.closest('button');if(!b)return;LP.touched=1;LP.sn.ctx();if(b.dataset.c)col(b.dataset.c);const a=b.dataset.a,w=$('#who').value;const hideT=()=>{if(!wide&&B.classList.contains('tool'))$('#tg').click()};
  if(a==='ring'){if(LP.incall()||LP.top().id==='ringing')return;hideT();wake();LP.go(LP.A.call(w,'in'))}else if(a==='sms'){hideT();wake();LP.recv(w,LP.IN[Math.random()*LP.IN.length|0])}
  else if(a==='lay'||a==='flip'){const go=()=>{if(a==='lay'){lay=!lay;flip=0}else{flip=!flip;lay=0;if(flip){const c=LP.incall();if(c&&c.s==='ring')LP.sn.stop()}}LP.ledon=LP.t;turn();side()};if(LP.open){const f=a;setF(0);setTimeout(go,520)}else go();hideT()}
  else if(a==='mus')$('#fm').click();else if(a==='pic')$('#fp').click();else if(a==='shot')shot();else if(a==='lcd')LP.cv.toBlob(b=>save(b,'lollipop-lcd.png'))};
/* ── 흐름 ── */
let ft=0,lt=0,ct=0,held2=0;const mc=$('#mc').getContext('2d');
const loop=()=>{requestAnimationFrame(loop);LP.t=now();const s=LP.top();s.tick&&s.tick();const b=LP.incall(),busy=!!b||s.id==='ringing';if(busy!==!!held2){held2=busy;LP.mp.duck(busy)}
  if(LP.t-ct>1){ct=LP.t;LP.clock();const e=LP.env;e.sig=navigator.onLine===false?0:3+(Math.sin(LP.t/7)>-.4?1:0);light()}
  const an=LP.t-ft>.045;if((LP.dirty||an)&&fold<.98&&(lit||LP.dirty)){ft=LP.t;LP.dirty=0;LP.render();if(LP.vsh&&LP.t-LP.vsh.t<1.2){const v=S.set[LP.vsh.k],D=LP.D;D.panel(50,170,140,54);D.tx(({vr:'벨소리',vp:'음악',vc:'통화'})[LP.vsh.k]+' 소리',120,190,12,LP.th().d,'center',1);for(let i=0;i<7;i++)D.r(66+i*16,200,13,12,i<v?LP.th().a:'#dfe4ea')}if(wide&&fold<.5){mc.drawImage(LP.cv,0,0);const o=+$('#dim').style.opacity;if(o>0){mc.fillStyle='rgba(3,4,5,'+o+')';mc.fillRect(0,0,720,1200)}}}
  if(LP.t-lt>.07){lt=LP.t;fold>.02?drawO():drawI()}};
/* 가끔 친구에게서 문자가 옴 */
const nag=()=>setTimeout(()=>{if(S.set.sim&&!document.hidden&&LP.touched&&!LP.incall()&&S.pb.length&&!['cam','mw','candy','block','worm','mole'].includes(LP.top().id)){const c=S.pb.filter(c=>!c.g)[0]||S.pb[0];LP.recv(c.id,LP.IN[Math.random()*LP.IN.length|0])}nag()},18e4+Math.random()*24e4);nag();
if(navigator.getBattery)navigator.getBattery().then(b=>{const f=()=>{LP.env.bat=b.level;LP.env.chg=b.charging&&b.level<1};f();b.onlevelchange=b.onchargingchange=f}).catch(()=>{});
addEventListener('resize',()=>{size();turn()});addEventListener('pagehide',LP.flush);document.addEventListener('visibilitychange',()=>{if(document.hidden){LP.flush();const t=LP.top();if(t.id==='cam')t.stopc()}else if(LP.top().id==='cam'&&LP.open)LP.top().on()});
if(S.shutd){fold=tgt=1;LP.open=0;LP.ledon=LP.t;$('#fold').textContent='폴더 열기'}
$('#side').addEventListener('pointerdown',()=>wake());
size();side();loop();
Promise.all([document.fonts.load('400 16px LPG','가'),document.fonts.load('700 16px LPG','가'),document.fonts.load('12px LPD','가'),document.fonts.load('400 16px Pretendard','ㅋㅎㅠㆍ'),document.fonts.load('600 16px Pretendard','ㅣㆍㅡㄱㅋㄴㄹㄷㅌㅂㅍㅅㅎㅈㅊㅇㅁABCWX,?한영띄움매너획추가쌍자음')]).catch(()=>{}).then(()=>{drawAll();LP.dirty=1});
})();
