/* 10 교체용 부품 (바탕 없이 하나씩) */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,shade,tw,wrap,press,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{W,PK,CY,SB,F2,SH,V,F,bg,hit,pr,seq,AP,tr,up,push,q,ib,logo,vid,av,us,vd,RX,RY,NH,disc,scene,pp,LV,live,head,NX,nav,btn,top,sheet,toast,tst,cur,spin,cell,HB,CM,cm,cin,cms,shr,sbox,srch,tabs,fol,res,prof,IB,irow,inbox,DM,room,TOOL,ED,pill,cam,edit,post,SN,srow,snds,spage}=TO,D=(p,o)=>Object.assign({parts:p},o),feed=(t,o)=>{o=o||{};scene(o.i||0,t,o);head(1,{a:o.ha});nav(o.at||0,o.nav)},over=(k,A,B)=>{const u=c01(k);if(u<1)A();if(u>0)G({a:u},B)};
const P=(id,n,b,d,sp,fn,o)=>F(id,n,b,d,sp+'|빈 자리|부품',fn,o);

/* 교체용 부품: 한 모션. 고른 동작에 따라 이어 그림 */
P('logo','교체용 부품',[220,220],2.400,'음표 세 겹|청록과 분홍이 양쪽에서 날아와 겹침',t=>{switch((K.O.opt||{})['jn_tt-asset-logo']){
case 'tt-asset-heart':{const k=S(t,.5,.34,.45);G({s:k>0?Math.max(.35,k):1,x:45,y:42},()=>q('heart',45,42,54,k>.02?PK:W));IG.roll(T('12.8만'),T('12.9만'),c01(k*1.200),45,92,17,600,W,'center');break}
case 'tt-asset-bigheart':{return HB(t,.2,120,170,140,-.2);break}
case 'tt-asset-follow':{const f=E(t,.5,.4),g=S(t,.64,.35,.5),o=E(t,1.600,.25);if(f<.5)G({s:1-f*2,x:40,y:40},()=>{cir(40,40,24,PK);q('plus',40,40,29,W,{w:3.400})});if(g>0&&o<1)G({s:Math.max(.01,g*(1-o)),x:40,y:40},()=>{cir(40,40,24,W);q('chk',40,40,29,PK,{w:3.400})});break}
case 'tt-asset-save':{const k=S(t,.5,.34,.45);G({s:k>0?Math.max(.35,k):1,x:45,y:45},()=>q('save',45,45,56,k>.02?'#ffce2e':W));break}
case 'tt-asset-disc':{return disc(100,96,56,0,t*1.260,t);break}
case 'tt-asset-play':{const k=S(t,.2,.22,.8)*(1-E(t,1.600,.2));if(k>0)G({a:.75*c01(k),s:1.500-.5*c01(k),x:70,y:70},()=>q('play',70,70,86,W));break}
case 'tt-asset-nav':{return G({dy:-NH+(1-S(t,.2,.45,1))*90},()=>nav(0));break}
case 'tt-asset-actions':{const ap=seq(t,.2,.08);G({dx:-314,dy:-365},()=>{AP(ap,0,()=>{cir(RX,RY[0],25,W);av(1,RX,RY[0],23.500);cir(RX,RY[0]+25,11.500,PK);q('plus',RX,RY[0]+25,14,W,{w:3.400})});[['heart','12.8만'],['cmt','1,204'],['save','9,120'],['share','3,480']].forEach((e,i)=>AP(ap,i+1,()=>{q(e[0],RX,RY[i+1],35);tm(T(e[1]),RX,RY[i+1]+31,12.500,600,W)}));AP(ap,5,()=>disc(RX,RY[5],24,0,t*1.260,t))});break}
case 'tt-asset-info':{const ap=seq(t,.2,.08);AP(ap,0,()=>tl(us(1)[1],14,28,17,700,W));AP(ap,1,()=>tl(T('새벽 3시, 아무도 없는 도로'),14,54,15,400,W));AP(ap,2,()=>{q('note',20,78,13);tl(T('Midnight Road - blue.avenue'),33,83,14,500,W)});break}
case 'tt-asset-bubble':{const me=opt('m')!=='o',s=me?T('좋아! 토요일 오후 어때?'):T('다음 주말에 같이 갈래?'),k=S(t,.25,.4,.68),w=tw(s,17,400)+34,x=me?288-w:12;if(k>0)G({a:c01(k*1.600),s:.7+.3*k,x:me?288:12,y:68},()=>{rr(x,22,w,46,22,me?'#1f8fff':F2);tl(s,x+17,51,17,400,W)});break}
case 'tt-asset-fbtn':{return fol(18,16,E(t,.8,.2),pr(t,.8),114);break}
case 'tt-asset-loading':{return spin(55,35,13,t);break}
default:{const k=S(t,.2,.5,.6),d=(1-k)*90;G({a:c01(k*2)},()=>{q('logo',105-d,106,150,CY);q('logo',115+d,114,150,PK);if(k>.5)G({a:c01(k*4-2)},()=>q('logo',110,110,150,W))});}}},K.one('jn_tt-asset-logo',['tt-asset-logo','tt-asset-heart','tt-asset-bigheart','tt-asset-follow','tt-asset-save','tt-asset-disc','tt-asset-play','tt-asset-nav','tt-asset-actions','tt-asset-info','tt-asset-bubble','tt-asset-fbtn','tt-asset-loading'],[D([1,2]),
 D([.5,1.300]),
 D([.5,.75]),
 D([.5,1.600]),
 D([.5,1.200]),
 D([.5,4.500]),
 D([.5,1.600]),
 D([.8,1.800]),
 D([1.200,2.200]),
 D([.9,2]),
 D([.7,1.600],{opts:[seg('m','누구',[['','내 말풍선'],['o','받은 말풍선']])]}),
 D([.7,1.500]),
 D([.2,2.200])]));
