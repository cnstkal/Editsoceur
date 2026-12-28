/* 07 친구의 친구·디스커버리 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,tw,wrap,touch}=K,{c01,opt,lb,lp,lt,lu,seg,push:nav,ty,IOe,kb,ask,DIR}=IG,{W,BK,MU,CD,C2,LN,RD,BL,GN,YL,KT,V,F,bg,hit,pr,seq,AP,tl,tm,tr,para,pm,q,ib,logo,pic,self,PW,PHH,dual,blur,btn,sw,rows,head,sheet,toast,tst,skel,spin,av,un,nm,cur,inp,EMJ,rm,app,mmss,PS,top,post,HP,HH,feed,capb,CY,cam,send,CM,det,cbar,prof,cell,CW,CH,cpos,mem,day,frow,frs,PN,NK,push}=BR;;
/* 지금 앱은 '친구의 친구'(공식 화면 기준). 예전 '디스커버리'는 옵션 */
const NMO=seg('nm','탭 이름',[['','친구의 친구'],['d','디스커버리 (예전)']]),TT=()=>opt('nm')==='d'?T('디스커버리'):null,WD=()=>[[3,'3분 늦음',T('도쿄, 일본'),5,2,T('비 오는 밤 산책'),21,[4,6]],[6,'제시간에',T('파리, 프랑스'),4,5,T('아침은 커피부터'),18,[1,7]],[5,'47분 늦음',T('부산 해운대구'),0,3,T('오늘은 많이 걷는 날'),9,[2,0]],[7,'제시간에',T('뉴욕, 미국'),2,6,T('일하는 척하는 중'),14,[3,5]]];
const fof=(t,o)=>{o=o||{};feed(Object.assign({ls:WD()},o,{top:Object.assign({at:1,t2:TT()},o.top)}));const s=o.sc||0};
/* 둘러보기: 한 모션. 고른 동작에 따라 이어 그림 */
V(7,'fof-tab','둘러보기',2.400,'내 친구, 친구의 친구|탭을 누르면 글자 색이 바뀌고 화면이 옆으로 밀리며 공개 게시물이 나타남|내 친구|친구의 친구',2,t=>{switch((K.O.opt||{})['jn_br-fof-tab']){
case 'br-fof-in':{return fof(t,{ap:seq(t,.2,.12)});break}
case 'br-fof-scroll':{const N=WD();feed({ls:N.concat(N,N,N,N,N),sc:Math.max(0,K.roll(t,HP*IOe(t,.5,1),HP,HP*20)),top:{at:1,t2:TT()}});touch(210,640-330*E(t,.45,.6),IO(t,.35,1.050,.12));break}
case 'br-fof-region':{const k=E(t,.95,.3),R=[T('전 세계'),T('서울'),T('도쿄'),T('파리'),T('뉴욕')];bg();head(TT()||T('친구의 친구'));let x=16;R.forEach((s,i)=>{const w=tw(s,15,700)+30,on=i===0?1-k:i===1?k:0;lu(()=>{rr(x,124,w,38,19,CD);if(on>0)G({a:on},()=>rr(x,124,w,38,19,W))});tm(s,x+w/2,148.500,15,700,on>.5?BK:W);if(i===1)hit(x+w/2,143,t,.85);x+=w+8});const g=(o,ap)=>{for(let i=0;i<9;i++)AP(ap,i,()=>dual((i*3+o)%8,(i+o)%8,16+(i%3)*122.300,178+Math.floor(i/3)*163,116.500,155,{r:30}))};if(k<1)G({a:1-k},()=>g(0));if(k>0)G({a:k},()=>g(4,seq(t,1,.05)));break}
case 'br-fof-react':{const a=.7,b=1.700,k=E(t,b+.050,.2);fof(t,{po:{0:{pe:pr(t,a),nrm:[0,3,S(t,a+.25,.45,.5)]}}});btn(254,166,88,36,k>.5?T('요청함'):T('추가'),{z:14,w:k<=.5,p:pr(t,b)});hit(160,721,t,a);hit(298,184,t,b);break}
case 'br-fof-profile':{const k=S(t,.65,.45,1);nav(k,()=>fof(t,{po:{0:{pn:pr(t,.55)}}}),()=>prof({u:3,fs:t>2?'r':'n',pf:pr(t,1.950),ap:seq(t,.85,.1)}));hit(80,184,t,.55);hit(149,387,t,1.950);break}
default:{const k=c01(S(t,.7,.42,1));bg();G(K.bk(k,393),()=>clip(0,112,393,740,0,()=>feed({top:{at:k,t2:TT()}})));G(K.go(k,393),()=>clip(0,112,393,740,0,()=>fof(t,{ap:seq(t,.75,.08)})));top({at:k,t2:TT()});hit(254,129,t,.62);}}},K.one('jn_br-fof-tab',['br-fof-tab','br-fof-in','br-fof-scroll','br-fof-region','br-fof-react','br-fof-profile'],[{parts:[1.300,2],opts:[NMO]},
 {parts:[1.400,2.200],opts:[NMO]},
 {opts:[NMO]},
 {opts:[NMO]},
 {opts:[NMO]},
 {parts:[1.400,2.400],opts:[NMO]}]));
