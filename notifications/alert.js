/* 알림 만들기(사용자 요청): 아이폰 화면·배경 없이 알림 카드만 크게. PNG(투명) · MP4(초록 배경) · MOV(투명).
   유리는 캔버스에 겹쳐 그림: 비치는 바탕 + 대각선 반사 + 안쪽 빛 번짐 + 밝은 테두리 + 바깥 그림자 */
(function(){
'use strict';
const $=i=>document.getElementById(i),KEY='editsoceur-notify-only-v2',GREEN='#00ff00',CW=374,GAP=8,MAX=8,PAD=26,PEEK=11;
/* 앱: [이름, 아이콘] */
const APPS={phone:['전화','icons/phone.png'],messages:['메시지','icons/messages.png'],kakao:['카카오톡','icons/kakao.png'],instagram:['Instagram','icons/instagram.png'],x:['X','icons/x.jpg'],telegram:['Telegram','icons/telegram.png'],gmail:['Gmail','icons/gmail.png'],youtube:['YouTube','icons/youtube.png'],naver:['네이버','icons/naver.png'],baemin:['배달의민족','icons/baemin.png'],coupang:['쿠팡','icons/coupang.png'],toss:['토스','icons/toss.png'],calendar:['캘린더','icons/calendar.png'],photos:['사진','icons/photos.png'],music:['음악','icons/music.png'],safari:['Safari','icons/safari.png']};
const first=()=>({items:[{app:'kakao',title:'홍길동',body:'지금 어디야?',time:'지금',face:'',img:''}],glass:'light',see:25,many:'stack',hold:2.5});
let D=first();try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.items&&s.items.length)D=Object.assign(first(),s)}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(D));$('msg').textContent=''}catch(e){$('msg').textContent='저장 공간이 부족해 새로고침하면 사진이 사라질 수 있어요.'}};
/* 빠르기·움직임은 저장 미리보기 창에서 고름 */
let V={spd:'mid',move:'both',fmt:'mp4'};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
const pics={};function pic(u){if(!u)return null;let i=pics[u];if(!i){i=pics[u]=new Image();i.onload=()=>show();i.src=u}return i.complete&&i.naturalWidth?i:null}
const ready=()=>Promise.all([400,600].map(w=>document.fonts.load(w+' 15px Pretendard','가A').catch(()=>{})).concat(D.items.flatMap(n=>[APPS[n.app][1],n.face,n.img]).filter(Boolean).map(u=>{pic(u);return pics[u].decode().catch(()=>{})})));
const font=(x,w,z)=>{x.font=w+' '+z+'px Pretendard,-apple-system,"Apple SD Gothic Neo",sans-serif'};

/* ── 카드 크기 ── */
const mc=el('canvas').getContext('2d');
function lay(n){font(mc,400,15);const w=CW-62-14-(n.img?48:0),out=[];
 String(n.body).split('\n').forEach(p=>{let l='';(p.match(/\s+|[^\s]+/g)||['']).forEach(q=>{if(mc.measureText(l+q).width<=w){l+=q;return}if(l.trim()&&mc.measureText(q).width<=w){out.push(l);l=q.trim()?q:'';return}for(const c of q){if(mc.measureText(l+c).width>w){out.push(l);l=''}l+=c}});out.push(l)});
 if(out.length>4){out.length=4;out[3]=out[3].replace(/.$/,'')+'…'}
 return{lines:out,h:Math.max(66,46+out.length*20)}}
