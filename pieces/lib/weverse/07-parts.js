/* 07 교체용 부품 (바탕 없이 하나씩) */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade,grad}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm,sh}=IG,{q,hit,pr,seq,AP,tr,up,push,ib,toast,hom}=FO,{W,CY,CD,NV,INK,SB,LN,GY,RED,V,F,logo,app,pic,vid,av,ck,AN,GN,GC,GM,nmck,bg,line,btn,pill,head,live,cnt,num,nav,hero,home,lcard,party,com,coms,comm,post,cmt,CM,inp,det,CH,chat,lv,cc,msg,mh,MS,room,DR,dms,letter,IT,shop,good,qr,tick,AL,ban,D}=WX,PP=(t,a)=>Math.max(0,1-Math.abs((t-a-.22)/.18));
const pop=(t,a,x,y,f)=>{const k=S(t,a,.45,.68);if(k>0)G({a:c01(k*1.600),s:.75+.25*k,x,y},f)};
F('heart','하트 날리기',[220,360],2.800,'여러 빛깔 하트|아래에서 흔들리며 떠오르다 사라짐',t=>{for(let i=0;i<8;i++){const u=(t-.1-i*.17)/1.400;if(u<=0||u>=1)continue;const x=110+Math.sin(u*5+i*2)*26+(i%3-1)*18,y=335-u*300;lu(()=>G({a:u>.6?(1-u)/.4:1,s:Math.min(1,u*7)*(.8+i%3*.2),r:Math.sin(u*4+i)*.25,x,y},()=>q('whf',x,y,40,['#ff5a5f','#00d1dc','#ffa7c4','#8d7bff','#ffc53d'][i%5])))}},D([.9,1.600]));
/* 교체용 부품: 한 모션. 고른 동작에 따라 이어 그림 */
F('logo','교체용 부품',[320,120],2.200,'weverse 글자, w, Party|왼쪽부터 드러남',t=>{switch((K.O.opt||{})['jn_wv-asset-logo']){
case 'wv-asset-icon':{return pop(t,.2,85,85,()=>app(85,85,124));break}
case 'wv-asset-hero':{return pop(t,.2,196,196,()=>hero(+(opt('n')||0),10,10));break}
case 'wv-asset-live':{return pop(t,.2,170,125,()=>{lb(()=>rr(8,8,324,234,16,W));lcard(opt('n2')?1:0,20,20,300)});break}
case 'wv-asset-badge':{return G({s:2*(.96+.04*Math.sin(t*4)),x:60,y:30,a:S(t,.1,.3,1)},()=>live(41,20));break}
case 'wv-asset-party':{return pop(t,.2,187,216,()=>party(10,10,{b:Math.sin(t*3)}));break}
case 'wv-asset-com':{return pop(t,.2,96,105,()=>com(+(opt('g')||0),10,10,172,{lv:+(opt('g')||0)<2}));break}
case 'wv-asset-bubble':{const o=opt('m2')==='o',m=o?{me:1,x:T('보고 싶었어요 🥰')}:{x:T('다들 저녁 먹었어요?')};G({dx:o?-90:0},()=>msg(Object.assign(m,{k:S(t,.2,.45,.68)}),15));break}
case 'wv-asset-chat':{const k=S(t,.2,.4,1);if(k>0)G({a:c01(k),dy:(1-k)*16},()=>{lb(()=>rr(4,8,312,48,14,'rgba(0,0,0,.45)'));chat(CH()[+(opt('n3')||3)],32)});break}
case 'wv-asset-caption':{return cc(T('다들 저녁 먹었어요?'),35,E(t,.2,.25));break}
case 'wv-asset-letter':{return pop(t,.2,170,220,()=>letter(0,0,1,{ph:S(t,.7,.45,.7)||.001,st:S(t,1.050,.45,.6)}));break}
case 'wv-asset-alarm':{return G({dy:-39},()=>ban(S(t,.2,.5,.85),AL()[opt('n4')||'l']));break}
case 'wv-asset-tabs':{return G({dy:-754},()=>{let at=0;for(let i=0;i<4;i++)at+=S(t,.4+i*.55,.35,1);nav(at,{n:1})});break}
case 'wv-asset-check':{return pop(t,.2,45,45,()=>ck(45,45,62));break}
default:{const m=opt('m');m==='i'?logo('I',160,60,110,INK,E(t,.2,.6)):m==='p'?logo('P',160,60,180,INK,E(t,.2,.6)):logo('W',160,60,280,INK,E(t,.2,.7));}}},K.one('jn_wv-asset-logo',['wv-asset-logo','wv-asset-icon','wv-asset-hero','wv-asset-live','wv-asset-badge','wv-asset-party','wv-asset-com','wv-asset-bubble','wv-asset-chat','wv-asset-caption','wv-asset-letter','wv-asset-alarm','wv-asset-tabs','wv-asset-check'],[D([1.200,1.700],{opts:[seg('m','종류',[['','weverse'],['i','w'],['p','Party']])]}),
 D([.7,1.600]),
 D([.7,1.700],{opts:[seg('n','사진',[['','1'],['1','2'],['2','3'],['3','4']])]}),
 K.ren(D([.7,1.700],{opts:[seg('n','방송',[['','산책'],['1','라디오']])]}),{"n":"n2"}),
 D([.6,1.600]),
 D([.7,2]),
 D([.7,1.600],{opts:[seg('g','커뮤니티',[['','NOVEL9'],['1','MOONLIT'],['2','HALOWAY'],['3','윤슬']])]}),
 K.ren(D([.7,1.600],{opts:[seg('m','누구',[['','아티스트'],['o','나']])]}),{"m":"m2"}),
 K.ren(D([.6,1.600],{opts:[seg('n','누구',[['','아티스트'],['1','팬 1'],['5','팬 2']])]}),{"n":"n3"}),
 D([.6,1.500]),
 D([.6,1.800],{opts:[seg('p','편지지',[['','크림'],['1','하늘'],['2','라벤더'],['3','밤하늘']])]}),
 K.ren(D([.7,2],{opts:[seg('n','종류',[['','LIVE 시작'],['p','새 포스트'],['d','DM'],['n','공지']])]}),{"n":"n4"}),
 D([.3,2.900]),
 D([.6,1.400])]));
