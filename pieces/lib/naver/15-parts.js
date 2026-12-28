/* 15 교체용 부품 (투명 배경) */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,shade,txt,tw,wrap,touch}=K,{c01,opt,lb,lp,lt,lu,seg,on,push,ty,IOe,tl,tm,para,kb,cut,roll,F,ask}=IG,{plate}=PH,{W,GN,PU,RD,BL,dk,bgc,gy,ik,sb,LN,fil,card,bg,V,hit,pr,seq,AP,nl,nlg,q,ib,aic,aib,lens,clp,nav,nx,hbar,cur,sbox,btn,sw,chk,tabs,chips,rows,sheet,tst,toast,head,spin,skel,pic,un,ui,av,won,PD,pc,app,DIR}=NV,{fcard,shopc,srch,Q,BD,push1,qr,bars}=NV;
const P=(id,n,box,d,sp,fn,o)=>F(15,'nv-asset-'+id,n,box,d,sp,3,fn,Object.assign({ly:0},o)),io=(t,d)=>S(t,.15,.5,.85)-S(t,d-.45,.35,1),io2=(t,d)=>c01(S(t,.15,.5,1)-S(t,d-.45,.35,1));
/* 검색·탭 부품: 한 모션. 고른 동작(jn_asset-logo)에 따라 이어 그림 */
P('logo','검색·탭 부품',[220,220],2.600,'앱 아이콘|작은 점에서 튀어나오며 커짐|없음|아이콘',t=>{switch(opt('jn_asset-logo')){
case 'asset-searchbar':{const k=io2(t,4),w=lerp(60,372,k),y=ty(t,.9,Q(),9);G({a:c01(k*3)},()=>{if(k<.98){lb(()=>K.shade(14,3,'rgba(30,50,90,.12)',()=>rr(200-w/2,18,w,54,27,card())));nlg(200-w/2+31,45,25)}else{hbar({x:14,w:372,y:45,s:y.s});if(t<3)cur(72+(y.s?tw(y.s,17,500)+2:0),45,t)}});break}
case 'asset-ai':{const k=io(t,2.400),u=c01(k);if(k>0)G({s:1.700*Math.max(.01,k),x:100,y:55,a:u},()=>{lu(()=>{rr(65,36,70,38,19,dk()?'#1f3338':'#e8f5f8');G({r:(1-u)*3,x:85,y:55},()=>aic(85,55,20))});tm('AI',114,61,17,800)});break}
case 'asset-nav':{const k=io2(t,3),s=opt('m')==='s',n=s?[0,2]:[1,3];G({dx:-11.500,dy:-753+(1-k)*60,a:k},()=>nav(lerp(n[0],n[1],S(t,1.300,.35,.9)),{m:s?'s':''}));break}
case 'asset-suggest':{const k=io2(t,3);G({a:k},()=>{lb(()=>K.shade(16,4,'rgba(0,0,0,.14)',()=>rr(14,12,372,304,20,card())));NV.AC().forEach((e,i)=>AP(seq(t,.35,.09),i,()=>{const y=16+i*49;lu(()=>q('find',42,y+25,19,sb()));const b=Q();tl(b,66,y+31,16.500,700,GN);tl(e.slice(b.length),66+tw(b,16.500,700),y+31,16.500,500);lu(()=>G({r:-.785,x:360,y:y+25},()=>q('up',360,y+25,17,sb())))},8))});break}
default:{const k=io(t,2.600);if(k>0)G({s:Math.max(.01,k),a:c01(k*2),x:110,y:110},()=>K.shade(18,6,'rgba(0,0,0,.18)',()=>app(110,110,160)));}}},{parts:[.7,2.100],act:'jn_asset-logo',opts:[seg('jn_asset-logo','보여 줄 것',[['','네이버 앱 아이콘'],['asset-searchbar','검색창 (글자 입력)'],['asset-ai','AI 단추'],['asset-nav','아래 탭 막대'],['asset-suggest','자동 완성 목록']]),
 on('asset-nav',seg('m','막대',[['','네이버'],['s','쇼핑']]))],by:{
'asset-searchbar':{dur:4,box:[400,90],parts:[.8,3.500],sp:'검색창, 렌즈, AI 단추, 입력하는 글|검색창이 가운데에서 펼쳐지고 글자가 한 자씩 써짐|없음|검색어가 있는 검색창'},
'asset-ai':{dur:2.400,box:[200,110],parts:[.7,1.900],sp:'AI 표시와 글자|겹친 잎 모양이 돌며 나타나고 글자가 붙음|없음|AI 단추'},
'asset-nav':{dur:3,box:[370,100],parts:[.7,2.500],sp:'쇼핑, 홈, 투데이, 클립|막대가 떠오르고 회색 칸이 고른 탭으로 옮겨 감|없음|아래 탭'},
'asset-suggest':{dur:3,box:[400,330],parts:[1.100,2.500],sp:'추천 검색어 줄|줄이 위에서부터 차례로 나타남|없음|검색어 목록'}}});

