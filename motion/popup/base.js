/* 시스템 팝업 공통: 어디서나 부를 수 있는 팝업 창·막·글자 입력 부품 (keys/b.js 의 처음 팝업 17개 다음에 불러옴) */
(function(){
const {O,clamp,lerp,E,S,IO,L,T,G,clip,rr,cir,txt,tw,wrap,touch,press}=K,{mid}=FID,{plate,ink,sub}=PH,W='#fff',BL='#0a84ff',RD='#ff3b30',GR='#34c759',Z=[393,852],c01=v=>clamp(v,0,1);
K.FOLD=['','01_Alerts','02_Permissions','03_Appear_Dismiss','04_Errors_Confirm','05_Input_Select','06_Action_Sheet','07_Toast','08_File_Screen'];
const opt=(k,d)=>(O.opt||{})[k]||d||'',seg=(k,n,l)=>({k,n,type:'seg',v:'',l});
const PL=seg('pl','저장할 레이어',[['','전체'],['p','창 배경만'],['t','글자·버튼만']]),DM=seg('dm','뒤쪽 화면',[['','투명'],['d','어두운 막 포함'],['x','어두운 막만']]);
const F=(f,id,name,box,dur,sp,rl,draw,o)=>{o=o||{};sp=sp.split('|');K.D(f,K.clips.length+1,id,name,box,dur,[sp[0],sp[1],sp[2],'',sp[3]].join('|'),draw,o);const c=K.clips[K.clips.length-1];c.rl=rl;c.src='';c.parts=o.parts||null;c.ond=0;c.opts=(o.opts||[]).concat(o.pl?[PL]:[],o.dm===0?[]:[DM])};
/* 뒤쪽 어두운 막. d 0~1. '막만'이면 false 를 돌려줘 나머지를 그리지 않게 함 */
const dimm=d=>{const m=opt('dm');if(m&&d>0)rr(0,0,393,852,55,`rgba(0,0,0,${.3*c01(d)})`);return m!=='x'};
const fit=(s,z,w,b)=>{while(tw(s,z,b)>w&&z>9)z-=.5;return z},cut=(s,w,z,b)=>{if(tw(s,z,b)<=w)return s;let a=Array.from(s);while(a.length>1&&tw(a.join('')+'…',z,b)>w)a.pop();return a.join('')+'…'};
/* 팝업 창. o: ti 제목, bd 설명, bs [[버튼,'p'파랑/'d'빨강/'']], cy 가운데 높이, mb 설명이 보이는 높이(넘으면 sc 만큼 스크롤), eh·ex 안에 넣을 그림, pr [버튼,눌림], off 흐린 버튼, er 오류 글 */
const dlg=(k,o)=>{const w=300,x=46.500,cy=o.cy||426,tl=wrap(o.ti,w-48,17.500,600),bl=o.bd?wrap(o.bd,w-48,15.500):[],bs=o.bs,B0=bl.length*20.500,bh=Math.min(B0,o.mb||1e9),eh=o.eh||0,col=bs.length>2||bs.some(q=>tw(q[0],16.500,600)>112),top=30+tl.length*23+(bl.length?bh+6:0),bt=top+eh+12,h=bt+(col?bs.length*56-8:48)+15,y=cy-h/2,m=opt('pl'),pos=i=>col||bs.length<2?[x+15,y+bt+i*56,w-30]:[x+15+i*((w-38)/2+8),y+bt,(w-38)/2];
  const body=()=>{tl.forEach((s,i)=>txt(s,x+24,y+38+i*23,17.500,600,ink()));if(bl.length){const Y=y+38+tl.length*23+3,f=()=>bl.forEach((s,i)=>txt(s,x+24,Y+i*20.500-(o.sc||0),15.500,400,O.dark?'rgba(255,255,255,.75)':'rgba(0,0,0,.72)'));if(B0>bh+1){clip(x,Y-17,w,bh+4,0,f);const q=bh/B0;G({a:o.sa==null?1:o.sa},()=>rr(x+w-9,Y-14+(bh-6)*(o.sc||0)/B0,3,(bh-6)*q,1.500,O.dark?'rgba(255,255,255,.4)':'rgba(0,0,0,.3)'))}else f()}if(o.ex)o.ex(x+15,y+top+6,w-30,eh);
    bs.forEach((q,i)=>{const p=pos(i),s=o.pr&&o.pr[0]===i?c01(o.pr[1]):0,d=q[1]==='p',of=o.off===i;G({s:1+.025*s,x:p[0]+p[2]/2,y:p[1]+24},()=>{rr(p[0],p[1],p[2],48,24,d&&!of?BL:O.dark?'rgba(255,255,255,.14)':'rgba(120,120,128,.17)');if(s)G({a:s*.22},()=>rr(p[0],p[1],p[2],48,24,d?W:'#000'));mid(q[0],p[0]+p[2]/2,p[1]+30,fit(q[0],16.500,p[2]-22,600),600,of?(O.dark?'rgba(255,255,255,.3)':'rgba(0,0,0,.28)'):d?W:q[1]==='d'?RD:ink())})})};
  if(k>.002)G({a:c01(k*1.700)*(o.a==null?1:o.a),s:o.s||lerp(1.140,1,k),x:196.500+(o.dx||0),y:cy,dx:o.dx||0},()=>{if(m!=='t')plate(x,y,w,h,36,{op:o.op,fn:m==='p'?()=>{}:body});else body()});return{x,y,h,at:i=>{const p=pos(i);return[p[0]+p[2]/2,p[1]+24]}}};
/* 등장 → 유지 → (버튼 누름) → 퇴장. a,b 나타나고 사라지는 시각, n 누를 버튼(-1 없음) */
const run=(t,o,a,b,n)=>{const q=E(t,b,.22),k=S(t,a,.36,.92),g=dlg(k,Object.assign({a:1-q,s:q>0?1-.03*q:null,pr:n>=0?[n,press(t,b-.3)]:null},o));if(n>=0){const p=g.at(n);touch(p[0],p[1],IO(t,b-.5,b-.050,.14))}return g};
/* 글자 치기: k 0~1 만큼 친 글 */
const typed=(s,k)=>{const a=KY.strokes(s);return KY.comp(a.slice(0,Math.round(a.length*c01(k))))},hits=(s,t,a,d)=>{const q=KY.strokes(s),n=q.length,i=Math.floor((t-a)/d*n),h={};if(i>=0&&i<n)h[q[i]===' '?'space':q[i].toLowerCase()]=1-c01(((t-a)/d*n-i)*1.200);return h};
const kbd=(k,o)=>{if(k>.01)G({dy:(1-c01(k))*350},()=>KY.kb(852-KY.KH,o||{}))},caret=(x,y,h,t)=>{if((t*1.900)%2<1.250)rr(x,y,2,h,1,BL)};
const spin=(x,y,r,t,c)=>{const g=K.c(),n=Math.floor(t*10)%8;for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2;g.beginPath();g.moveTo(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);g.globalAlpha=1;g.strokeStyle=(c||(O.dark?'rgba(235,235,245,':'rgba(60,60,67,'))+(.85*(1-((n-i+8)%8)/9))+')';g.lineWidth=r*.2;g.lineCap='round';g.stroke()}};
const cb=(x,y,n,o)=>n==='x'||n==='check'?MP.rbt(x,y,n,o||{}):SF.cbt(n,x,y,o||{}),sheet=(y,f)=>MP.sheet(y,f),row=(x,y,w,l,r,o)=>{o=o||{};txt(l,x+18,y+31,16.500,500,o.c||ink());if(r)K.txt(r,x+w-18-tw(r,16,400)-(o.ch?16:0),y+31,16,400,sub());if(o.ch)K.ic('chev',x+w-20,y+25,12,sub(),2.200)};
window.PO={W,BL,RD,GR,Z,c01,opt,seg,F,dimm,dlg,run,fit,cut,typed,hits,kbd,caret,spin,cb,sheet,row,CN:()=>L('취소','Cancel'),OK:()=>L('확인','OK'),APP:()=>L('내 앱','My App')};
})();
