/* 03 댓글·반응 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{hit,pr,seq,AP,push,over}=FO,{V,P,OR,q,player,cms,CM,sheet,mi,me,toast,hom,pic,cv,ti,ar,row}=SC,D=(p,o)=>Object.assign({parts:p},o),H=852-KT;
const fly=(t,a,e,x0)=>{for(let i=0;i<7;i++){const u=c01((t-a-i*.09)/1.500);if(u<=0||u>=1)continue;const x=(x0||264)+(i*17%40-20)+Math.sin(u*5+i)*10+(i%2?1:-1)*(14+i*7)*u;lt(()=>G({a:c01(u*8)*c01((1-u)*2.500),s:.5+.5*c01(u*7),x,y:700-340*u},()=>FID.mid(e,x,700-340*u,24+i*5%16,400,'#fff')))}};SC.fly=fly;
V(3,'write','댓글 쓰기',6.200,'키보드, 입력칸, 새 댓글|글자가 찍히고 보내면 맨 위에 새 댓글이 생김|댓글 화면|댓글이 올라간 화면',2,t=>{const s=T('드롭에서 소름 돋았어'),y=ty(t,1.100,s,9),e=y.end+.5,c=Math.min(e,4.600),k=t<c?S(t,.55,.42,1):1-S(t,c+.1,.42,1),sent=t>c+.05,C=CM();if(sent)C.unshift(['me','0:15',s,'just now','',0,S(t,c+.1,.45,.9)]);cms({t,C,n:sent?21:20,kb:k>.01&&!K.O.nokb?H*c01(k):0,tx:sent||t<1.100?'':y.s||'',cu:k>.8&&!sent?t:null,p:pr(t,c)});kb(k,y);hit(170,789,t,.5);hit(355,K.kby(KT-33,H),t,c)},D([.6,5.200],{rlx:1}));
/* 댓글·반응: 한 모션. 고른 동작에 따라 이어 그림 */
V(3,'react','댓글·반응',3,'이모지 단추, 떠오르는 이모지, 파형 위 내 사진|이모지가 여러 개 떠오르고 파형에 내 표시가 붙음|플레이어|반응 남긴 뒤',2,t=>{switch((K.O.opt||{})['jn_sc-comment-react']){
case 'sc-comment-rain':{const L=[['a2',T('이 부분 진짜 미쳤다')],['a4',T('드롭 들어올 때 소름')],['a5',T('볼륨 올려야 해')],['a7',T('하루 종일 반복 중')]];player({i:3,s:16+t,bub:L.map((e,i)=>[e[0],e[1],IO(t,.4+i*1.600,1.850+i*1.600,.22)])});fly(t,2.300,'🔥',264);break}
case 'sc-comment-open':{const a=.6,k=S(t,a+.03,.45,1);player({s:20+t});if(k>.002)G({dy:(1-c01(k))*852},()=>cms({t,ap:seq(t,a+.15,.07)}));hit(122,790,t,a);break}
case 'sc-comment-reply':{const C=CM(),u=S(t,.7,.5,.9);C.splice(1,0,[0,null,T('와 바로 알아봐 주셨네요!'),'just now','',1,u]);cms({t,C,n:t>.7?21:20});break}
case 'sc-comment-like':{const a=.6;cms({t,lk:0,lv:E(t,a,.35)});hit(364,244,t,a);break}
case 'sc-comment-jump':{const a=.6,k=S(t,a+.35,.45,1);player({s:t<a+.3?20:29+(t-a-.3),bub:[['a4','🔥🔥🔥',IO(t,a+.8,3.100,.25)]]});if(k<.998)G({dy:c01(k)*852},()=>cms({t,at:1,ak:pr(t,a)}));hit(136,309,t,a);break}
case 'sc-comment-share':{const a=.5,b=1.500,k=S(t,a+.03,.42,1)*(1-S(t,b+.1,.35,1));player({s:20+t,ps:pr(t,a)});sheet(k,330,y=>{cv(0,20,y+22,48,4);tl(ti(0),80,y+43,15.500,600,P.tx());tl(ar(0),80,y+62,13.500,400,P.sb());lb(()=>rr(0,y+84,393,1,0,P.ln()));tl('Message',20,y+112,14,600,P.sb());[3,1,4].forEach((i,j)=>{SC.av(i,48+j*80,y+154,56);tm(SC.an(i),48+j*80,y+200,12,400,P.tx())});tl('Share to',20,y+236,14,600,P.sb());mi('link','Copy link',y+250,{p:pr(t,b)})});hit(256,790,t,a);hit(110,797,t,b);break}
case 'sc-comment-menu':{const a=.5;player({s:20+t});sheet(S(t,a+.03,.42,1),540,y=>{cv(0,20,y+22,48,4);tl(ti(0),80,y+43,15.500,600,P.tx());tl(ar(0),80,y+62,13.500,400,P.sb());lb(()=>rr(0,y+84,393,1,0,P.ln()));[['heart','Like'],['plnext','Play next'],['queue','Play last'],['pladd','Add to playlist'],['dl','Download'],['user','Go to artist profile'],['rep','Repost on SoundCloud'],['share','Share']].forEach((e,i)=>mi(e[0],e[1],y+92+i*51))});hit(359,790,t,a);break}
default:{const a=.6,j=+opt('e')||0,e=['🔥','🤯','❤️'][j],s=26+t;player({s,rx:{[j]:pr(t,a)},add:[['me','me',(26+a)/SCP[1][0],S(t,a+.05,.4,.6)]],bub:[['me',e,IO(t,a+.25,2.700,.25)]],top:()=>fly(t,a,e,264+j*42)});hit(264+j*42,722,t,a);}}},K.one('jn_sc-comment-react',['sc-comment-react','sc-comment-rain','sc-comment-open','sc-comment-reply','sc-comment-like','sc-comment-jump','sc-comment-share','sc-comment-menu'],[D([.6,2.400],{opts:[seg('e','이모지',[['','🔥'],['1','🤯'],['2','❤️']])]}),
 D([.4,6.500]),
 D([.6,1.700]),
 D([.7,2.100]),
 D([.6,1.400]),
 D([.6,2.500]),
 D([.5,2.100]),
 D([.5,1.600])]));
