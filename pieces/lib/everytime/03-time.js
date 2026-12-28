/* 03 시간표 진입, 강의 블록 추가·이동·겹침·색, 학점계산기 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,roll,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm,sh}=IG,{q,ph,hit,pr,seq,AP,tr,up,push,ib,toast,hom,over}=FO,{W,RED,INK,SB,MD,LN,CY,YL,GY,V,F,logo,app,face,bg,line,card,head,num,nav,chips,btn,stars,para,SCH,FB,PS,row,CM,ch,cmt,bar,BL,CW,GX,HR,cell,grid,emo,splash,home,hcard,BD,boards,wbtn,list,post,write,tt,LC,lrow,add,lec,rate,RM,rcard,chats,DM,msg,mh,mw,room,note,meal,seat,bus,IT,shop,item,me,AL,ban,alarm}=EV,D=(p,o)=>Object.assign({parts:p},o);
/* 시간표: 한 모션. 고른 동작에 따라 이어 그림 */
V(3,'open','시간표',2.800,'학기, 시간표 이름, 격자, 색 블록|격자가 먼저 자리를 잡고 강의 블록이 하나씩 톡톡 채워짐|빈 화면|시간표 탭',3,t=>{switch((K.O.opt||{})['jn_ev-time-open']){
case 'ev-time-add':{const a=.7,b=3,k=S(t,a,.5,.6);tt({cr:t>a+.05?'17':'14',k:i=>i===b?k:1});break}
case 'ev-time-move':{const a=.6,l=S(t,a,.25,.9)*(1-S(t,2.250,.25,.9)),u=E(t,1.050,.95),i=7;const e=u<1?u*u*(3-2*u):1;tt({sk:{[i]:{top:l>.01||u>0,dx:-CW*2*e,dy:-HR*1*e,lift:l,s:1+.06*l}}});touch(GX+4.500*CW-CW*2*e,137+7.500*HR-HR*e,IO(t,a-.15,2.250,.15));break}
case 'ev-time-overlap':{const a=.7,k=S(t,a,.45,.75),u=c01(k),B=BL();B.push([T('마케팅원론'),T('경305'),8,[[3,11,14]]]);tt({b:B,cr:t>a?'20':'17',k:i=>i===8?k:1,sk:{4:{w:1-.5*u,ov:u>.5},8:{w:.5,dx:CW*1,ov:u>.5}}});break}
case 'ev-time-color':{const a=.5,b=1.500,k=S(t,a,.4,1)*(1-S(t,b+.35,.35,1)),n=t>b?8:0;tt({sk:{0:{c:n,s:1+.05*Math.max(0,1-Math.abs((t-b-.75)/.2))}}});sh(k,620,y=>{lb(()=>rr(26,y+26,26,6,3,EA.COL[n]));tl(T('미시경제원론'),26,y+62,18,700,INK);tl(T('월 11:00~13:00, 수 12:00~13:00 (상110)'),26,y+86,13.500,400,'#666');EA.COL.slice(0,10).forEach((c,i)=>{const x=26+i%6*58,Y=y+106+Math.floor(i/6)*56,on=i===n;lu(()=>G({s:1-.1*(i===8?pr(t,b):0),x:x+22,y:Y+22},()=>{if(on)rr(x-3.500,Y-3.500,51,51,14,W,INK,2);rr(x,Y,44,44,11,c)}))})},{r:16});hit(GX+CW/2,300,t,a);hit(164,620+184,t,b);break}
case 'ev-time-gpa':{const u=E(t,.5,1.300);tt({g1:(3.82*u).toFixed(2),g2:String(Math.round(19*u))});break}
default:{const a=.25;tt({ap:seq(t,a,.08),k:i=>S(t,a+.2+i*.08,.4,.72)});}}},K.one('jn_ev-time-open',['ev-time-open','ev-time-add','ev-time-move','ev-time-overlap','ev-time-color','ev-time-gpa'],[D([1.500,2.300]),
 D([.7,1.800]),
 D([.6,2.800]),
 D([.7,1.800]),
 D([.5,2.200]),
 D([.4,2.100])]));
K.acts('jn_ev-time-open',[['ev-time-open','시간표 진입'],['ev-time-add','강의 블록 추가'],['ev-time-move','강의 블록 이동'],['ev-time-overlap','시간이 겹치는 강의'],['ev-time-color','강의 색 바꾸기'],['ev-time-gpa','학점계산기']],{'ev-time-open':{dur:2.8,parts:[1.5,2.3],box:[393,852],spec:{"el":"학기, 시간표 이름, 격자, 색 블록","steps":"격자가 먼저 자리를 잡고 강의 블록이 하나씩 톡톡 채워짐","enter":"빈 화면","hold":"","exit":"시간표 탭"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'ev-time-add':{dur:2.6,parts:[0.7,1.8],box:[393,852],spec:{"el":"강의 블록, 학점 수","steps":"새 강의가 시간표 안에 튀어나와 자리를 잡고 학점이 올라감","enter":"강의 하나가 빠진 시간표","hold":"","exit":"강의가 더해진 시간표"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'ev-time-move':{dur:3.4,parts:[0.6,2.8],box:[393,852],spec:{"el":"강의 블록, 손가락, 새 시간","steps":"길게 누르면 블록이 떠오르고, 끌어서 놓으면 새 요일·시간에 딱 붙음","enter":"원래 시간","hold":"","exit":"바뀐 시간"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'ev-time-overlap':{dur:2.6,parts:[0.7,1.8],box:[393,852],spec:{"el":"겹친 두 블록, 빨간 테두리","steps":"겹치는 강의가 들어오면 두 블록이 반씩 나뉘고 빨간 테두리가 나타남","enter":"한 강의","hold":"","exit":"겹친 두 강의"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'ev-time-color':{dur:3,parts:[0.5,2.2],box:[393,852],spec:{"el":"강의 정보 판, 색 칸, 블록","steps":"블록을 누르면 판이 올라오고 색을 고르면 블록 색이 바로 바뀜","enter":"원래 색","hold":"","exit":"바뀐 색"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'ev-time-gpa':{dur:2.8,parts:[0.4,2.1],box:[393,852],spec:{"el":"평균 학점, 취득 학점","steps":"숫자가 0에서 차오르며 멈춤","enter":"0","hold":"","exit":"평균 학점과 취득 학점"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();
