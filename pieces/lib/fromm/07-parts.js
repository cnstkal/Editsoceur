/* 07 교체용 부품 (바탕 없이 하나씩) */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,grad,tw,wrap,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{W,PK,GY,TX,SB,OR,PL,V,F,bg,hom,hit,pr,seq,AP,tr,up,push,over,q,ib,mark,word,app,por,av,ph,vid,AR,MY,btn,pill,title,top,nav,day,toast,cur,splash,arow,list,LS,crow,chats,DM,szh,bub,voice,room,vbar,pp,prof,TK,tcard,shop,mytk,done,AL,alarms}=FO,D=(p,o)=>Object.assign({parts:p},o);
/* 교체용 부품: 한 모션. 고른 동작에 따라 이어 그림 */
F('logo','교체용 부품',[260,110],2.200,'fromm 글자|하나씩 올라옴',t=>{switch((K.O.opt||{})['jn_fr-asset-logo']){
case 'fr-asset-icon':{const k=S(t,.2,.5,.6);if(k>0)G({s:k,x:85,y:85},()=>app(85,85,124));break}
case 'fr-asset-bubble':{const me=opt('m')!=='o',k=S(t,.25,.42,.68);if(k>0)G({a:c01(k*1.600),s:.7+.3*k,x:me?288:12,y:me?72:26},()=>bub(me?{me:1,x:T('항상 곁에서 응원할게~'),f:1}:{x:T('오늘도 와 줘서 고마워~'),f:1},me?288:12,28));break}
case 'fr-asset-voice':{const k=S(t,.2,.42,.68);if(k>0)G({a:c01(k*1.600),s:.7+.3*k,x:14,y:17},()=>voice({d:6,f:1,u:c01((t-.9)/2.600)},14,17));break}
case 'fr-asset-day':{const n=parseInt(String(AR()[0][3]).replace(/\D/g,''))||52,u=1-Math.pow(1-c01((t-.2)/1.100),3);day(110,62,46,{n:'+'+Math.round(n*u),k:1+.35*Math.max(0,Math.sin(c01((t-1.300)/.35)*Math.PI)),c:opt('c2')==='d'?TX:W});break}
case 'fr-asset-heart':{return K.quiet(()=>{for(let i=0;i<9;i++){const u=(t-.1-i*.17)/1.500;if(u>0&&u<1)G({a:Math.min(1,u*5)*(1-u*u),r:Math.sin(i*2+u*4)*.25,x:100,y:130},()=>q('heart',100+Math.sin(i*2.300)*48+Math.sin(u*6+i)*9,235-u*190,18+i%3*9,[PK,'#ffb3c0',OR][i%3]))}});break}
case 'fr-asset-badge':{const k=S(t,.2,.35,.5);if(k>0)G({s:k,x:35,y:35},()=>{cir(35,35,20,PK);tm(T('3'),35,43,23,700,W)});break}
case 'fr-asset-nav':{return G({dy:-766+(1-S(t,.2,.45,1))*95},()=>nav(0,{n:3}));break}
case 'fr-asset-ticket':{const k=S(t,.15,.45,1);G({a:c01(k),dy:(1-k)*20},()=>tcard(4,11,S(t,.8,.32,.6)));break}
case 'fr-asset-btn':{const k=S(t,.15,.45,.9);G({a:c01(k),dy:(1-k)*24},()=>btn(20,12,353,56,T('1:1 대화하기'),{p:pr(t,1.200)}));break}
case 'fr-asset-friend':{const k=S(t,.2,.5,.95);G({a:c01(k),dx:(1-k)*60},()=>{lb(()=>rr(8,4,377,72,20,W));arow(0,40)});break}
default:{return word(130,55,52,opt('c')==='w'?W:PK,i=>S(t,.2+i*.07,.42,.62));}}},K.one('jn_fr-asset-logo',['fr-asset-logo','fr-asset-icon','fr-asset-bubble','fr-asset-voice','fr-asset-day','fr-asset-heart','fr-asset-badge','fr-asset-nav','fr-asset-ticket','fr-asset-btn','fr-asset-friend'],[D([.9,1.800],{opts:[seg('c','색',[['','분홍'],['w','흰색']])]}),
 D([.7,1.600]),
 D([.7,1.600],{opts:[seg('m','누구',[['','내 말풍선'],['o','아티 말풍선']])]}),
 D([.8,3.600]),
 K.ren(D([1.300,2.200],{opts:[seg('c','글자색',[['','흰색'],['d','진회색']])]}),{"c":"c2"}),
 D([1.200,1.600]),
 D([.6,1.200]),
 D([.8,1.800]),
 D([.7,1.900]),
 D([.6,1.400]),
 D([.7,1.600])]));
K.acts('jn_fr-asset-logo',[['fr-asset-logo','fromm 글자'],['fr-asset-icon','앱 아이콘'],['fr-asset-bubble','말풍선'],['fr-asset-voice','음성 말풍선'],['fr-asset-day','함께한 날'],['fr-asset-heart','떠오르는 하트'],['fr-asset-badge','안 읽은 숫자'],['fr-asset-nav','아래 탭 막대'],['fr-asset-ticket','이용권 카드'],['fr-asset-btn','1:1 대화하기 단추'],['fr-asset-friend','아티 줄']],{'fr-asset-logo':{dur:2.2,parts:[0.9,1.8],box:[260,110],spec:{"el":"fromm 글자","steps":"하나씩 올라옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["c:,w"]},
'fr-asset-icon':{dur:2,parts:[0.7,1.6],box:[170,170],spec:{"el":"앱 아이콘","steps":"톡 튀어나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'fr-asset-bubble':{dur:2,parts:[0.7,1.6],box:[300,100],spec:{"el":"말풍선","steps":"톡 튀어나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["m:,o"]},
'fr-asset-voice':{dur:4,parts:[0.8,3.6],box:[240,80],spec:{"el":"재생 단추, 소리 막대","steps":"막대가 차오름","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'fr-asset-day':{dur:2.6,parts:[1.3,2.2],box:[220,90],spec:{"el":"하트, 숫자","steps":"숫자가 올라가고 하트가 뜀","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["c2:,d"]},
'fr-asset-heart':{dur:3,parts:[1.2,1.6],box:[200,260],spec:{"el":"하트 여러 개","steps":"아래에서 떠오르며 사라짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'fr-asset-badge':{dur:1.6,parts:[0.6,1.2],box:[70,70],spec:{"el":"빨간 숫자","steps":"톡 튀어나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'fr-asset-nav':{dur:2.2,parts:[0.8,1.8],box:[393,86],spec:{"el":"탭 세 개","steps":"아래에서 올라옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'fr-asset-ticket':{dur:2.4,parts:[0.7,1.9],box:[393,90],spec:{"el":"카드, 체크, 값","steps":"테두리와 체크가 켜짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'fr-asset-btn':{dur:1.8,parts:[0.6,1.4],box:[393,80],spec:{"el":"분홍 단추","steps":"올라왔다가 눌림","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'fr-asset-friend':{dur:2,parts:[0.7,1.6],box:[393,80],spec:{"el":"얼굴, 이름, 한마디, 함께한 날","steps":"옆에서 밀려 들어옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]}});
})();
