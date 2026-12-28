/* 수신 화면. 세로·가로 모두 같은 단추 디자인(세로), 배경은 초록(사용자 요청). 그림은 캔버스 한 장:
   미리보기·PNG·영상이 같은 그리기 함수를 씀. 단추는 ios26/lib/calls/base.js 의 것 */
(function(){
const $=i=>document.getElementById(i),{O,clamp,lerp,E,S,G,cover,rr,grad,clip}=K,{W,GR,RD,BX,R1,R2,head,cb,grid6,slide,call,vm,bub,mm,sec0}=PH,{mid}=FID,{hang}=DI;
O.lang='ko';O.opt={};O.edit={};O.nobar=true;O.touch=false;
const DEF={st:'r1',ar:'p',rn:'성화',tm:'00:00',ed:'통화 종료',bg:'',ty:'0',mo:'y',sec:'10'},IDS={iSt:'st',iAr:'ar',iRn:'rn',iTm:'tm',iEd:'ed',iTy:'ty',iMo:'mo',iSec:'sec'},STORE='editsoceur-sushin-v1';
/* 나중에 알림: 자명종 */
const alarm=(x,y,s,c)=>{K.cir(x,y+s*.04,s*.34,null,c,s*.08);K.line([[x,y-s*.14],[x,y+s*.06],[x-s*.13,y+s*.06]],c,s*.075);K.line([[x-s*.44,y-s*.24],[x-s*.26,y-s*.42]],c,s*.09);K.line([[x+s*.44,y-s*.24],[x+s*.26,y-s*.42]],c,s*.09)};
const GREEN=['#465b55','#2d453f'];
let S0,photo=null;
const ringing=()=>S0.st==='r1'||S0.st==='r2',moving=()=>(ringing()||S0.st==='0')&&S0.mo==='y';
const wide=()=>S0.ar==='w',WIDTH=()=>wide()?1515:393,secs=()=>Math.max(1,Math.min(120,Math.round(+S0.sec)||10));
/* 영상 길이(초) */
const total=()=>moving()?(S0.st==='r2'?2.4:S0.st==='r1'?1.9:2)+secs():secs();
function draw(cv,t,px,vid){const w=WIDTH(),x=cv.getContext('2d'),name=S0.rn,base=sec0(S0.tm);
  cv.width=Math.round(w*px)&~1;cv.height=Math.round(852*px)&~1;x.setTransform(cv.width/w,0,0,cv.height/852,0,0);
  /* 가로는 세로 디자인을 키워 가운데에: 세로의 (196.5,py) → 가로의 (757.5,y) */
  const at=(y,py,fn)=>{if(!wide())return fn();x.save();x.translate(757.5,y);x.scale(1.65,1.65);x.translate(-196.5,-py);fn();x.restore()};
  const top=fn=>at(125,133,()=>G({dy:(+S0.ty||0)*3.93},fn)),bottom=fn=>at(470,R1,fn);
  const keys=o=>bottom(()=>grid6({},{},o)),title=(sub,o)=>top(()=>head(sub,name,o));
  K.on(x,()=>{
    if(photo&&photo.complete&&photo.naturalWidth){cover(photo,0,0,w,852);rr(-2,-2,w+4,856,0,'rgba(0,0,0,.25)')}else rr(-2,-2,w+4,856,0,grad(0,0,0,852,GREEN));
    const st=S0.st,go=vid&&moving();
    if(ringing()){const drag=st==='r2',a=1,done=drag?a+.8:a,k=go?S(t,done,.6,.84):0,q=clamp(k,0,1),on=go?E(t,done+.9,.2):0,v=drag&&go?E(t,a,.75):0;
      title(q<.5?'휴대전화':on>.5?mm(base+t-done-.9):'연결 중...',{z:lerp(38,33,q)});
      bottom(()=>{G({a:1-clamp(q*3,0,1)},()=>[[bub,'메시지'],[drag?alarm:vm,drag?'나중에 알림':'음성 사서함']].forEach((r,i)=>cb(r[0],BX[i*2],drag?646:R1-6,{d:56,z:36,l:r[1]})));
        if(drag&&q<1)G({a:1-clamp(q*2.5,0,1)},()=>slide(R2+12,v,vid?t:0));
        const ex=drag?BX[1]:lerp(BX[0],BX[1],k);
        if(!drag)G({a:1-clamp(q*2.5,0,1)},()=>{mid('거절',ex,R2+57,15,500,W);cb(call,BX[2],R2,{f:GR,p:go?K.press(t,a-.15):0,l:'응답',s:1-.3*q})});
        if(q>0)grid6({},{},{k:S(t,done+.1,.55,.8),skip:['end']});
        const ea=drag?clamp(q*2-.6,0,1):1;if(ea>0){G({a:ea},()=>cb(hang,ex,R2,{f:RD,z:38}))}
        if(!drag||q>0)G({a:clamp(q*2-1,0,1)},()=>mid('종료',ex,R2+57,15,500,W))});
    }else if(st==='0'){const u=go?t-2:-1;title(u<0?'연결 중...':mm(base+u));keys(u<0?{off:['ft']}:{})}
    else if(st==='1'){title(mm(base+(vid?t:0)));keys({})}
    else{title(S0.ed);keys({off:['ft'],a:.4})}
  })}
const cv=$('cv');
function show(){draw(cv,0,wide()?1280/1515:2,false)}
function render(){cv.classList.toggle('wide',wide());const st=S0.st,row=(i,v)=>{$(i).style.display=v?'':'none'};
  row('rowTime',st==='1'||moving());row('rowEnd',st==='3');row('rowMo',ringing()||st==='0');
  const o=$('iMo').options;o[0].textContent=ringing()?'전화 받아서 통화 중으로':'연결 중 → 통화 중';o[1].textContent=ringing()?'수신 화면 그대로':'연결 중 그대로';
  $('secName').textContent=moving()?'통화 시간 길이(초)':'영상 길이(초)';show()}
function persist(){try{localStorage.setItem(STORE,JSON.stringify(S0))}catch(e){}}
function setPhoto(){photo=null;if(S0.bg){photo=new Image();photo.onload=show;photo.src=S0.bg}}
/* 저장해 둔 배경 사진은 카드에도 보여 줌(upl.js 가 카드를 만든 뒤) */
function thumb(){const c=$('iBg').closest('.upl');if(!c){document.addEventListener('DOMContentLoaded',()=>setTimeout(thumb,0),{once:true});return}const i=c.querySelector('.upl-th img');i.src=S0.bg;c.querySelector('.upl-th span').hidden=true}
function load(reset){S0=Object.assign({},DEF);if(reset){try{localStorage.removeItem(STORE)}catch(e){}}else{try{const v=JSON.parse(localStorage.getItem(STORE));if(v)for(const k in DEF)if(typeof v[k]==='string')S0[k]=v[k]}catch(e){}if(S0.st==='2')S0.st='0'}
  for(const k in IDS)$(k).value=S0[IDS[k]];setPhoto();render();if(S0.bg)setTimeout(thumb,0)}
function glob(){for(const k in IDS)S0[IDS[k]]=$(k).value;persist();render()}
Object.keys(IDS).forEach(id=>{$(id).addEventListener('input',glob);$(id).addEventListener('change',glob)});
$('reset').onclick=()=>load(true);
$('iBg').addEventListener('change',function(){const f=this.files&&this.files[0];if(!f){S0.bg='';setPhoto();persist();render();return}
  const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const m=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*m);c.height=Math.round(im.height*m);c.getContext('2d').drawImage(im,0,0,c.width,c.height);S0.bg=c.toDataURL('image/jpeg',.85);URL.revokeObjectURL(u);setPhoto();persist();render()};im.src=u});
