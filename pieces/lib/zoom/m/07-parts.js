/* 교체용 부품: 배경 없이 하나씩 */
(function(){
const {S,E,G,T,rr,cir,tw}=K,{F,c,c01,opt,seg,q,logo,tl,av,nm,tile,bar,btn,bdg,pr,call,banner,msg,mh,sim,BL,RD,LG,GN,OR}=ZM,U=seg('u','사람',[['','한소라'],['2','김도윤'],['5','최레나'],['7','윤보리'],['0','나']]);
/* 교체용 부품: 한 모션. 고른 동작에 따라 이어 그림 */
F('logo','교체용 부품',[520,220],2.200,'로고|튀어나옴',t=>{switch((K.O.opt||{})['jn_zm-asset-logo']){
case 'zm-asset-toast':{const k=S(t,.150,.4,.9)*(1-E(t,2.250,.25));G({dx:60*(1-k),a:c01(k*1.300)},()=>banner(25,25));break}
case 'zm-asset-tile':{const k=S(t,.100,.45,.85),u=+opt('u','1'),m=opt('s');G({a:c01(k*1.400),s:.85+.15*k,x:340,y:200},()=>tile(u,20,20,640,360,{t,sp:m?0:E(t,.800,.2)*(1-E(t,2.300,.2)),mu:m==='m',off:m==='o',hd:m==='h'?S(t,.700,.5,.55):0}));break}
case 'zm-asset-bar':{const k=S(t,.100,.4,.9);G({a:c01(k*1.4),dy:60*(1-k)},()=>{rr(20,16,1200,80,16,'#0f1115');G({dx:20},()=>bar({n:4,un:2,uk:S(t,.900,.5,.6)},20))});break}
case 'zm-asset-reaction':{const e=opt('e','👏'),n=opt('n')?5:1;for(let i=0;i<n;i++){const p=c01((t-.100-i*.250)/2.300),x=150+(i?[0,-60,50,-30,70][i]:0);if(p<=0||p>=1)continue;const y=500-p*400;G({a:c01(p*8)*(1-c01((p-.750)*4)),s:.500+.500*c01(p*8),x,y},()=>tl(e,x,y,64,400,null,'center'))}break}
case 'zm-asset-rec':{const k=S(t,.100,.45,.85)*(1-E(t,2.700,.2));G({s:.800+.200*k,a:c01(k*1.300),x:130,y:45},()=>{rr(30,20,200,50,14,'#1b1f27');G({a:t*1.200%1<.650?1:.250},()=>cir(62,45,8,'#ff4545'));tl(T('녹화 중'),84,51.500,18,600,'#fff');tl('0'+Math.floor(t/60)+':0'+Math.floor(t),214,51,15,500,'#a9b2c1','right')});break}
case 'zm-asset-share':{const k=S(t,.100,.4,.9)*(1-E(t,2.500,.2));G({a:c01(k*1.300),dy:-30*(1-k)},()=>{rr(20,20,600,50,14,'#1c7f4a');tl(T('화면을 공유하고 있습니다'),40,51,17,600,'#fff');[['일시 중지',0],['주석',0],['공유 중지',1]].reduce((x,[s,r])=>{const w=tw(T(s),15,600)+26;rr(x,28,w,34,9,r?RD:'rgba(255,255,255,.2)');tl(T(s),x+13,50.500,15,600,'#fff');return x+w+8},320)});break}
case 'zm-asset-msg':{const k=S(t,.150,.4,.9),u=+opt('u','1'),m={u,x:T('수정본 올렸어요! 확인 부탁드려요'),rx:t>1.100?'👍':null,rk:S(t,1.100,.5,.6)};G({a:c01(k*1.300),dy:20*(1-k)},()=>{rr(15,15,630,120,16,c('bg'));msg(m,20,32,620)});break}
case 'zm-asset-call':{const k=S(t,.100,.45,.85),on=opt('s2')?1:t>2.200;G({a:c01(k*1.300),dy:30*(1-k)},()=>call(on&&!opt('s2')?t-.5:t+(opt('s2')?1.7:0),30,on?20:80,on?'on':'in'));break}
case 'zm-asset-quick':{const i=+opt('b','0'),[k,n,b]=[['vid','새 회의',OR],['plus','참가',BL],['25','예약',BL],['up','화면 공유',BL]][i],s=S(t,.100,.5,.65);G({s:s*(1-.080*pr(t,1.300)),x:80,y:65},()=>{rr(36,21,88,88,27,b);if(k==='25')tl(k,80,78,36,800,'#fff','center');else q(k,80,65,42,'#fff')});G({a:c01(s)},()=>tl(T(n),80,140,17,600,null,'center'));break}
default:{const k=S(t,.150,.5,.7);G({s:k,x:260,y:110},()=>logo(260,110,420,opt('c')?'#ffffff':BL));}}},K.one('jn_zm-asset-logo',['zm-asset-logo','zm-asset-toast','zm-asset-tile','zm-asset-bar','zm-asset-reaction','zm-asset-rec','zm-asset-share','zm-asset-msg','zm-asset-call','zm-asset-quick'],[{th:0,opts:[seg('c','글자',[['','파랑 로고'],['w','흰 로고']])]},
 {opts:[seg('k','종류',[['','채팅'],['m','회의 시작'],['i','회의 초대'],['a','멘션'],['c','연락처 요청']])]},
 {th:0,opts:[U,seg('s','상태',[['','말하는 중'],['m','음소거'],['o','비디오 끔'],['h','손들기']])]},
 {th:0},
 {th:0,opts:[seg('e','반응',['👏','👍','❤️','😂','😮','🎉'].map((x,i)=>[i?x:'',x])),seg('n','개수',[['','하나'],['5','여러 개']])]},
 {th:0},
 {th:0},
 {opts:[U]},
 K.ren({th:0,opts:[seg('s','모습',[['','오는 전화 → 통화'],['on','통화 중']])]},{"s":"s2"}),
 {opts:[seg('b','단추',[['','새 회의'],['1','참가'],['2','예약'],['3','화면 공유']])]}]));
K.acts('jn_zm-asset-logo',[['zm-asset-logo','로고'],['zm-asset-toast','알림 창 하나'],['zm-asset-tile','영상 타일 하나'],['zm-asset-bar','회의 아래 단추 줄'],['zm-asset-reaction','떠오르는 반응'],['zm-asset-rec','녹화 중 표시'],['zm-asset-share','공유 중 표시 줄'],['zm-asset-msg','메시지 하나'],['zm-asset-call','전화 창 하나'],['zm-asset-quick','빠른 실행 단추 하나']],{'zm-asset-logo':{dur:2.2,parts:null,box:[520,220],spec:{"el":"로고","steps":"튀어나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["c:,w"]},
'zm-asset-toast':{dur:2.6,parts:null,box:[400,154],spec:{"el":"알림","steps":"옆에서 들어옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["k:,m,i,a,c","th:,d"]},
'zm-asset-tile':{dur:3,parts:null,box:[680,400],spec:{"el":"타일","steps":"커지며 등장하고 말할 때 초록 테두리","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["u:,2,5,7,0","s:,m,o,h"]},
'zm-asset-bar':{dur:2.6,parts:null,box:[1240,112],spec:{"el":"단추 줄","steps":"아래에서 올라옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'zm-asset-reaction':{dur:3,parts:null,box:[300,560],spec:{"el":"이모지","steps":"아래에서 위로 떠오름","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["e:,👍,❤️,😂,😮,🎉","n:,5"]},
'zm-asset-rec':{dur:3,parts:null,box:[260,90],spec:{"el":"녹화 표시","steps":"점이 깜빡임","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'zm-asset-share':{dur:2.8,parts:null,box:[640,90],spec:{"el":"초록 줄","steps":"위에서 내려옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'zm-asset-msg':{dur:2.6,parts:null,box:[660,150],spec:{"el":"메시지","steps":"아래에서 올라옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["u:,2,5,7,0","th:,d"]},
'zm-asset-call':{dur:4,parts:null,box:[380,430],spec:{"el":"전화 창","steps":"떠오름","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["s2:,on"]},
'zm-asset-quick':{dur:2.2,parts:null,box:[160,170],spec:{"el":"단추","steps":"튀어나왔다가 눌림","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["b:,1,2,3","th:,d"]}});
})();