/* 카드·알림 부품: 한 모션. 고른 동작(jn_asset-card)에 따라 이어 그림 */
P('card','카드·알림 부품',[230,290],2.800,'사진, 계정, 제목|카드가 아래에서 떠오름|없음|추천 카드',t=>{switch(opt('jn_asset-card')){
case 'asset-product':{const k=io(t,2.800);if(k>0)G({a:c01(k*2),s:Math.max(.01,k),x:115,y:155},()=>{lb(()=>K.shade(16,4,'rgba(0,0,0,.14)',()=>rr(10,10,210,280,18,card())));shopc(+opt('pd')||0,20,20,190,{n:2})});break}
case 'asset-react':{const n=+(opt('n2')||3)-1,k=E(t,1.500,.4),e=1-E(t,3,.3);G({a:e},()=>[['쏠쏠정보',0],['흥미진진',1],['공감백배',7],['분석탁월',0],['후속강추',0]].forEach((r,i)=>{const x=50+i*75,v=S(t,.15+i*.08,.45,.6),u=i===n?k:0;if(v<=0)return;G({s:Math.max(.01,v)*(1+.3*Math.sin(Math.PI*u)),x,y:50},()=>NA.react(i,x,50,62));tm(r[0],x,106,14,u>.5?700:500,dk()?'#c9ccd2':'#767a82');tm(String(r[1]+(u>.5?1:0)),x,130,18,u>.5?700:500)}));break}
case 'asset-push':{const k=S(t,.15,.5,.85)-E(t,2.550,.3);G({dy:-120*(1-k)},()=>push1(16,BD[opt('nt')],{op:1}));break}
case 'asset-paycode':{const k=io2(t,3);G({a:k,dy:(1-k)*50},()=>{lb(()=>K.shade(16,4,'rgba(30,50,90,.14)',()=>rr(20,16,353,322,22,W)));lu(()=>{bars(52,46,289,92,3);qr(146,184,100,3);q('clock',164,312,17,RD)});FID.mid('0000 0000 0000 0000',196,162,15,600,'#444');tl('2:'+String(59-Math.floor(t)).padStart(2,'0'),180,318,16,700,RD)});break}
case 'asset-done':{const k=io(t,2.200);if(k>0)lu(()=>G({s:Math.max(.01,k),x:110,y:110},()=>{cir(110,110,76,GN);const g=K.c(),u=E(t,.4,.35);g.strokeStyle=W;g.lineWidth=11;g.lineCap=g.lineJoin='round';g.setLineDash([130*u,200]);g.beginPath();g.moveTo(75,112);g.lineTo(101,137);g.lineTo(148,87);if(u>0)g.stroke();g.setLineDash([])}));break}
case 'asset-cliplike':{IG.big(t,.2,110,120,150);break}
default:{const k=io2(t,2.800);G({a:k,dy:(1-k)*40,s:lerp(.94,1,k),x:115,y:140},()=>{lb(()=>K.shade(16,4,'rgba(0,0,0,.14)',()=>rr(10,10,210,268,18,card())));fcard(+opt('n')||0,20,20,{w:190,h:190})});}}},{parts:[.7,2.300],act:'jn_asset-card',opts:[seg('jn_asset-card','보여 줄 것',[['','추천 카드'],['asset-product','상품 카드'],['asset-react','기사 추천 표정'],['asset-push','푸시 알림'],['asset-paycode','결제 코드'],['asset-done','완료 표시'],['asset-cliplike','클립 하트']]),
 on('-',seg('n','카드',NV.FD().map((e,i)=>[i?String(i):'',NA.NM[e[0]]]))),
 on('asset-product',seg('pd','상품',PD.map((p,i)=>[i?String(i):'',NA.NM[p[0]]]))),
 on('asset-react',seg('n2','고를 표정',[['1','쏠쏠정보'],['2','흥미진진'],['','공감백배'],['4','분석탁월'],['5','후속강추']])),
 on('asset-push',NV.KD)],by:{
'asset-product':{dur:2.800,box:[230,310],parts:[.7,2.300],sp:'상품 사진, 이름, 할인 가격|카드가 튀어나옴|없음|상품 카드'},
'asset-react':{dur:3.400,box:[400,150],parts:[.9,2.900],sp:'추천 표정 다섯 개, 숫자|표정이 차례로 튀어나오고 고른 표정의 숫자가 올라감|없음|추천 표정'},
'asset-push':{dur:3,box:[393,110],parts:[.7,2.500],sp:'앱 아이콘, 제목, 내용|위에서 내려왔다가 올라감|없음|알림'},
'asset-paycode':{dur:3,box:[393,360],parts:[.7,2.500],sp:'바코드, QR, 남은 시간|흰 카드가 떠오르고 시간이 줄어듦|없음|결제 코드'},
'asset-done':{dur:2.200,box:[220,220],parts:[.8,1.700],sp:'초록 원, 체크|원이 튀어나오고 체크가 그려짐|없음|완료 표시'},
'asset-cliplike':{dur:2,box:[220,220],parts:null,sp:'분홍 하트|하트가 튀어 오르며 커졌다가 위로 사라짐|없음|하트'}}});
})();
