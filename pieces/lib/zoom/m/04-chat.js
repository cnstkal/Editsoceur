/* 채팅 */
(function(){
const {S,E,G,T,rr,tw}=K,{W,H,V,c,c01,opt,seg,q,tl,av,nm,chat,log,msg,mh,pop,pr,typ,mouse,cut,BL}=ZM;
const B=()=>[{u:1,x:T('시안 초안 공유드려요'),im:'n2',n:T('어제')},{u:0,x:T('오 색감 좋네요!'),n:T('어제'),rx:'❤️'},{u:1,x:T('오늘 회의 전에 수정본 한 번 봐 주실 수 있나요?'),n:T('오전 7:08')}],X=367,CW=W-367;
/* 팀 채팅: 한 모션. 고른 동작에 따라 이어 그림 */
V(4,'recv','팀 채팅',3.600,'입력 중 표시·메시지|점 세 개 → 메시지가 올라옴|유지|페이드',2,t=>{switch((K.O.opt||{})['jn_zm-chat-recv']){
case 'zm-chat-send':{const s=T('확인했어요. 회의에서 바로 얘기해요'),d=t>2.050;chat({al:3,s:d?'':typ(s,t,.300,1.400),fo:1,cu:t,pp:pr(t,2)},[...B(),{u:0,x:s,k:S(t,2.080,.4,.9)}]);mouse(t,[[0,840,560],[2,W-42,H-34,1],[3,960,560]]);break}
case 'zm-chat-react':{const L=B(),i=2,hv=t>.700&&t<2.400;L[i].hv=hv;const e=opt('e','👍');if(t>1.500){L[i].rx=e;L[i].rk=S(t,1.500,.5,.6)}chat({al:3},L);const y=H-116-mh(L[i],CW)+8-10;if(hv)G({a:E(t,.700,.15)},()=>{K.shade(14,4,'rgba(20,28,45,.2)',()=>rr(W-266,y,246,40,10,c('pn')));['👏','👍','❤️'].forEach((r,j)=>tl(r,W-244+j*34,y+27,19,400,null,'center'));['react','reply','more'].forEach((k,j)=>q(k,W-140+j*38,y+20,19))});mouse(t,[[0,700,300],[.700,820,y+40],[1.400,W-240+['👏','👍','❤️'].indexOf(e)*34,y+24,1],[2.700,860,y-40]]);break}
case 'zm-chat-group':{const ch=opt('k2');chat({al:3,sel:ch?2:4,hn:T(ch?'디자인':'신제품 출시 준비'),hi:ch?'hash':'ppl',hs:T(ch?'멤버 12명 · 시안과 피드백':'멤버 4명'),ph:T(ch?'디자인':'신제품 출시 준비')+T('에게 메시지 보내기')},[[7,'일정표 정리했어요. 확인해 주세요'],[2,'개발 쪽은 문제없습니다'],[0,'감사합니다! 오늘 회의에서 확정할게요'],[1,'발표 자료에 새 화면도 넣어 뒀어요'],[7,'좋아요, 그럼 9시 반에 봬요']].map(([u,x],i)=>({u,x:T(x),n:T('오전 8:')+(41+i*3),k:S(t,.200+i*.550,.4,.9)})));break}
case 'zm-chat-unread':{return chat({al:3,un:Math.min(3,1+Math.floor(Math.max(0,t-.600)/.550)),uk:S(t,.500,.5,.6),ub:t>.500?4:null,nb:t>.500?Math.min(3,1+Math.floor(Math.max(0,t-.600)/.550)):0,nk:S(t,.500,.5,.6)},B());break}
default:{const k=opt('k'),a=S(t,1.500,.4,.9),m={u:1,n:T('오전 9:08'),k:a};if(k==='f')m.fl='홈화면_시안_v2.pdf';else if(k==='i')m.im='n7';else if(k==='m'){m.mt='@'+nm(0);m.x=m.mt+' '+T('발표 자료에 새 화면 넣어 뒀어요');m.at=1}else m.x=T('수정본 올렸어요! 확인 부탁드려요');chat({al:3,ty:E(t,.300,.2)*(1-E(t,1.400,.12)),tt:t},[...B(),{u:0,x:T('네, 바로 볼게요'),n:T('오전 7:20')},m]);}}},K.one('jn_zm-chat-recv',['zm-chat-recv','zm-chat-send','zm-chat-react','zm-chat-group','zm-chat-unread'],[{opts:[seg('k','종류',[['','글'],['i','사진'],['f','파일'],['m','멘션']])]},
 {mc:1},
 {mc:1,opts:[seg('e','반응',[['','👍'],['👏','👏'],['❤️','❤️']])]},
 K.ren({opts:[seg('k','방',[['','그룹'],['c','채널']])]},{"k":"k2"}),
 null]));
K.acts('jn_zm-chat-recv',[['zm-chat-recv','메시지 받기'],['zm-chat-send','메시지 보내기'],['zm-chat-react','메시지에 반응 달기'],['zm-chat-group','그룹·채널 대화 쌓이기'],['zm-chat-unread','목록에 안 읽은 메시지 오기']],{'zm-chat-recv':{dur:3.6,parts:null,box:[1240,790],spec:{"el":"입력 중 표시·메시지","steps":"점 세 개 → 메시지가 올라옴","enter":"유지","hold":"","exit":"페이드"},rl:null,ond:0,poster:null,k:["k:,i,f,m","th:,d"]},
'zm-chat-send':{dur:3.4,parts:null,box:[1240,790],spec:{"el":"입력칸·메시지","steps":"글자를 쓰고 보냄","enter":"메시지가 올라옴","hold":"","exit":"페이드"},rl:null,ond:0,poster:null,k:["th:,d","mc:,n"]},
'zm-chat-react':{dur:3,parts:null,box:[1240,790],spec:{"el":"빠른 단추·반응","steps":"단추가 나타나고 누름","enter":"반응이 튀어나옴","hold":"","exit":"페이드"},rl:null,ond:0,poster:null,k:["e:,👏,❤️","th:,d","mc:,n"]},
'zm-chat-group':{dur:4,parts:null,box:[1240,790],spec:{"el":"메시지","steps":"차례로 올라옴","enter":"유지","hold":"","exit":"페이드"},rl:null,ond:0,poster:null,k:["k2:,c","th:,d"]},
'zm-chat-unread':{dur:2.6,parts:null,box:[1240,790],spec:{"el":"대화 목록 배지","steps":"배지가 튀어나옴","enter":"유지","hold":"","exit":"페이드"},rl:null,ond:0,poster:null,k:["th:,d"]}});
})();
