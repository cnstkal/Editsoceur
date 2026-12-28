/* 10 교체용 부품: 배경 없이 하나씩 */
(function(){
const {O,clamp,lerp,E,S,IO,L,T,G,clip,rr,cir,txt,tw,press}=K,{mid,check}=FID,I=IG,{W,RD,c01,opt,seg,on,F,DIR,bgc,LN,fil,shc,sb,q,un,nm,av,ring,face,tl,tm,btn,heart,big,cnt,roll}=I,{ink}=PH,BU='#4a5df9',out=(t,d)=>E(t,d-.4,.3);
const P=(id,n,b,d,s,fn,o)=>F(10,id,n,b,d,s,3,fn,Object.assign({parts:[.6,d-.500]},o));
/* 하트: 한 모션. 고른 동작(jn_ah)에 따라 이어 그림 */
P('ig-asset-hearts-all','하트',[160,160],2,'하트|빈 하트가 빨갛게 차며 톡 튐|빈 하트|빨간 하트',t=>{switch(opt('jn_ah')){
case 'asset-big-heart':{big(t,.2,120,160,150);break}
case 'asset-hearts':{for(let i=0;i<14;i++){const u=(t-i*.12)/1.300;if(u>0&&u<1)G({a:1-c01(u*2-1),s:.6+.7*K.rnd(i),x:120,y:480,dx:Math.sin(u*5+i*2)*30+(K.rnd(i+7)-.5)*110,dy:-420*u},()=>q('heart',120,480,40,RD,{f:[RD,'#ff6f91','#d63cff'][i%3],ns:1}))}break}
default:{heart(80,80,84,S(t,.5,.32,.5));}}},{parts:[.6,1.5],act:'jn_ah',opts:[seg('jn_ah','보여 줄 것',[['','좋아요 하트'],['asset-big-heart','큰 하트'],['asset-hearts','떠오르는 하트들']])],by:{
'asset-big-heart':{dur:1.800,box:[240,280],parts:null,sp:'큰 하트|하트가 커지며 나타났다가 위로 날아가며 사라짐|빈 화면|빈 화면'},
'asset-hearts':{dur:3,box:[240,520],parts:null,sp:'작은 하트 여러 개|하트들이 흔들리며 위로 떠오름|빈 화면|빈 화면'}}});
P('ig-asset-counter','좋아요·댓글 수 올라가기',[360,150],3,'아이콘, 숫자|숫자가 처음 값에서 끝 값까지 빠르게 올라감|1,204|12.8만',t=>{const u=E(t,.3,2.200),n=Math.round(Math.exp(lerp(Math.log(1204),Math.log(128000),u))),m=opt('ic');if(m)q(m,64,75,66);else heart(64,75,66,1);txt(cnt(n),116,94,54,700,ink())},{parts:null,opts:[seg('ic','아이콘',[['','하트'],['cmt','댓글'],['rep','리포스트'],['send','공유']])]});
P('ig-asset-follow','팔로우 버튼',[300,110],2.400,'버튼|누르면 파란색이 회색으로 바뀌고 글이 팔로잉으로 바뀜|팔로우|팔로잉',t=>{const f=E(t,1,.18);btn(20,25,260,60,f>.5?L('팔로잉','Following'):L('팔로우','Follow'),{bg:f>.5?fil():BU,c:f>.5?null:W,p:press(t,.86),z:23,r:16})});
/* 스토리 부품: 한 모션. 고른 동작(jn_as)에 따라 이어 그림 */
P('ig-asset-story','스토리 부품',[220,260],2.600,'프로필 사진, 링, 이름|링이 한 바퀴 그려지며 나타남|프로필 사진|링이 있는 프로필',t=>{switch(opt('jn_as')){
case 'asset-progress':{const n=4,p=c01(t/5)*n,w=(373-(n-1)*4)/n;for(let j=0;j<n;j++){const x=10+j*(w+4),c=O.dark?W:'#111';rr(x,22,w,5,2.500,O.dark?'rgba(255,255,255,.3)':'rgba(0,0,0,.18)');const k=c01(p-j);if(k>0)rr(x,22,Math.max(5,w*k),5,2.500,c)}break}
default:{const m=opt('rg'),k=S(t,.1,.45,.75);G({a:c01(k*2),s:k,x:110,y:104},()=>face(1,110,104,70));if(m==='l')ring(110,104,82,1,'',{dash:t*2.500,w:5.500});else ring(110,104,82,E(t,.4,.8),m||'',{w:5.500});G({a:E(t,.6,.3)},()=>mid(un(1),110,228,22,500));}}},{parts:[.6,2.1],act:'jn_as',opts:[seg('jn_as','보여 줄 것',[['','스토리 링'],['asset-progress','진행 막대']]),
 on('-',seg('rg','종류',[['','새 스토리'],['s','본 스토리'],['c','친한 친구'],['l','불러오는 중']]))],by:{
'asset-progress':{dur:5,box:[393,50],parts:null,sp:'막대 여러 칸|칸이 왼쪽부터 차례로 참|빈 막대|다 찬 막대',str:1}}});
/* 말풍선: 한 모션. 고른 동작(jn_ab)에 따라 이어 그림 */
P('ig-asset-bubble','말풍선',[400,120],2.800,'프로필, 이름, 댓글|댓글이 아래에서 올라오며 나타남|빈 화면|댓글',t=>{switch(opt('jn_ab')){
case 'asset-dm-bubble':{const me=opt('bd')!=='y',m={me:me?1:0,s:me?L('지금 어디야?','Where are you?'):L('거의 다 왔어!','Almost there!'),av:0};G({dx:me?-59:-28,dy:0},()=>I.mb(m,48,S(t,.2,.42,.75)));break}
case 'asset-notification':{const k=S(t,.15,.4,.6)-S(t,2.150,.3,1);G({s:Math.max(.01,k),a:c01(k*3),x:130,y:112},()=>{const it=[['heart',T('12')],['cmt',T('4')],['user',T('3')]],w=it.reduce((s,e)=>s+tw(e[1],22,700)+44,0)+24;rr(130-w/2,24,w,62,20,RD);const g=K.c();g.fillStyle=RD;g.beginPath();g.moveTo(118,84);g.lineTo(130,98);g.lineTo(142,84);g.fill();let x=130-w/2+18;it.forEach(e=>{q(e[0],x+13,55,25,W,{f:W});txt(e[1],x+31,63,22,700,W);x+=tw(e[1],22,700)+44})});break}
default:{const k=S(t,.15,.45,.85),e=I.CM()[0];G({a:c01(k*2)*(1-out(t,2.800)),dy:(1-k)*40},()=>{K.shade(14,4,'rgba(0,0,0,.12)',()=>rr(12,14,376,86,24,shc()));av(e.u,54,57,25,{});txt(un(e.u),92,50,16,600,ink());txt(I.cut(e.t,240,17,400),92,76,17,400,ink());heart(362,57,22,S(t,1.300,.32,.5))});}}},{parts:[.6,2.3],act:'jn_ab',opts:[seg('jn_ab','보여 줄 것',[['','댓글'],['asset-dm-bubble','DM'],['asset-notification','활동 알림']]),
 on('asset-dm-bubble',seg('bd','누구 말',[['','내 말풍선'],['y','상대 말풍선']]))],by:{
'asset-dm-bubble':{dur:2.600,box:[340,130],parts:[.6,2.1],sp:'말풍선|말풍선이 모서리에서 커지며 나타남|빈 화면|말풍선'},
'asset-notification':{dur:2.600,box:[260,130],parts:[.6,2.1],sp:'빨간 풍선, 하트·댓글·사람 수|빨간 풍선이 톡 튀어나옴 → 줄어들며 사라짐|빈 화면|빈 화면'}}});
P('ig-asset-icons','아이콘 (하나씩)',[160,160],2,'아이콘|아이콘이 톡 나타남|빈 화면|아이콘',t=>{const n=opt('ic','heart'),k=S(t,.1,.4,.65);G({a:c01(k*2),s:Math.max(.01,k),x:80,y:80},()=>q(n,80,80,92))},{opts:[seg('ic','아이콘',[['heart','하트'],['cmt','댓글'],['rep','리포스트'],['send','공유'],['save','저장'],['home','홈'],['reel','릴스'],['find','검색'],['plus','만들기'],['cam','카메라'],['mic','마이크'],['mus','음악'],['tag','태그'],['pin','위치'],['more','더 보기']].map(e=>e))]});
P('ig-asset-sheet','빈 메뉴 판',[393,420],2.800,'판, 줄|판이 아래에서 올라옴 → 내려감|빈 화면|빈 화면',t=>{const k=S(t,.15,.45,.95)-S(t,2.300,.4,1),y=lerp(430,60,k);if(y<425){K.shade(18,-3,'rgba(0,0,0,.12)',()=>clip(0,0,393,420,0,()=>rr(0,y,393,460,30,shc())));rr(176,y+9,41,4.500,2.300,O.dark?'#6b7076':'#c7c7cc');clip(0,y,393,420-y,0,()=>I.list(24,y+34,345,[['save',L('저장','Save')],['link',L('링크 복사','Copy link')],['eyex',L('관심 없음','Not interested')],['flag',L('신고','Report'),{red:1}]],{h:58}))}});
})();