/* ── 유리 ── */
function glass(x,w,h,px,green){const r=24,a=1-D.see/100,m=D.glass,solid=green,box=()=>{x.beginPath();x.roundRect(0,0,w,h,r)},lin=(x0,y0,x1,y1,s)=>{const g=x.createLinearGradient(x0,y0,x1,y1);s.forEach(q=>g.addColorStop(q[0],q[1]));return g};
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
function plan(){const L=D.items.map(lay),k={slow:1.5,mid:1,fast:.65}[V.spd],one=D.many==='one',hold=cl(+D.hold||2.5,.5,20),step=one?hold:.9*k,enter=V.move!=='out',exit=V.move!=='in';
 const at=L.map((_,i)=>enter?.3+i*step:one?i*step-10*(i===0):-10),end=(enter?at[at.length-1]:one?(L.length-1)*step:0)+hold+(enter&&!one?.3*k:0);
 const sum=L.reduce((a,l)=>a+l.h+GAP,0)-GAP,max=Math.max(...L.map(l=>l.h)),tall=one?max:D.many==='deck'?max+PEEK*Math.min(2,L.length-1):sum,W=CW+PAD*2,H=tall+PAD*2+4;
 return{L,k,one,enter,exit,at,end,sec:end+(exit?.45*k+.35:.2),W,H,px:1080/W}}
/* 장면 한 장. t=null 이면 다 나온 모습 */
function draw(cv,P,t,px,green){const w=Math.round(P.W*px/2)*2,h=Math.round(P.H*px/2)*2;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 const x=cv.getContext('2d',{willReadFrequently:true});x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);if(green){x.fillStyle=GREEN;x.fillRect(0,0,w,h)}
 const still=t==null,n=D.items.length,d=.5*P.k,now=still?P.end-.001:t,on=P.at.map(a=>still?1:spring(now-a,d)),leave=!still&&P.exit?cl((now-P.end)/(.42*P.k),0,1):0,deck=D.many==='deck';
 const list=[];
 for(let i=0;i<n;i++){if(!still&&now<=P.at[i])continue;const l=P.L[i];let y=0,s=1,dim=0,gone=leave;
  if(P.one){if(i<n-1){gone=still?1:cl((now-P.at[i+1])/(.35*P.k),0,1)}}
  else if(deck){let depth=0,front=l.h;for(let j=i+1;j<n;j++){depth+=Math.min(1,on[j]);if(on[j]>.02)front=lerp(front,P.L[j].h,Math.min(1,on[j]))}
   if(depth>=2.99)continue;s=1-.055*depth;y=front+PEEK*depth-l.h*s;if(depth<.001)y=0;dim=Math.min(.5,.2*depth);if(depth>2)gone=Math.max(gone,depth-2)}
  else for(let j=i+1;j<n;j++)y+=(P.L[j].h+GAP)*on[j];
  if(gone>=1)continue;
  const q=gone*gone,e=on[i],a=(still||!P.enter?1:cl((now-P.at[i])/(.2*P.k),0,1))*(1-gone);
  s*=(still?1:.78+.22*e)*(1-.18*q);if(s<.02||a<=0)continue;
  list.push({i,l,s,a,dim,x:(P.W-CW*s)/2,y:PAD+y-(still?0:(1-e)*(PAD+l.h*.35))-q*(PAD+30)})}
 const box=c=>{x.roundRect(c.x*px,c.y*px,CW*c.s*px,c.l.h*c.s*px,24*c.s*px)};
 list.forEach((c,k)=>{x.save();x.setTransform(1,0,0,1,0,0);
  /* 겹치기: 앞 알림 자리는 뒤 알림이 비쳐 보이지 않게 */
  if(deck&&!P.one)list.slice(k+1).forEach(f=>{if(f.a<.6)return;x.beginPath();x.rect(0,0,w,h);box(f);x.clip('evenodd')});
  x.setTransform(px*c.s,0,0,px*c.s,c.x*px,c.y*px);x.globalAlpha=c.a*(1-c.dim*.9);card(x,D.items[c.i],c.l,px*c.s,green);x.restore()})}
const lerp=(a,b,k)=>a+(b-a)*k;

/* ── 미리보기 ── */
const cv=$('cv');
function show(){if(!cv)return;const P=plan();draw(cv,P,null,Math.min(P.px,3),false);cv.style.background=D.glass==='clear'?'#aeb4bf':'none'}

