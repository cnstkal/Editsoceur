/* 수신 화면(연결 중·통화 중·수신 거절). 사용자 요청: 세로·가로 모두 세로 디자인, 배경은 초록.
   영상으로 저장하면 '연결 중'은 전화 받기 모션(calls/a.js 의 answer)으로 통화 중이 됨. */
(function(){
const {O,clamp,lerp,E,S,IO,L,T,G,slot,cover,rr,grad,clip,touch,press}=K,{W,GR,RD,SB,BX,R1,R2,head,cb,grid6,mid,hang,call,vm,bub,mm,sec0}=Object.assign({},FID,DI,PH);
/* 통화 화면의 배경색(이 페이지의 모든 통화 화면) */
window.CALL_BG=['#465b55','#2d453f'];
const wide=()=>O.opt.ar==='w',width=()=>wide()?1515:393,vid=()=>O.opt.mc!=='n';
const AR={k:'ar',n:'화면 비율',type:'seg',v:'p',l:[['p','세로'],['w','16:9 가로']]},TY={k:'ty',n:'상단 문구 위치',type:'range',v:0,min:-80,max:230,step:2};
const AN={k:'an',n:'영상 모션',type:'seg',v:'y',l:[['y','연결 중 → 통화 중'],['n','연결 중 그대로']]};
const secs=()=>Math.max(1,Math.min(120,Math.round(+O.opt.sec)||10));
const name=()=>T('성화');
/* 가로는 세로 디자인을 키워서 가운데에 놓음: 세로의 (196.5,py) 가 가로의 (757.5,y) */
const at=(y,py,fn)=>{if(!wide())return fn();const c=K.c();c.save();c.translate(757.5,y);c.scale(1.65,1.65);c.translate(-196.5,-py);fn();c.restore()};
const top=fn=>G({dy:+O.opt.ty||0},()=>at(125,133,fn)),bottom=fn=>at(470,R1,fn);
const screen=fn=>{const w=width();clip(0,0,w,852,K.square?0:40,()=>{const im=slot('callbg','배경 사진');if(im){cover(im,0,0,w,852);rr(-2,-2,w+4,856,0,'rgba(0,0,0,.25)')}else rr(-2,-2,w+4,856,0,grad(0,0,0,852,CALL_BG));fn()})};
const keys=(o)=>bottom(()=>grid6({},{},o));
const make=(no,id,nm,opts,plan,draw)=>{D(1,no,id,nm,[393,852],4,nm,draw);const c=K.clips[K.clips.length-1];Object.defineProperty(c,'box',{get:()=>[width(),852]});c.opts=opts;c.plan=plan;c.own=1};
const D=(f,no,id,nm,box,dur,n,draw)=>K.D(f,no,id,nm,box,dur,'||||',draw,{own:1});
/* 연결 중 */
const answer=(t,a)=>{const k=S(t,a,.6,.84),q=clamp(k,0,1),on=E(t,a+.9,.2);
  top(()=>head(q<.5?'휴대전화':on>.5?mm(t-a-.9):'연결 중...',name(),{z:lerp(38,33,q)}));
  bottom(()=>{G({a:1-clamp(q*3,0,1)},()=>[[bub,'메시지'],[vm,'음성 사서함']].forEach((r,i)=>cb(r[0],BX[i*2],R1-6,{d:56,z:36,l:r[1]})));const x=lerp(BX[0],BX[1],k);
    G({a:1-clamp(q*2.5,0,1)},()=>{mid('거절',x,R2+57,15,500,W);cb(call,BX[2],R2,{f:GR,p:press(t,a-.15),l:'응답',s:1-.3*q})});
    grid6({},{},{k:S(t,a+.1,.55,.8),skip:['end']});cb(hang,x,R2,{f:RD,z:38});G({a:clamp(q*2-1,0,1)},()=>mid('종료',x,R2+57,15,500,W));touch(BX[2],R2,IO(t,a-.35,a+.05,.15))})};
make(901,'sushin-wait','연결 중',[AR,AN,TY],()=>O.opt.an==='n'?secs():1.9+secs(),t=>screen(()=>{if(vid()&&O.opt.an!=='n')return answer(t,1);top(()=>head('연결 중...',name()));keys({off:['ft']})}));
make(902,'sushin-talk','통화 중',[AR,TY],()=>secs(),t=>screen(()=>{const base=sec0(T('00:00'));top(()=>head(mm(base+(vid()?Math.floor(t):0)),name()));keys({})}));
make(903,'sushin-reject','수신 거절',[AR,TY],()=>3,t=>screen(()=>{top(()=>head(T('통화 종료'),name()));keys({off:['ft'],a:.4})}));
})();
