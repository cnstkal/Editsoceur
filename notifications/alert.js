/* '알림만' 탭(사용자 요청): 배경 없이 알림 카드만 움직이는 영상. 그린스크린 MP4 · 투명 MOV · 투명 PNG.
   유리는 캔버스에 겹쳐 그림: 비치는 바탕 + 대각선 반사 + 안쪽 빛 번짐 + 밝은 테두리 + 바깥 그림자 */
(function(){
'use strict';
const N=window.NSIM,APPS=N.APPS,$=i=>document.getElementById(i),KEY='editsoceur-notify-only-v1',GREEN='#00ff00',CW=374,GAP=8,MAX=8;
const first=()=>({items:[{app:'kakao',title:'홍길동',body:'지금 어디야?',time:'지금',face:'',img:''}],glass:'clear',see:55,size:'tall',pos:'top',many:'stack',spd:'mid',hold:2.5,out:true,gsee:false,bg:'wall'});
let D=first();try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.items&&s.items.length)D=Object.assign(first(),s)}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
const pics={};function pic(u){if(!u)return null;let i=pics[u];if(!i){i=pics[u]=new Image();i.src=u}return i.complete&&i.naturalWidth?i:null}
const ready=()=>Promise.all([400,600].map(w=>document.fonts.load(w+' 15px Pretendard','가A').catch(()=>{})).concat(D.items.flatMap(n=>[APPS[n.app][1],n.face,n.img]).filter(Boolean).map(u=>{pic(u);return pics[u].decode().catch(()=>{})})));
const font=(x,w,z)=>{x.font=w+' '+z+'px Pretendard,-apple-system,"Apple SD Gothic Neo",sans-serif'};

/* ── 카드 크기 ── */
const mc=el('canvas').getContext('2d');
function lay(n){font(mc,400,15);const w=CW-62-14-(n.img?48:0),out=[];
 String(n.body).split('\n').forEach(p=>{let l='';(p.match(/\s+|[^\s]+/g)||['']).forEach(q=>{if(mc.measureText(l+q).width<=w){l+=q;return}if(l.trim()&&mc.measureText(q).width<=w){out.push(l);l=q.trim()?q:'';return}for(const c of q){if(mc.measureText(l+c).width>w){out.push(l);l=''}l+=c}});out.push(l)});
 if(out.length>4){out.length=4;out[3]=out[3].replace(/.$/,'')+'…'}
 return{lines:out,h:Math.max(66,46+out.length*20)}}