K.acts('jn_br-fof-tab',[['br-fof-tab','탭 넘어가기'],['br-fof-in','공개 게시물 나타남'],['br-fof-scroll','공개 게시물 스크롤'],['br-fof-region','지역별 게시물'],['br-fof-react','반응하고 친구 추가'],['br-fof-profile','모르는 사람 프로필']],{'br-fof-tab':{dur:2.4,parts:[1.3,2],box:[393,852],spec:{"el":"내 친구, 친구의 친구","steps":"탭을 누르면 글자 색이 바뀌고 화면이 옆으로 밀리며 공개 게시물이 나타남","enter":"내 친구","hold":"","exit":"친구의 친구"},rl:null,ond:0,poster:null,k:["nm:,d","ly:,bg,ph,tx,ui"]},
'br-fof-in':{dur:2.6,parts:[1.4,2.2],box:[393,852],spec:{"el":"전 세계 게시물 카드","steps":"친구가 아닌 사람들의 비리얼이 위에서부터 나타남","enter":"빈 화면","hold":"","exit":"게시물 목록"},rl:null,ond:0,poster:null,k:["nm:,d","ly:,bg,ph,tx,ui"]},
'br-fof-scroll':{dur:3.2,parts:null,box:[393,852],spec:{"el":"게시물 카드","steps":"위로 밀면 다른 지역의 비리얼이 이어짐","enter":"첫 게시물","hold":"","exit":"다음 게시물"},rl:null,ond:0,poster:null,k:["nm:,d","ly:,bg,ph,tx,ui"]},
'br-fof-region':{dur:3,parts:null,box:[393,852],spec:{"el":"지역 단추, 사진 격자","steps":"지역을 고르면 그곳의 비리얼 격자로 바뀜","enter":"전 세계","hold":"","exit":"고른 지역"},rl:null,ond:0,poster:null,k:["nm:,d","ly:,bg,ph,tx,ui"]},
'br-fof-react':{dur:3,parts:null,box:[393,852],spec:{"el":"하트 대신 RealMoji, 추가 단추","steps":"공개 게시물에 RealMoji를 남기고 친구 추가를 누르면 요청함으로 바뀜","enter":"공개 게시물","hold":"","exit":"반응과 요청"},rl:null,ond:0,poster:null,k:["nm:,d","ly:,bg,ph,tx,ui"]},
'br-fof-profile':{dur:2.8,parts:[1.4,2.4],box:[393,852],spec:{"el":"게시물 이름, 프로필","steps":"이름을 누르면 프로필이 밀려 들어오고 친구 추가 단추가 보임","enter":"공개 게시물","hold":"","exit":"프로필"},rl:null,ond:0,poster:null,k:["nm:,d","ly:,bg,ph,tx,ui"]}});
})();
