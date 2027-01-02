/* 수신 화면. 세로·가로 모두 같은 단추 디자인(세로), 배경은 초록(사용자 요청). 그림은 캔버스 한 장:
   미리보기·PNG·영상이 같은 그리기 함수를 씀. 단추는 ios26/lib/calls/base.js 의 것 */
(function(){
const $=i=>document.getElementById(i),{O,clamp,lerp,E,S,G,cover,rr,grad,clip}=K,{W,GR,RD,BX,R1,R2,head,cb,grid6,slide,call,vm,bub,mm,sec0}=PH,{mid}=FID,{hang}=DI;
O.lang='ko';O.opt={};O.edit={};O.nobar=true;O.touch=false;const tap=(u,at,x,y)=>{if(window.TOUCH)TOUCH.hit(K.c(),u,at,x,y)};
const DEF={st:'r1',ar:'p',rn:'성화',tm:'00:00',ed:'통화 종료',bg:'',ty:'0',tl:'[["r1",2],["0",2],["1",5]]'},IDS={iSt:'st',iAr:'ar',iRn:'rn',iTm:'tm',iEd:'ed',iTy:'ty'},STORE='editsoceur-sushin-v1';
/* 나중에 알림: 자명종 */
const alarm=(x,y,s,c)=>{K.cir(x,y+s*.04,s*.34,null,c,s*.08);K.line([[x,y-s*.14],[x,y+s*.06],[x-s*.13,y+s*.06]],c,s*.075);K.line([[x-s*.44,y-s*.24],[x-s*.26,y-s*.42]],c,s*.09);K.line([[x+s*.44,y-s*.24],[x+s*.26,y-s*.42]],c,s*.09)};
const GREEN=['#465b55','#2d453f'];
let S0,photo=null;
const NAMES={r1:'전화 옴 (버튼)',r2:'전화 옴 (밀어서 받기)',0:'연결 중',1:'통화 중',3:'통화 종료'},isRing=s=>s==='r1'||s==='r2';
const wide=()=>S0.ar==='w',WIDTH=()=>wide()?1515:393;
/* 영상 타임라인: [[장면, 초], …] */
let TL=[];
const dur=r=>Math.max(isRing(r[0])?1:.5,Math.min(120,+r[1]||0));
const total=()=>TL.reduce((a,r)=>a+dur(r),0);
function draw(cv,t,px,vid){const w=WIDTH(),x=cv.getContext('2d'),name=S0.rn,base=sec0(S0.tm);
  cv.width=Math.round(w*px)&~1;cv.height=Math.round(852*px)&~1;x.setTransform(cv.width/w,0,0,cv.height/852,0,0);
  /* 가로는 세로 디자인을 키워 가운데에: 세로의 (196.5,py) → 가로의 (757.5,y) */
  const at=(y,py,fn)=>{if(!wide())return fn();x.save();x.translate(757.5,y);x.scale(1.65,1.65);x.translate(-196.5,-py);fn();x.restore()};
  const top=fn=>at(125,133,()=>G({dy:(+S0.ty||0)*3.93},fn)),bottom=fn=>at(470,R1,fn);
  const keys=o=>bottom(()=>grid6({},{},o)),title=(sub,o)=>top(()=>head(sub,name,o));
  K.on(x,()=>{
    if(photo&&photo.complete&&photo.naturalWidth){cover(photo,0,0,w,852);rr(-2,-2,w+4,856,0,'rgba(0,0,0,.25)')}else rr(-2,-2,w+4,856,0,grad(0,0,0,852,GREEN));
    if(!vid)return screen(S0.st,{u:0,t:0,d:1,talk:0});
    let a=0,talk=0,i=0;for(;i<TL.length-1&&t>=a+dur(TL[i]);i++){if(TL[i][0]==='1')talk+=dur(TL[i]);a+=dur(TL[i])}
    screen(TL[i][0],{u:t-a,t,d:dur(TL[i]),talk,prev:i?TL[i-1][0]:null,next:TL[i+1]?TL[i+1][0]:null});
  });
  /* 장면 하나. o:{u 장면 안 시간,d 장면 길이,talk 앞선 통화 시간,prev,next} */
  function screen(st,o){const u=o.u,d=o.d,label=s=>s==='0'?'연결 중...':s==='1'?mm(base+o.talk+(st==='1'?u:0)):S0.ed;
    if(isRing(st)){const drag=st==='r2',ans=o.next==='0'||o.next==='1',v=drag&&ans?E(u,d-.8,.7):0;
      title('휴대전화');bottom(()=>{small(drag,1);if(drag)slide(R2+12,v,o.t);else answer(0,ans?K.press(u,d-.35):0,o.next==='3'?K.press(u,d-.35):0);
        if(vid&&window.TOUCH){if(drag&&ans)TOUCH.dot(K.c(),lerp(77.5,315.5,v),R2+12,Math.min(clamp((u-d+1.05)/.16,0,1),clamp((d-u)/.12,0,1)));else if(!drag&&(ans||o.next==='3'))tap(u,d-.3,ans?BX[2]:BX[0],R2)}});return}
    if(isRing(o.prev)&&st!=='3'&&u<1){const drag=o.prev==='r2',k=S(u,0,.6,.84),q=clamp(k,0,1);
      title(q<.5?'휴대전화':label(st));
      bottom(()=>{if(q<1){small(drag,1-clamp(q*3,0,1));if(drag)G({a:1-clamp(q*2.5,0,1)},()=>slide(R2+12,1,o.t))}
        grid6({},{},{k:S(u,.1,.55,.8),skip:['end'],off:st==='0'?['ft']:[]});
        if(!drag)answer(k,0,0);else{const a=clamp(q*2-.6,0,1);if(a>0)G({a},()=>{cb(hang,BX[1],R2,{f:RD,z:38});mid('종료',BX[1],R2+57,15,500,W)})}});return}
    const end=st==='3',f=end?E(u,0,.35):1;
    if(end&&isRing(o.prev)&&f<1)G({a:1-f},()=>{const drag=o.prev==='r2';bottom(()=>{small(drag,1);if(drag)slide(R2+12,0,o.t);else answer(0,0,0)})});
    title(label(st));
    const a=end&&o.prev!=null?lerp(1,.4,f):end?.4:1;
    bottom(()=>G({a:end&&isRing(o.prev)?a*f:a},()=>grid6({},{end:o.next==='3'&&!end?K.press(u,d-.35):0},{off:st==='1'?[]:['ft']})));if(vid&&!end&&o.next==='3')bottom(()=>tap(u,d-.3,BX[1],R2))}
  function small(drag,a){if(a>0)G({a},()=>[[bub,'메시지'],[drag?alarm:vm,drag?'나중에 알림':'음성 사서함']].forEach((r,i)=>cb(r[0],BX[i*2],drag?646:R1-6,{d:56,z:36,l:r[1]})))}
  /* 거절·응답 단추. k 가 커지면 거절이 가운데 '종료'로 옮겨 감 */
  function answer(k,pa,pd){const q=clamp(k,0,1),ex=lerp(BX[0],BX[1],k);
    if(q<1)G({a:1-clamp(q*2.5,0,1)},()=>{mid('거절',ex,R2+57,15,500,W);cb(call,BX[2],R2,{f:GR,p:pa,l:'응답',s:1-.3*q})});
    cb(hang,ex,R2,{f:RD,z:38,p:pd});if(q>0)G({a:clamp(q*2-1,0,1)},()=>mid('종료',ex,R2+57,15,500,W))}
}
const cv=$('cv');
function show(){draw(cv,0,wide()?1280/1515:2,false)}
function render(){cv.classList.toggle('wide',wide());const has=x=>S0.st===x||TL.some(r=>r[0]===x),row=(i,v)=>{$(i).style.display=v?'':'none'};
  row('rowTime',has('1'));row('rowEnd',has('3'));$('tlSum').textContent='전체 '+Math.round(total()*10)/10+'초';show()}
function saveTL(){S0.tl=JSON.stringify(TL);persist();render()}
function timeline(){const box=$('tl');box.innerHTML='';
  TL.forEach((r,i)=>{const row=document.createElement('div');row.className='tl-row';
    row.innerHTML='<b>'+(i+1)+'</b><select aria-label="장면" data-nokeep></select><input type="number" aria-label="초" min="0.5" max="120" step="0.5" inputmode="decimal"><span>초</span><button type="button" aria-label="장면 삭제">✕</button>';
    const q=row.querySelector('select'),n=row.querySelector('input'),x=row.querySelector('button');
    for(const k of ['r1','r2','0','1','3'])q.add(new Option(NAMES[k],k));q.value=r[0];n.value=r[1];x.disabled=TL.length<2;
    q.onchange=()=>{r[0]=q.value;saveTL()};n.oninput=()=>{r[1]=+n.value;saveTL()};n.onchange=()=>{r[1]=n.value=dur(r);saveTL()};
    x.onclick=()=>{TL.splice(i,1);timeline();saveTL()};box.appendChild(row)})}
$('addStep').onclick=()=>{if(TL.length>=12)return;const last=TL[TL.length-1][0];TL.push(isRing(last)?['0',2]:last==='0'?['1',5]:last==='1'?['3',2]:['r1',2]);timeline();saveTL()};
function persist(){try{localStorage.setItem(STORE,JSON.stringify(S0))}catch(e){}}
function setPhoto(){photo=null;if(S0.bg){photo=new Image();photo.onload=show;photo.src=S0.bg}}
/* 저장해 둔 배경 사진은 카드에도 보여 줌(upl.js 가 카드를 만든 뒤) */
function thumb(){const c=$('iBg').closest('.upl');if(!c){document.addEventListener('DOMContentLoaded',()=>setTimeout(thumb,0),{once:true});return}const i=c.querySelector('.upl-th img');i.src=S0.bg;c.querySelector('.upl-th span').hidden=true}
function load(reset){S0=Object.assign({},DEF);if(reset){try{localStorage.removeItem(STORE)}catch(e){}}else{try{const v=JSON.parse(localStorage.getItem(STORE));if(v)for(const k in DEF)if(typeof v[k]==='string')S0[k]=v[k]}catch(e){}if(S0.st==='2')S0.st='0'}
  try{TL=JSON.parse(S0.tl).filter(r=>NAMES[r[0]])}catch(e){TL=[]}if(!TL.length)TL=JSON.parse(DEF.tl);timeline();
  for(const k in IDS)$(k).value=S0[IDS[k]];setPhoto();render();if(S0.bg)setTimeout(thumb,0)}
function glob(){for(const k in IDS)S0[IDS[k]]=$(k).value;persist();render()}
Object.keys(IDS).forEach(id=>{$(id).addEventListener('input',glob);$(id).addEventListener('change',glob)});
$('reset').onclick=()=>load(true);
$('iBg').addEventListener('change',function(){const f=this.files&&this.files[0];if(!f){S0.bg='';setPhoto();persist();render();return}
  const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const m=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*m);c.height=Math.round(im.height*m);c.getContext('2d').drawImage(im,0,0,c.width,c.height);S0.bg=c.toDataURL('image/jpeg',.85);URL.revokeObjectURL(u);setPhoto();persist();render()};im.src=u});