const fonts=Promise.all([400,500,600,700].map(w=>document.fonts.load(w+' 17px Pretendard','가A').catch(()=>{})));
const stamp=ext=>{const n=new Date(),z=(x,l)=>String(x).padStart(l||2,'0');return'sushin-'+n.getFullYear()+z(n.getMonth()+1)+z(n.getDate())+'-'+z(n.getHours())+z(n.getMinutes())+z(n.getSeconds())+z(n.getMilliseconds(),3)+ext};
const down=(blob,ext,seen)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=stamp(ext);a.spvDone=seen;document.body.appendChild(a);a.click();a.remove()};
$('savePng').onclick=()=>fonts.then(()=>{const c=document.createElement('canvas');draw(c,0,wide()?2560/1515:3,false);c.toBlob(b=>b?down(b,'.png'):alert('PNG 저장에 실패했습니다.'),'image/png')});
/* 영상: 미리보기를 먼저 띄우고 '영상 저장'을 누르면 인코딩 */
$('anim').onclick=()=>fonts.then(()=>{
  const N=total(),px=wide()?1920/1515:1080/393,ov=document.createElement('div');let raf=0,busy=false,stop=false;
  ov.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.82);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;box-sizing:border-box';
  ov.innerHTML='<canvas style="max-width:100%;max-height:74vh;background:#000"></canvas><div class="aif" style="color:#fff;font-size:13px;opacity:.8"></div><div style="display:flex;gap:10px"><button type="button" data-x="c">닫기</button><button type="button" data-x="r">다시 보기</button><button type="button" data-x="s">영상 저장</button></div>';
  ov.querySelectorAll('button').forEach(b=>{b.style.cssText='height:46px;padding:0 22px;border:0;border-radius:12px;font:inherit;font-size:15px;font-weight:700;cursor:pointer;background:'+(b.dataset.x==='s'?'#e8457a;color:#fff':'#fff;color:#222')});
  document.body.appendChild(ov);const pv=ov.querySelector('canvas'),info=ov.querySelector('.aif');
  const play=()=>{cancelAnimationFrame(raf);const t0=performance.now();(function step(){const t=Math.min(N,(performance.now()-t0)/1000);draw(pv,t,px/2,true);if(t<N)raf=requestAnimationFrame(step)})()};
  async function save(){if(busy)return;if(!window.VideoEncoder){info.textContent='이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어 주세요.';return}
    busy=true;cancelAnimationFrame(raf);let enc,bad;const fps=30,c=document.createElement('canvas'),n=Math.ceil((N+.6)*fps);
    try{draw(c,0,px,true);const W0=c.width,H0=c.height,cfg={codec:'avc1.640033',width:W0,height:H0,bitrate:18e6,framerate:fps};if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw 0;
      const mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W0,height:H0,frameRate:fps},fastStart:'in-memory'});
      enc=new VideoEncoder({output:(a,m)=>mux.addVideoChunk(a,m),error:e=>bad=e});enc.configure(cfg);
      for(let i=0;i<n&&!stop;i++){if(bad)throw bad;draw(c,Math.min(N,i/fps),px,true);const f=new VideoFrame(c,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});enc.encode(f,{keyFrame:i%(fps*2)===0});f.close();if(i%6===0)info.textContent='저장 중... '+Math.round(i/n*100)+'%';do{await new Promise(r=>setTimeout(r,0))}while(enc.encodeQueueSize>6&&!bad)}
      if(!stop){await enc.flush();if(bad)throw bad;mux.finalize();down(new Blob([mux.target.buffer],{type:'video/mp4'}),'.mp4',1);info.textContent='저장했어요'}}
    catch(e){info.textContent='저장하지 못했어요. 다시 눌러 주세요.'}
    if(enc&&enc.state!=='closed')enc.close();busy=false}
  ov.addEventListener('click',e=>{const x=e.target.dataset&&e.target.dataset.x;if(x==='c'){stop=true;cancelAnimationFrame(raf);ov.remove()}else if(x==='r'&&!busy){info.textContent='';play()}else if(x==='s')save()});
  play()});
document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
load(false);fonts.then(show);
})();