K.acts('jn_wv-asset-logo',[['wv-asset-logo','로고'],['wv-asset-icon','앱 아이콘'],['wv-asset-hero','홈 큰 사진 카드'],['wv-asset-live','LIVE 카드'],['wv-asset-badge','LIVE 표시'],['wv-asset-party','파티 카드'],['wv-asset-com','커뮤니티 카드'],['wv-asset-bubble','DM 말풍선'],['wv-asset-chat','라이브 채팅 한 줄'],['wv-asset-caption','자막 띠'],['wv-asset-letter','팬레터 편지지'],['wv-asset-alarm','알림'],['wv-asset-tabs','아래 탭'],['wv-asset-check','인증 표시']],{'wv-asset-logo':{dur:2.2,parts:[1.2,1.7],box:[320,120],spec:{"el":"weverse 글자, w, Party","steps":"왼쪽부터 드러남","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["m:,i,p"]},
'wv-asset-icon':{dur:2,parts:[0.7,1.6],box:[170,170],spec:{"el":"앱 아이콘","steps":"톡 튀어나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'wv-asset-hero':{dur:2.2,parts:[0.7,1.7],box:[393,393],spec:{"el":"사진, 그룹 이름, 제목","steps":"톡 튀어나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["n:,1,2,3"]},
'wv-asset-live':{dur:2.2,parts:[0.7,1.7],box:[340,250],spec:{"el":"영상 칸, LIVE 표시, 시청자 수, 제목","steps":"아래에서 올라옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["n2:,1"]},
'wv-asset-badge':{dur:2.4,parts:[0.6,1.6],box:[120,60],spec:{"el":"빨간 표시","steps":"천천히 깜빡임","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'wv-asset-party':{dur:2.6,parts:[0.7,2],box:[375,432],spec:{"el":"앨범 사진, 동심원, 제목","steps":"톡 튀어나온 뒤 동심원이 커졌다 작아짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'wv-asset-com':{dur:2,parts:[0.7,1.6],box:[192,210],spec:{"el":"멤버 얼굴, 테마색, 이름","steps":"톡 튀어나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["g:,1,2,3"]},
'wv-asset-bubble':{dur:2,parts:[0.7,1.6],box:[300,70],spec:{"el":"말풍선","steps":"톡 튀어나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["m2:,o"]},
'wv-asset-chat':{dur:2,parts:[0.6,1.6],box:[320,64],spec:{"el":"얼굴, 이름, 글","steps":"아래에서 올라옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["n3:,1,5"]},
'wv-asset-caption':{dur:2,parts:[0.6,1.5],box:[393,60],spec:{"el":"자막","steps":"나타남","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'wv-asset-letter':{dur:2.4,parts:[0.6,1.8],box:[340,440],spec:{"el":"편지지, 글, 사진, 스티커","steps":"톡 튀어나온 뒤 사진과 스티커가 붙음","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["p:,1,2,3"]},
'wv-asset-alarm':{dur:2.6,parts:[0.7,2],box:[393,100],spec:{"el":"앱 아이콘, 제목, 내용","steps":"위에서 내려옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["n4:,p,d,n"]},
'wv-asset-tabs':{dur:3.2,parts:[0.3,2.9],box:[393,90],spec:{"el":"다섯 탭","steps":"회색 동그라미가 탭을 옮겨 다님","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'wv-asset-check':{dur:1.8,parts:[0.6,1.4],box:[90,90],spec:{"el":"청록 체크","steps":"톡 튀어나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]}});
})();