const fonts=Promise.all([400,500,600,700].map(w=>document.fonts.load(w+' 17px Pretendard','가A').catch(()=>{})));
const stamp=ext=>{const n=new Date(),z=(x,l)=>String(x).padStart(l||2,'0');return'sushin-'+n.getFullYear()+z(n.getMonth()+1)+z(n.getDate())+'-'+z(n.getHours())+z(n.getMinutes())+z(n.getSeconds())+z(n.getMilliseconds(),3)+ext};
const down=(blob,ext)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=stamp(ext);document.body.appendChild(a);a.click();a.remove()};
$('savePng').onclick=()=>fonts.then(()=>{const c=document.createElement('canvas');draw(c,0,wide()?2560/1515:3,false);c.toBlob(b=>b?down(b,'.png'):alert('PNG 저장에 실패했습니다.'),'image/png')});
/* 영상: 만든 뒤 공통 저장 미리보기 창(save-preview.js)에서 '저장' */
let busy=false;
$('anim').onclick=()=>fonts.then(async()=>{if(busy)return;const msg=$('vmsg');
  if(!window.VideoEncoder){msg.textContent='이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어 주세요.';return}
  busy=true;$('anim').disabled=true;let enc,bad;
  const fps=30,N=total(),px=wide()?1920/1515:1080/393,c=document.createElement('canvas'),n=Math.ceil((N+.6)*fps);
  try{draw(c,0,px,true);const cfg={codec:'avc1.640033',width:c.width,height:c.height,bitrate:18e6,framerate:fps};if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw 0;
    const mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:c.width,height:c.height,frameRate:fps},fastStart:'in-memory'});
    enc=new VideoEncoder({output:(a,m)=>mux.addVideoChunk(a,m),error:e=>bad=e});enc.configure(cfg);
    for(let i=0;i<n;i++){if(bad)throw bad;draw(c,Math.min(N-.001,i/fps),px,true);const f=new VideoFrame(c,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});enc.encode(f,{keyFrame:i%(fps*2)===0});f.close();if(i%6===0)msg.textContent='영상 만드는 중... '+Math.round(i/n*100)+'%';do{await new Promise(r=>setTimeout(r,0))}while(enc.encodeQueueSize>6&&!bad)}
    await enc.flush();if(bad)throw bad;mux.finalize();msg.textContent='';down(new Blob([mux.target.buffer],{type:'video/mp4'}),'.mp4')}
  catch(e){msg.textContent='영상을 만들지 못했어요. 다시 눌러 주세요.'}
  if(enc&&enc.state!=='closed')enc.close();busy=false;$('anim').disabled=false});
document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
load(false);fonts.then(show);
})();