/* ── 편집칸 ── */
const field=(name,i)=>{const l=el('label','',name);i.setAttribute('data-nokeep','');l.append(i);return l};
const change=()=>{keep();show();ready().then(show)};
function readImage(input,max,done){const f=input.files&&input.files[0];if(!f){done('');return}const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const m=Math.min(1,max/Math.max(im.width,im.height)),c=el('canvas');c.width=Math.round(im.width*m);c.height=Math.round(im.height*m);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);done(c.toDataURL('image/jpeg',.82))};im.src=u}
function sel(name,k,list){const s=el('select');list.forEach(o=>s.add(new Option(o[1],o[0])));s.value=D[k];s.onchange=()=>{D[k]=s.value;change();build()};return field(name,s)}
function text(o,k,area){const i=el(area?'textarea':'input');if(area)i.rows=2;i.value=o[k];i.oninput=()=>{o[k]=i.value;change()};return i}
function file(o,k,name,id){const l=el('label','',name),i=el('input');i.type='file';i.accept='image/*';i.id=id;i.addEventListener('change',()=>readImage(i,300,u=>{o[k]=u;change()}));l.append(i);return l}
function build(){const b=$('nform');b.innerHTML='';
 D.items.forEach((n,i)=>{const d=el('div','nbox');d.append(el('b','','알림 '+(i+1)));const a=el('select');Object.keys(APPS).forEach(k=>a.add(new Option(APPS[k][0],k)));a.value=n.app;a.onchange=()=>{n.app=a.value;change()};
  d.append(field('앱',a),field('제목',text(n,'title')),field('내용',text(n,'body',1)),field('시간',text(n,'time')),file(n,'face','프로필 사진','nf'+i),file(n,'img','첨부 이미지','ni'+i));
  if(D.items.length>1){const x=el('button','ghost','지우기');x.type='button';x.onclick=()=>{D.items.splice(i,1);change();build()};d.append(x)}b.append(d)});
 if(D.items.length<MAX){const x=el('button','ghost','+ 알림 추가');x.type='button';x.onclick=()=>{const p=D.items[D.items.length-1];D.items.push({app:p.app,title:p.title,body:'',time:'지금',face:p.face,img:''});change();build()};b.append(x)}
 const r=el('input');r.type='range';r.min=0;r.max=100;r.value=D.see;r.oninput=()=>{D.see=+r.value;change()};
 b.append(sel('유리','glass',[['light','밝은 유리'],['dark','어두운 유리'],['clear','맑은 유리']]),field('투명한 정도',r));
 if(D.items.length>1)b.append(sel('여러 개일 때','many',[['stack','차례로 쌓기'],['deck','뒤로 겹치기'],['one','하나씩 바뀌기']]));
 const h=el('input');h.type='number';h.min=.5;h.max=20;h.step=.5;h.value=D.hold;h.oninput=()=>{D.hold=+h.value;change()};
 b.append(field('머무는 시간(초)',h));
 const th=()=>D.items.forEach((n,i)=>[['nf','face'],['ni','img']].forEach(q=>{const c=n[q[1]]&&$(q[0]+i)&&$(q[0]+i).closest('.upl');if(c){c.querySelector('.upl-th img').src=n[q[1]];c.querySelector('.upl-th span').hidden=true}}));setTimeout(th,150);setTimeout(th,600)}

