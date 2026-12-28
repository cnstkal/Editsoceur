/* 08 매치·채팅 목록 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,shade,tw,wrap,press,touch}=K,{c01,opt,lb,lp,lt,lu,seg,cut,push,ty,kb,ask,DIR,KT,tl,tm}=IG,{W,RD,WN,HT,GN,BL,PU,YL,GD,FG,dk,bgc,cd,ik,sb,LN,f2,bg,gr,V,F,hit,pr,seq,AP,tr,para,pm,q,ib,flame,app,vb,por,av,PP,pp,glass,btn,rb,BX,BRR,BI,BY0,acts,NX,nav,SM,stamp,card,deck,topb,sw,chk,rows,head,sheet,toast,tst,spin,cur,chip,chipw,detail,match,spark,EM,LK,BLR,likes,EX,explore,CL,list,MT,room,TR,me,GX,GY,edit,slid,disc,FT,PRC,tier,sub}=TD,D=(p,o)=>Object.assign({dk:1,parts:p},o),mix=(k,A,B)=>{const u=c01(k);if(u<1)A();if(u>0)G({a:K.ts(u)},B)},up=(k,A,B)=>{const u=k>.997?1:c01(k);if(u<1)A();if(u>0)G(K.go(u,852,'dy'),()=>clip(0,0,393,852,0,B))};
/* 채팅 목록: 한 모션. 고른 동작에 따라 이어 그림 */
V(8,'enter','채팅 목록',2.600,'새로운 매치, 대화 줄|매치 사진과 대화 줄이 차례로 나타남|빈 화면|채팅 목록',2,t=>{switch((K.O.opt||{})['jn_td-list-enter']){
case 'td-list-new-match':{list({ms:[4,1,5,3],nk:S(t,.8,.55,.65),bd:t>.9?3:2});break}
case 'td-list-new-msg':{const L=CL(),n=[6,T('이번 공연 같이 가요!'),T('지금'),1],k=S(t,.8,.5,1);if(k<=.001)return list();list({ls:[n].concat(L.filter(m=>m[0]!==6)),hs:{0:c01(k)},bd:3});break}
case 'td-list-open':{const x=opt('dir')==='x',n=opt('m')==='n',a=.7,k=x?1-S(t,a+.05,.45,1):S(t,a+.05,.45,1),P=x?0:pr(t,a);push(k,()=>list(n?{pm:[0,P]}:{pr:[0,P],rd:x}),()=>room(n?{u:1,m:[],pb:x?pr(t,a):0}:{pb:x?pr(t,a):0,m:MT().concat([[0,T('이번 주말에 그 전시 같이 볼래요?')]]).map((m,i)=>[m[0],m[1],x?1:S(t,a+.25+i*.06,.4,.85)])}));hit(x?37:n?158:200,x?85:n?214:384,t,a);break}
case 'td-list-unmatch':{const a=.6,b=1.400,c=2.500,s=100*S(t,a,.4,1);list({sx:[2,t>c+.1?0:s],hs:{2:1-E(t,c+.25,.35)}});ask(t,{ti:T('매치를 취소할까요?'),bd:T('대화가 사라지고 되돌릴 수 없어요.'),bs:[[T('취소'),''],[T('매치 취소'),'d']]},b+.12,c,1);touch(330-100*E(t,a,.35),544,IO(t,a-.1,a+.4,.1));hit(343,544,t,b);break}
default:{return list({ap:seq(t,.2,.07)});}}},K.one('jn_td-list-enter',['td-list-enter','td-list-new-match','td-list-new-msg','td-list-open','td-list-unmatch'],[{parts:[1.100,2.200]},
 {parts:[.7,2.100]},
 {parts:[.7,2.100]},
 {parts:[1.400,2.200],opts:[DIR('들어가기','나가기'),seg('m','누른 곳',[['','대화 줄'],['n','새 매치 (첫 대화)']])]},
 {parts:[.5,3.100]}]));
K.acts('jn_td-list-enter',[['td-list-enter','채팅 목록 등장'],['td-list-new-match','새 매치가 들어옴'],['td-list-new-msg','새 메시지가 위로 올라옴'],['td-list-open','대화방 들어가기'],['td-list-unmatch','밀어서 매치 취소']],{'td-list-enter':{dur:2.6,parts:[1.1,2.2],box:[393,852],spec:{"el":"새로운 매치, 대화 줄","steps":"매치 사진과 대화 줄이 차례로 나타남","enter":"빈 화면","hold":"","exit":"채팅 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'td-list-new-match':{dur:2.6,parts:[0.7,2.1],box:[393,852],spec:{"el":"새 사진, 빨간 점","steps":"맨 앞에 새 매치 사진이 커지며 들어오고 나머지가 옆으로 밀림","enter":"목록","hold":"","exit":"새 매치가 있는 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'td-list-new-msg':{dur:2.6,parts:[0.7,2.1],box:[393,852],spec:{"el":"대화 줄, 안 읽은 점","steps":"새 메시지가 온 사람이 맨 위로 올라옴","enter":"목록","hold":"","exit":"바뀐 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'td-list-open':{dur:2.6,parts:[1.4,2.2],box:[393,852],spec:{"el":"목록 줄, 대화방","steps":"줄이나 새 매치 사진을 누르면 대화방이 옆에서 들어옴 (나가기는 뒤로)","enter":"목록","hold":"","exit":"대화방"},rl:null,ond:0,poster:null,k:["dir:,x","m:,n","ly:,bg,ph,tx,ui"]},
'td-list-unmatch':{dur:3.6,parts:[0.5,3.1],box:[393,852],spec:{"el":"밀린 줄, 빨간 칸, 확인 창","steps":"줄을 왼쪽으로 밀어 매치 취소를 누르고 확인하면 대화가 사라짐","enter":"목록","hold":"","exit":"줄이 사라진 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();