K.acts('jn_tt-asset-logo',[['tt-asset-logo','로고 음표'],['tt-asset-heart','하트 단추'],['tt-asset-bigheart','큰 하트'],['tt-asset-follow','팔로우 + 단추'],['tt-asset-save','책갈피'],['tt-asset-disc','앨범 회전'],['tt-asset-play','재생 표시'],['tt-asset-nav','아래 탭 막대'],['tt-asset-actions','오른쪽 단추 줄'],['tt-asset-info','설명 글'],['tt-asset-bubble','말풍선'],['tt-asset-fbtn','팔로우 글자 단추'],['tt-asset-loading','불러오는 중 점']],{'tt-asset-logo':{dur:2.4,parts:[1,2],box:[220,220],spec:{"el":"음표 세 겹","steps":"청록과 분홍이 양쪽에서 날아와 겹침","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'tt-asset-heart':{dur:1.8,parts:[0.5,1.3],box:[90,110],spec:{"el":"하트, 숫자","steps":"흰 하트가 분홍으로 튐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'tt-asset-bigheart':{dur:1.6,parts:[0.5,0.75],box:[240,300],spec:{"el":"큰 하트","steps":"튀어나와 떠오르며 사라짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'tt-asset-follow':{dur:2.2,parts:[0.5,1.6],box:[80,80],spec:{"el":"+ 단추, 체크","steps":"체크로 바뀌었다가 사라짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'tt-asset-save':{dur:1.7,parts:[0.5,1.2],box:[90,90],spec:{"el":"책갈피","steps":"노랗게 튐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'tt-asset-disc':{dur:5,parts:[0.5,4.5],box:[170,170],spec:{"el":"앨범, 음표","steps":"계속 돎","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'tt-asset-play':{dur:2,parts:[0.5,1.6],box:[140,140],spec:{"el":"재생 모양","steps":"줄어들며 나타났다 사라짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'tt-asset-nav':{dur:2.2,parts:[0.8,1.8],box:[393,78],spec:{"el":"탭 다섯 개","steps":"아래에서 올라옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'tt-asset-actions':{dur:2.6,parts:[1.2,2.2],box:[90,420],spec:{"el":"프로필, 하트, 댓글, 즐겨찾기, 공유, 앨범","steps":"차례로 올라옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'tt-asset-info':{dur:2.4,parts:[0.9,2],box:[330,110],spec:{"el":"이름, 설명, 사운드","steps":"차례로 올라옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'tt-asset-bubble':{dur:2,parts:[0.7,1.6],box:[300,90],spec:{"el":"보낸·받은 말풍선","steps":"톡 튀어나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["m:,o"]},
'tt-asset-fbtn':{dur:2,parts:[0.7,1.5],box:[150,70],spec:{"el":"단추","steps":"분홍에서 회색으로 바뀜","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'tt-asset-loading':{dur:2.4,parts:[0.2,2.2],box:[110,70],spec:{"el":"청록·분홍 점","steps":"서로 자리를 바꿈","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]}});
})();