/* ── 유리 ── */
function glass(x,w,h,px,green){const r=24,a=1-D.see/100,m=D.glass,solid=green&&!D.gsee,box=()=>{x.beginPath();x.roundRect(0,0,w,h,r)},lin=(x0,y0,x1,y1,s)=>{const g=x.createLinearGradient(x0,y0,x1,y1);s.forEach(q=>g.addColorStop(q[0],q[1]));return g};
 if(!green){x.save();x.beginPath();x.rect(-60,-60,w+120,h+120);x.roundRect(0,0,w,h,r);x.clip('evenodd');x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=20*px;x.shadowOffsetY=6*px;box();x.fillStyle='#000';x.fill();x.restore()}
 x.save();box();x.clip();
 const c=m==='dark'?'26,27,33':'255,255,255',A=m==='clear'?a*.5:m==='dark'?.18+a*.8:.12+a*.85;
 if(solid){const s={light:['#f7f9fc','#dfe5ee'],dark:['#4a4d58','#24262d'],clear:['#b9c3d2','#8793a6']}[m];x.fillStyle=lin(0,0,w,h,[[0,s[0]],[1,s[1]]])}
 else x.fillStyle=lin(0,0,0,h,[[0,'rgba('+c+','+cl(A+.07,0,1)+')'],[.5,'rgba('+c+','+A+')'],[1,'rgba('+c+','+cl(A+.04,0,1)+')']]);
 x.fillRect(0,0,w,h);
 const k=m==='dark'?.55:1;
 x.fillStyle=lin(0,0,w*.55,h*1.6,[[0,'rgba(255,255,255,'+.34*k+')'],[.42,'rgba(255,255,255,'+.05*k+')'],[.6,'rgba(255,255,255,0)']]);x.fillRect(0,0,w,h);
 x.fillStyle=lin(w,h,w*.62,-h*.4,[[0,'rgba(255,255,255,'+.24*k+')'],[.45,'rgba(255,255,255,0)']]);x.fillRect(0,0,w,h);
 for(let i=1;i<=8;i++){box();x.lineWidth=i*2.2;x.strokeStyle='rgba(255,255,255,'+.045*k+')';x.stroke()}
 box();x.lineWidth=5;x.strokeStyle=lin(0,0,0,h,[[0,'rgba(0,0,0,0)'],[.7,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.1)']]);x.stroke();
 x.restore();
 x.beginPath();x.roundRect(.6,.6,w-1.2,h-1.2,r-.6);x.lineWidth=1.2;x.strokeStyle=lin(0,0,w,h*1.2,[[0,'rgba(255,255,255,.98)'],[.28,'rgba(255,255,255,.4)'],[.55,'rgba(255,255,255,.22)'],[.8,'rgba(255,255,255,.45)'],[1,'rgba(255,255,255,.95)']]);x.stroke()}
function photo(x,im,a,b,w,h,r){x.save();x.beginPath();x.roundRect(a,b,w,h,r);x.clip();const s=Math.max(w/im.naturalWidth,h/im.naturalHeight),W=im.naturalWidth*s,H=im.naturalHeight*s;x.drawImage(im,a+(w-W)/2,b+(h-H)/2,W,H);x.restore()}
function card(x,n,L,px,green){const h=L.h,ink=D.glass==='light'?'#000':'#fff',ic=pic(APPS[n.app][1]),face=pic(n.face),im=pic(n.img),y=(h-38)/2;glass(x,CW,h,px,green);
 x.imageSmoothingQuality='high';
 if(face){photo(x,face,14,y,38,38,19);if(ic)photo(x,ic,37,y+23,19,19,5)}else if(ic)photo(x,ic,14,y,38,38,9);
 if(im)photo(x,im,CW-52,(h-38)/2+7,38,38,8);
 x.fillStyle=ink;x.textBaseline='middle';x.textAlign='right';font(x,400,13);x.globalAlpha*=.7;x.fillText(n.time,CW-14,23);const tw=x.measureText(n.time).width;x.globalAlpha/=.7;
 x.textAlign='left';font(x,600,15);let t=n.title;while(t&&x.measureText(t).width>CW-90-tw)t=t.slice(0,-1);x.fillText(t===n.title?t:t.slice(0,-1)+'…',62,23);
 font(x,400,15);L.lines.forEach((l,i)=>x.fillText(l,62,43+i*20))}

/* ── 시간표 ── */
const spring=(t,d)=>{if(t<=0)return 0;const u=t/d;return u>=2?1:1-Math.exp(-5.2*u)*Math.cos(4.2*u)};
function plan(fit){const L=D.items.map(lay),k={slow:1.5,mid:1,fast:.65}[D.spd],one=D.many==='one',hold=cl(+D.hold||2.5,.5,20),step=one?hold:.9*k,at=L.map((_,i)=>.3+i*step),end=at[at.length-1]+hold+(one?0:.3*k),sum=L.reduce((a,l)=>a+l.h+GAP,0)-GAP,tall=one?Math.max(...L.map(l=>l.h)):sum;
 const size=fit?'fit':D.size,W=size==='wide'?900:size==='tall'?402:CW+52,H=size==='wide'?506.25:size==='tall'?714.667:tall+56;
 return{L,k,one,at,end,sec:end+(D.out?.45*k+.35:.2),W,H,size,tall,px:(size==='wide'?1920:1080)/W}}
function draw(cv,P,t,px,green){const w=Math.round(P.W*px/2)*2,h=Math.round(P.H*px/2)*2;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 const x=cv.getContext('2d',{willReadFrequently:true});x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);if(green){x.fillStyle=GREEN;x.fillRect(0,0,w,h)}
 const pos=P.size==='fit'?'fit':D.pos,top=P.size==='wide'?26:44,room=P.H-(P.size==='fit'?0:top+26),z=Math.min(1,room/P.tall),d=.5*P.k,n=D.items.length;
 const on=P.at.map(a=>spring(t-a,d)),leave=D.out?cl((t-P.end)/(.42*P.k),0,1):0,grown=P.one?0:P.L.reduce((s,l,i)=>s+(l.h+GAP)*on[i],0)-GAP;
 for(let i=0;i<n;i++){if(t<=P.at[i])continue;const l=P.L[i];let y=0,gone=leave;
  if(P.one){if(i<n-1)gone=cl((t-P.at[i+1])/(.35*P.k),0,1)}else for(let j=i+1;j<n;j++)y+=(P.L[j].h+GAP)*on[j];
  if(gone>=1)continue;
  const all=P.one?l.h:grown,base=pos==='fit'?26:pos==='top'?top:pos==='mid'?(P.H-all*z)/2:P.H-44-all*z,q=gone*gone;let s=1,a=1,Y=base+y*z;
  if(pos==='top'){Y+=-(l.h*z+top+40)*(1-on[i])-(P.tall*z+top+60)*q}
  else{s=Math.max(.001,(green?.0:.7)+(green?1:.3)*on[i])*(1-(green?1:.25)*q);if(!green)a=cl((t-P.at[i])/(.2*P.k),0,1)*(1-gone)}
  if(s<.01)continue;
  x.save();x.setTransform(px,0,0,px,0,0);x.globalAlpha=a;x.translate(P.W/2,Y+l.h*z/2);x.scale(z*s,z*s);x.translate(-CW/2,-l.h/2);card(x,D.items[i],l,px*z*s,green);x.restore()}}

/* ── 미리보기 ── */
const stage=$('nstage'),cv=$('ncv');let t0=0,active=false,busy=false;
const CHECK='conic-gradient(#d5d8de 25%,#f4f5f7 0 50%,#d5d8de 0 75%,#f4f5f7 0) 0 0/22px 22px';
function loop(now){if(!active)return;if(!busy){const P=plan();t0=t0||now;draw(cv,P,((now-t0)/1000)%(P.sec+.4),Math.min(P.px,2*cv.clientWidth/P.W||2),D.bg==='green');cv.style.background=D.bg==='wall'?N.wall():CHECK;if(D.bg==='wall'){cv.style.backgroundSize='cover';cv.style.backgroundPosition='center'}cv.style.aspectRatio=P.W+'/'+P.H;cv.dataset.size=P.size}requestAnimationFrame(loop)}
new MutationObserver(()=>{const a=document.body.dataset.ntab==='알림만';if(a===active)return;active=a;stage.hidden=!a;$('phwrap').hidden=a;if(a){t0=0;requestAnimationFrame(loop)}else dispatchEvent(new Event('resize'))}).observe(document.body,{attributes:true,attributeFilter:['data-ntab']});

/* ── 편집칸 ── */
const field=(name,i)=>{const l=el('label','',name);i.setAttribute('data-nokeep','');l.append(i);return l};
const change=()=>{keep()};
function sel(name,k,list,after){const s=el('select');list.forEach(o=>s.add(new Option(o[1],o[0])));s.value=D[k];s.onchange=()=>{D[k]=s.value;t0=0;change();if(after)build()};return field(name,s)}
function chk(name,k){const i=el('input');i.type='checkbox';i.checked=D[k];i.onchange=()=>{D[k]=i.checked;t0=0;change()};return field(name,i)}
function text(o,k,area){const i=el(area?'textarea':'input');if(area)i.rows=2;i.value=o[k];i.oninput=()=>{o[k]=i.value;change()};return i}
function file(o,k,name,id){const l=el('label','',name),i=el('input');i.type='file';i.accept='image/*';i.id=id;i.addEventListener('change',()=>N.readImage(i,300,u=>{o[k]=u;change()}));l.append(i);return l}
function build(){const b=$('nform');b.innerHTML='';
 D.items.forEach((n,i)=>{const d=el('div','nbox');d.append(el('b','','알림 '+(i+1)));const a=el('select');Object.keys(APPS).forEach(k=>a.add(new Option(APPS[k][0],k)));a.value=n.app;a.onchange=()=>{n.app=a.value;change()};
  d.append(field('앱',a),field('제목',text(n,'title')),field('내용',text(n,'body',1)),field('시간',text(n,'time')),file(n,'face','프로필 사진','nf'+i),file(n,'img','첨부 이미지','ni'+i));
  if(D.items.length>1){const x=el('button','','지우기');x.type='button';x.onclick=()=>{D.items.splice(i,1);t0=0;change();build()};const s=el('div','sbtns');s.append(x);d.append(s)}b.append(d)});
 if(D.items.length<MAX){const s=el('div','sbtns'),x=el('button','','+ 알림 추가');x.type='button';x.onclick=()=>{const p=D.items[D.items.length-1];D.items.push({app:p.app,title:p.title,body:'',time:'지금',face:p.face,img:''});t0=0;change();build()};s.append(x);b.append(s)}
 const r=el('input');r.type='range';r.min=0;r.max=100;r.value=D.see;r.oninput=()=>{D.see=+r.value;change()};
 const h=el('input');h.type='number';h.min=.5;h.max=20;h.step=.5;h.value=D.hold;h.oninput=()=>{D.hold=+h.value;change()};
 b.append(sel('유리','glass',[['clear','맑은 유리'],['light','밝은 유리'],['dark','어두운 유리']]),field('투명한 정도',r),sel('영상 크기','size',[['tall','세로 9:16'],['wide','가로 16:9'],['fit','알림 크기에 맞게']],1));
 if(D.size!=='fit')b.append(sel('알림 위치','pos',[['top','위 (배너)'],['mid','가운데'],['low','아래']]));
 if(D.items.length>1)b.append(sel('여러 개일 때','many',[['stack','차례로 쌓기'],['one','하나씩 바뀌기']]));
 b.append(sel('빠르기','spd',[['slow','느리게'],['mid','보통'],['fast','빠르게']]),field('머무는 시간(초)',h),chk('끝에 사라지기','out'),chk('그린스크린도 비치게','gsee'),sel('미리보기 배경','bg',[['wall','배경화면'],['check','투명'],['green','그린스크린']]));
 const th=()=>D.items.forEach((n,i)=>[['nf','face'],['ni','img']].forEach(q=>{const c=n[q[1]]&&$(q[0]+i)&&$(q[0]+i).closest('.upl');if(c){c.querySelector('.upl-th img').src=n[q[1]];c.querySelector('.upl-th span').hidden=true}}));setTimeout(th,150);setTimeout(th,600)}
build();

/* ── 저장 ── */
const say=t=>{$('nmsg').textContent=t},rest=()=>new Promise(r=>setTimeout(r,0));
function down(b,name,seen){const a=el('a');a.spvDone=seen;a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}
const lock=v=>{busy=v;['nMp4','nMov','nPng'].forEach(i=>$(i).disabled=v)};
$('nPng').onclick=async()=>{if(busy)return;await ready();const P=plan(true),c=el('canvas');draw(c,P,P.end-.01,4,false);c.toBlob(b=>b?down(b,'notification.png'):say('저장하지 못했어요.'),'image/png')};
$('nMp4').onclick=async()=>{if(busy)return;if(!window.VideoEncoder){say('이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어 주세요.');return}
 lock(true);let enc,bad;try{await ready();const P=plan(),c=el('canvas'),fps=30,n=Math.ceil(P.sec*fps);draw(c,P,0,P.px,true);
  const cfg={codec:'avc1.640033',width:c.width,height:c.height,bitrate:16e6,framerate:fps};if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw 0;
  const mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:c.width,height:c.height,frameRate:fps},fastStart:'in-memory'});enc=new VideoEncoder({output:(a,m)=>mux.addVideoChunk(a,m),error:e=>bad=e});enc.configure(cfg);
  for(let i=0;i<n;i++){if(bad)throw bad;draw(c,P,i/fps,P.px,true);const f=new VideoFrame(c,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});enc.encode(f,{keyFrame:i%60===0});f.close();if(i%5===0)say('영상 만드는 중... '+Math.round(i/n*100)+'%');do await rest();while(enc.encodeQueueSize>6&&!bad)}
  await enc.flush();if(bad)throw bad;mux.finalize();say('');down(new Blob([mux.target.buffer],{type:'video/mp4'}),'notification-green.mp4')}
 catch(e){say('영상을 만들지 못했어요. 다시 눌러 주세요.')}if(enc&&enc.state!=='closed')enc.close();lock(false)};