K.acts('jn_sc-comment-react',[['sc-comment-react','이모지 반응 보내기'],['sc-comment-rain','댓글이 계속 뜨는 재생'],['sc-comment-open','댓글 화면 열기'],['sc-comment-reply','답글 달리기'],['sc-comment-like','댓글 좋아요'],['sc-comment-jump','댓글 시간 눌러 이동'],['sc-comment-share','공유 판'],['sc-comment-menu','더 보기 메뉴']],{'sc-comment-react':{dur:3,parts:[0.6,2.4],box:[393,852],spec:{"el":"이모지 단추, 떠오르는 이모지, 파형 위 내 사진","steps":"이모지가 여러 개 떠오르고 파형에 내 표시가 붙음","enter":"플레이어","hold":"","exit":"반응 남긴 뒤"},rl:null,ond:0,poster:null,k:["e:,1,2","ly:,bg,ph,tx,ui"]},
'sc-comment-rain':{dur:7,parts:[0.4,6.5],box:[393,852],spec:{"el":"댓글 말풍선, 파형","steps":"재생 위치에 맞춰 댓글이 하나씩 뜸","enter":"재생 시작","hold":"","exit":"재생 중"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-comment-open':{dur:2.6,parts:[0.6,1.7],box:[393,852],spec:{"el":"댓글 줄, 시간 표시, 답글","steps":"아래에서 올라오고 댓글이 차례로 나옴","enter":"플레이어","hold":"","exit":"댓글 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-comment-reply':{dur:2.8,parts:[0.7,2.1],box:[393,852],spec:{"el":"댓글 아래 답글","steps":"답글이 안쪽으로 들어가며 펼쳐짐","enter":"댓글 화면","hold":"","exit":"답글이 달린 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-comment-like':{dur:2,parts:[0.6,1.4],box:[393,852],spec:{"el":"하트, 숫자","steps":"하트가 톡 커지며 주황이 됨","enter":"댓글 화면","hold":"","exit":"좋아요 누른 댓글"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-comment-jump':{dur:3.2,parts:[0.6,2.5],box:[393,852],spec:{"el":"파란 시간 표시, 플레이어","steps":"시간을 누르면 그 위치부터 재생","enter":"댓글 화면","hold":"","exit":"그 위치의 플레이어"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-comment-share':{dur:2.6,parts:[0.5,2.1],box:[393,852],spec:{"el":"친구, 링크 복사","steps":"판이 올라오고 링크를 복사함","enter":"플레이어","hold":"","exit":"링크 복사됨"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-comment-menu':{dur:2.4,parts:[0.5,1.6],box:[393,852],spec:{"el":"트랙 메뉴","steps":"판이 아래에서 올라옴","enter":"플레이어","hold":"","exit":"메뉴"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();
