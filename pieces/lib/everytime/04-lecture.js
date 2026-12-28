/* 04 강의 검색, 시간표에 추가, 강의 상세, 별점 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,roll,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm,sh}=IG,{q,ph,hit,pr,seq,AP,tr,up,push,ib,toast,hom,over}=FO,{W,RED,INK,SB,MD,LN,CY,YL,GY,V,F,logo,app,face,bg,line,card,head,num,nav,chips,btn,stars,para,SCH,FB,PS,row,CM,ch,cmt,bar,BL,CW,GX,HR,cell,grid,emo,splash,home,hcard,BD,boards,wbtn,list,post,write,tt,LC,lrow,add,lec,rate,RM,rcard,chats,DM,msg,mh,mw,room,note,meal,seat,bus,IT,shop,item,me,AL,ban,alarm}=EV,D=(p,o)=>Object.assign({parts:p},o);
/* 강의: 한 모션. 고른 동작에 따라 이어 그림 */
V(4,'search','강의',4.200,'검색칸, 키보드, 강의 줄, 별점, 경쟁률|과목 이름을 쓰면 결과가 한 줄씩 올라옴|수업 추가 화면|검색 결과',2,t=>{switch((K.O.opt||{})['jn_ev-lecture-search']){
case 'ev-lecture-add':{const a=.6,b=1.800,on=S(t,a,.35,1),k=S(t,b+.05,.5,.6),B=BL().filter((x,i)=>i!==1).concat([BL()[1]]);add({r:{0:{on,p:pr(t,b)}},gr:{b:B,k:i=>i===7?k:1,g:()=>{const g=(1-E(t,b,.15))*c01(on);if(g>0)G({a:g*(.75+.25*Math.sin(t*7))},()=>[[1,10,12],[3,9,10]].forEach(e=>lu(()=>rr(GX+e[0]*CW,125+(e[1]-9)*HR,CW,(e[2]-e[1])*HR,0,'rgba(40,40,40,.16)','#888',1.500))))}}});hit(150,480,t,a);hit(160,567,t,b);break}
case 'ev-lecture-detail':{const x=opt('dir')==='x',a=.7,k=x?1-S(t,a,.42,1):S(t,a,.42,1);push(k,()=>add({r:{0:{on:1,p1:x?0:pr(t,a)}}}),()=>lec({pb:x?pr(t,a):0,u:x?1:E(t,a+.25,.9)}));x?hit(29,81,t,a):hit(57,567,t,a);break}
case 'ev-lecture-review':{return lec({u:E(t,.4,1.200)});break}
default:{const y=ty(t,.7,T('영화'),7),a=y.end+.15,k=S(t,.2,.4,1)*(1-S(t,a+.35,.4,1)),L=LC();const o=t<a?{l:[[T('미시경제원론'),T('김도현'),T('월 11:00~13:00, 수 12:00~13:00 · 상110'),T('1학년 전공필수 3학점'),4,'20','0.7'],[T('한국문화유산의이해'),T('한소율'),T('수 11:00~12:00, 금 10:00~12:00 · 교404'),T('전체 교양선택 3학점'),3,'98','2.0']]}:{ap:seq(t,a,.07)};add(Object.assign({s:y.s,cu:k>.5?t:null,kb:k>.01,b:lerp(852,KT,k)},o));kb(k,y);}}},K.one('jn_ev-lecture-search',['ev-lecture-search','ev-lecture-add','ev-lecture-detail','ev-lecture-review'],[D([.3,3.300]),
 D([.5,2.900]),
 D([.6,2],{opts:[DIR('들어가기','나가기')]}),
 D([.4,2])]));
K.acts('jn_ev-lecture-search',[['ev-lecture-search','강의 검색 결과 등장'],['ev-lecture-add','검색해서 시간표에 추가'],['ev-lecture-detail','강의 상세 화면 전환'],['ev-lecture-review','강의평 별점']],{'ev-lecture-search':{dur:4.2,parts:[0.3,3.3],box:[393,852],spec:{"el":"검색칸, 키보드, 강의 줄, 별점, 경쟁률","steps":"과목 이름을 쓰면 결과가 한 줄씩 올라옴","enter":"수업 추가 화면","hold":"","exit":"검색 결과"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'ev-lecture-add':{dur:4,parts:[0.5,2.9],box:[393,852],spec:{"el":"강의 줄, 미리보기 칸, 시간표에 추가 단추, 새 블록","steps":"강의를 누르면 위 시간표에 자리가 회색으로 보이고, 추가를 누르면 색 블록이 그 자리에 들어감","enter":"검색 결과","hold":"","exit":"추가된 시간표"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'ev-lecture-detail':{dur:2.8,parts:[0.6,2],box:[393,852],spec:{"el":"강의 줄, 강의실 화면, 강의평","steps":"강의평을 누르면 강의실 화면이 옆에서 들어오고 별점 막대가 차오름 (나갈 때는 반대로)","enter":"강의 목록","hold":"","exit":"강의실"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'ev-lecture-review':{dur:2.6,parts:[0.4,2],box:[393,852],spec:{"el":"평균 별점, 별 다섯 개, 별점별 막대, 후기","steps":"숫자가 올라가고 별이 차례로 켜지며 막대가 차오름","enter":"빈 별","hold":"","exit":"강의평"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();