/* ── 저장 ── */
const say=t=>{$('msg').textContent=t},rest=()=>new Promise(r=>setTimeout(r,0));
function down(b,name){const a=el('a');a.spvDone=1;a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}
$('savePng').onclick=async()=>{await ready();const P=plan(),c=el('canvas');draw(c,P,null,P.px,false);c.toBlob(b=>{if(!b){say('저장하지 못했어요.');return}const a=el('a');a.href=URL.createObjectURL(b);a.download='notification.png';document.body.append(a);a.click();a.remove()},'image/png')};
async function mp4(P,info){if(!window.VideoEncoder)throw new Error('no');const c=el('canvas'),fps=30,n=Math.ceil(P.sec*fps);let enc,bad;draw(c,P,0,P.px,true);
 const cfg={codec:'avc1.640033',width:c.width,height:c.height,bitrate:14e6,framerate:fps};if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw new Error('cfg');
 const mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:c.width,height:c.height,frameRate:fps},fastStart:'in-memory'});enc=new VideoEncoder({output:(a,m)=>mux.addVideoChunk(a,m),error:e=>bad=e});enc.configure(cfg);
 try{for(let i=0;i<n;i++){if(bad)throw bad;draw(c,P,i/fps,P.px,true);const f=new VideoFrame(c,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});enc.encode(f,{keyFrame:i%60===0});f.close();if(i%5===0)info.textContent='만드는 중... '+Math.round(i/n*100)+'%';do await rest();while(enc.encodeQueueSize>6&&!bad)}
  await enc.flush();if(bad)throw bad;mux.finalize();return new Blob([mux.target.buffer],{type:'video/mp4'})}finally{if(enc.state!=='closed')enc.close()}}
async function mov(P,info){const k=el('canvas'),fps=30,n=Math.ceil(P.sec*fps);draw(k,P,0,P.px,false);const m=new ProResMov(k.width,k.height,fps),x=k.getContext('2d');
 for(let i=0;i<n;i++){draw(k,P,i/fps,P.px,false);m.add(x.getImageData(0,0,k.width,k.height).data);if(i%2===0){info.textContent='만드는 중... '+Math.round(i/n*100)+'%';await rest()}}return m.finish()}
/* 영상 저장: 미리보기에서 빠르기·움직임·파일 형식을 고른 뒤 저장 */
$('anim').onclick=async()=>{await ready();const bx=el('div','npv'),cd=el('div','npv-c'),c=el('canvas'),info=el('p'),all=[];let P,run=true,s0=0,busy=false;
 const note=()=>{P=plan();s0=0;info.textContent='약 '+P.sec.toFixed(1)+'초 · '+(V.fmt==='mp4'?'MP4 는 초록 배경(크로마키)':'MOV 는 투명 배경')};
 const group=(k,list)=>{const bar=el('div','npv-r');list.forEach(o=>{const b=el('button',V[k]===o[0]?'on':'',o[1]);b.type='button';b.onclick=()=>{V[k]=o[0];[...bar.children].forEach(q=>q.classList.toggle('on',q===b));note()};bar.append(b);all.push(b)});return bar};
 const no=el('button','','닫기'),ok=el('button','on','저장');no.type=ok.type='button';all.push(no,ok);const foot=el('div','npv-r');foot.append(no,ok);
 cd.append(el('b','','저장 미리보기'),c,info,group('spd',[['slow','느리게'],['mid','보통'],['fast','빠르게']]),group('move',[['in','등장만'],['both','등장·퇴장'],['out','퇴장만']]),group('fmt',[['mp4','MP4'],['mov','MOV']]),foot);bx.append(cd);document.body.append(bx);note();
 const step=t=>{if(!run)return;if(!busy){s0=s0||t;const green=V.fmt==='mp4';draw(c,P,((t-s0)/1000)%(P.sec+.4),Math.min(P.px,1.6),green)}requestAnimationFrame(step)};requestAnimationFrame(step);
 const close=()=>{run=false;bx.remove()};no.onclick=close;
 ok.onclick=async()=>{busy=true;all.forEach(b=>b.disabled=true);try{const blob=await(V.fmt==='mp4'?mp4(P,info):mov(P,info));down(blob,'notification.'+V.fmt);close()}
  catch(e){console.error(e);busy=false;all.forEach(b=>b.disabled=false);info.textContent='저장하지 못했어요. '+(V.fmt==='mp4'?'크롬에서 열거나 MOV 를 골라 주세요.':'다시 눌러 주세요.')}}};
$('reset').onclick=()=>{if(!confirm('바꾼 내용을 모두 처음으로 되돌릴까요?'))return;D=first();keep();build();change()};
build();show();ready().then(show);
})();
