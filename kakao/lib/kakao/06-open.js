/* 06 오픈채팅 목록 (목록 말고는 사용자 요청으로 뺌) */
(function(){
const {O,clamp,lerp,E,S,IO,L,T,G,clip,rr,cir,line,grad,shade,txt,tw,press,touch}=K,{mid}=FID,A=KK,I=IG,{W,Z,KT,c01,opt,lb,lp,lt,lu,seg,V,F,DIR,push,ty,kb,tp,IOe,tl,tm,cut,pic,movie,sh,list,spin}=I,{ink}=PH,{YL,BD,DK,CY,PH0,ki,ib,US,nm,face,av,badge,chips,nav,TX,hd,top,sec,btn,toast,rad,sw,rows,menu,mb,mh,chat,comp,TK,GK,al,bgc,cbg,fil,sb,LN,card,bg,frow,friends,CL,CY0,CH,crow,FD,chats,OL,now,prof,CD,emo,atx,att,album,call,cbt,drawer,sfield,mark}=A;
const seq=(t,a,d)=>i=>K.en(S,t,a,i*(d||.05),.42,1);
/* 오픈채팅 목록: 한 모션. 고른 동작(jn_op)에 따라 이어 그림 */
V(6,'ka-open-home','오픈채팅 목록',2.800,'지금 탭, 내 오픈채팅방|지금 탭을 누르면 내 오픈채팅방 줄이 차례로 나타남|채팅 목록|오픈채팅 홈',2,t=>{switch(opt('jn_op')){
case 'open-scroll':{now({sc:K.roll(t,200*IOe(t,.6,1.500),180,215,0)});break}
default:{const a=.6;if(t<a)chats({nav:0});else now({nav:0,ap:seq(t,a)});nav(lerp(1,2,E(t,a,.14)),{p:{2:press(t,a-.13)}});tp(TX(2),799,t,a-.050);}}},{parts:[1.200,2.300],act:'jn_op',opts:[seg('jn_op','보여 줄 것',[['','목록 열기'],['open-scroll','스크롤']])],by:{
'open-scroll':{dur:3.200,parts:null,sp:'내 오픈채팅방 줄|손가락으로 밀면 목록이 부드럽게 올라가고 천천히 멈춤|목록 위쪽|목록 아래쪽'}}});
})();