/* 투명 MOV 는 브라우저가 틀 수 없어서 만들기 전에 우리 창에서 미리 보여 줌 */
$('nMov').onclick=async()=>{if(busy)return;await ready();lock(true);const P=plan(),bx=el('div','npv'),cd=el('div','npv-c'),c=el('canvas'),info=el('p','','투명 배경 MOV · 약 '+P.sec.toFixed(1)+'초'),bar=el('div','sbtns'),no=el('button','','닫기'),ok=el('button','pri','저장');let run=true,s0=0;
 no.type=ok.type='button';c.style.background=CHECK;bar.append(no,ok);cd.append(el('b','','저장 미리보기'),c,info,bar);bx.append(cd);document.body.append(bx);
 const step=t=>{if(!run)return;s0=s0||t;draw(c,P,((t-s0)/1000)%(P.sec+.3),Math.min(P.px,1.6),false);requestAnimationFrame(step)};requestAnimationFrame(step);
 const close=()=>{run=false;bx.remove();lock(false)};no.onclick=close;
 ok.onclick=async()=>{run=false;ok.disabled=no.disabled=true;try{const k=el('canvas'),fps=30,n=Math.ceil(P.sec*fps);draw(k,P,0,P.px,false);const m=new ProResMov(k.width,k.height,fps),x=k.getContext('2d');
   for(let i=0;i<n;i++){draw(k,P,i/fps,P.px,false);m.add(x.getImageData(0,0,k.width,k.height).data);if(i%2===0){info.textContent='만드는 중... '+Math.round(i/n*100)+'%';await rest()}}
   down(m.finish(),'notification.mov',1);say('투명 MOV로 저장했어요.')}catch(e){say('저장하지 못했어요. 다시 눌러 주세요.')}close()}};
})();
