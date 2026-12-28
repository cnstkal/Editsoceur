/* 13 교체용 부품 (투명 배경) */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,tw,wrap,touch}=K,{c01,opt,lb,lp,lt,lu,seg,push:nav,ty,IOe,kb,ask,DIR}=IG,{W,BK,MU,CD,C2,LN,RD,BL,GN,YL,KT,V,F,bg,hit,pr,seq,AP,tl,tm,tr,para,pm,q,ib,logo,pic,self,PW,PHH,dual,blur,btn,sw,rows,head,sheet,toast,tst,skel,spin,av,un,nm,cur,inp,EMJ,rm,app,mmss,PS,top,post,HP,HH,feed,capb,CY,cam,send,CM,det,cbar,prof,cell,CW,CH,cpos,mem,day,frow,frs,PN,NK,push}=BR;;
const io=(t,d)=>S(t,.15,.5,.85)-S(t,d-.45,.35,1),io2=(t,d)=>c01(S(t,.15,.5,1)-S(t,d-.45,.35,1)),EM=EMJ.map((e,i)=>[i?String(i):'',e]);
/* 교체용 부품: 한 모션. 고른 동작에 따라 이어 그림 */
F('logo','교체용 부품',[300,100],2.600,'BeReal. 글자|흐리게 나타나며 살짝 커짐|없음|로고',t=>{switch((K.O.opt||{})['jn_br-asset-logo']){
case 'br-asset-icon':{const k=io(t,2.400);if(k>0)G({s:Math.max(.01,k),a:c01(k*2),x:110,y:110},()=>app(110,110,160));break}
case 'br-asset-photo':{const k=io2(t,3),v=S(t,.5,.45,.6),o={sw:opt('m')==='s'?E(t,1.400,.35):0};G({a:k,s:.92+.08*k,x:196.500,y:260},()=>{if(v<=0)dual(0,1,16,20,PW,PHH,{fr:1});else{if(v<1)dual(0,1,16,20,PW,PHH,{fr:1});G({a:1},()=>dual(0,1,16,20,PW,PHH,Object.assign({ps:1,pp:(1-v)*8},o)))}});break}
case 'br-asset-timer':{const s=+(opt('s')||120),n=Math.max(0,s-Math.max(0,t-.4)),h=n<=10,k=io2(t,5);G({a:k,s:(h?1+.08*Math.pow(n%1,2):1),x:150,y:70},()=>tm(mmss(n),150,98,84,900,h?RD:W));break}
case 'br-asset-late':{const k=io(t,2.400),o=opt('m2')==='o',s=o?T('제시간에!'):T('5분 늦음'),w=tw(s,24,800)+82;if(k>0)G({s:Math.max(.01,k),x:130,y:45},()=>{lu(()=>{rr(130-w/2,18,w,54,27,o?W:'#1c1c1f');q(o?'chk':'clock',130-w/2+33,45,27,o?BK:W,{w:2.400})});tm(s,130+17,53.500,24,800,o?BK:W)});break}
case 'br-asset-shutter':{const k=io(t,2.400);if(k>0)G({s:Math.max(.01,k)*(1-.12*pr(t,1.200)),x:90,y:90},()=>lu(()=>cir(90,90,66,null,W,11)));break}
case 'br-asset-realmoji':{const e=+(opt('e')||0),k=io(t,2.600),v=S(t,.45,.45,.5);if(k>0)G({s:Math.max(.01,k),x:120,y:120},()=>{rm(0,null,112,108,84);if(v>0)G({s:Math.max(.01,v),x:172,y:176},()=>tm(EMJ[e],172,200,70,400))});break}
case 'br-asset-realmojis':{const e=1-E(t,2.350,.3);G({a:e},()=>[0,1,2,3].forEach(i=>{const k=S(t,.2+i*.12,.45,.55),x=62+i*64;if(k>0)G({s:Math.max(.01,k),x,y:58},()=>{if(i<3)rm(i+1,[3,0,4][i],x,58,40);else{lu(()=>{cir(x,58,42,BK);cir(x,58,40,'#1c1c1f')});tm('3+',x,68,27,700)}})}));break}
case 'br-asset-send':{const k=io2(t,2.400),g=E(t,1.500,.35),s=T('보내기'),w=tw(s,46,900);G({a:k,dx:-30*(1-k)},()=>{tm(s,128,71,46,900);G({dx:60*g,a:1-g},()=>lu(()=>q('go',128+w/2+34,55,40,W,{f:W})))});break}
case 'br-asset-lock':{const k=io2(t,2.800);G({a:k,s:.95+.05*k,x:196.500,y:260},()=>{blur(()=>dual(0,1,16,20,PW,PHH),16,20,PW,PHH,20);G({a:S(t,.5,.4,1)},()=>{lu(()=>q('eyex',196.500,180,44,W,{w:2}));tm(T('올려야 볼 수 있어요'),196.500,234,20,700);btn(118,264,157,46,T('비리얼 올리기'),{w:1,r:14})})});break}
case 'br-asset-push':{const k=S(t,.15,.5,.85)-E(t,2.550,.3);G({dy:-120*(1-k)},()=>push(16,PN[opt('nt')](),{op:1}));break}
case 'br-asset-comment':{const k=io2(t,2.600);G({a:k,dx:-40*(1-k)},()=>{lb(()=>rr(14,12,365,76,20,'#1c1c1f'));av(2,50,50,20);tl(un(2),82,45,16,700);tl('· '+T('5분'),86+tw(un(2),16,700),45,14,400,MU);tl(T('필터 하나 없는데 이 색감이라니'),82,68,16,400,null,'left',285)});break}
case 'br-asset-calendar':{const e=1-E(t,2.600,.3);G({a:e},()=>{lb(()=>rr(8,8,377,404,24,'#0b0b0c'));tm(T('12월'),196.500,42,18,700);for(let d=1;d<=31;d++){const n=d,x=18+(n%7)*CW,y=58+Math.floor(n/7)*CH,k=S(t,.2+d*.03,.4,.7);if(k>0)G({s:Math.max(.01,k),x:x+24,y:y+32},()=>cell(d,x,y,CW-3,CH-4,String(d),{e:d===4||d===17}))}});break}
default:{const k=io2(t,2.600),c=opt('c')==='b'?BK:W;G({a:k,s:.9+.1*k,x:150,y:50},()=>tm('BeReal.',150,68,56,800,c));}}},K.one('jn_br-asset-logo',['br-asset-logo','br-asset-icon','br-asset-photo','br-asset-timer','br-asset-late','br-asset-shutter','br-asset-realmoji','br-asset-realmojis','br-asset-send','br-asset-lock','br-asset-push','br-asset-comment','br-asset-calendar'],[{parts:[.7,2.100],opts:[seg('c','색',[['','흰색'],['b','검은색']])]},
 {parts:[.7,1.900]},
 {parts:[1,2.500],opts:[seg('m','동작',[['','그대로'],['s','앞뒤 바뀜']])]},
 {parts:[.7,4.500],opts:[seg('s','시작 시간',[['','2:00'],['60','1:00'],['12','0:12']])]},
 K.ren({parts:[.7,1.900],opts:[seg('m','종류',[['','늦음'],['o','제시간']])]},{"m":"m2"}),
 {parts:[.7,1.900]},
 {parts:[1,2.100],opts:[seg('e','이모지',EM)]},
 {parts:[1,2.300]},
 {parts:[.7,1.900]},
 {parts:[1,2.300]},
 {parts:[.7,2.500],opts:[NK]},
 {parts:[.7,2.100]},
 {parts:[1.700,2.550]}]));
K.acts('jn_br-asset-logo',[['br-asset-logo','로고'],['br-asset-icon','앱 아이콘'],['br-asset-photo','앞뒤 사진 카드'],['br-asset-timer','2분 타이머'],['br-asset-late','지각·제시간 표시'],['br-asset-shutter','촬영 단추'],['br-asset-realmoji','RealMoji'],['br-asset-realmojis','RealMoji 겹친 줄'],['br-asset-send','보내기 글자'],['br-asset-lock','올려야 볼 수 있어요'],['br-asset-push','푸시 알림'],['br-asset-comment','댓글 한 줄'],['br-asset-calendar','달력 한 달']],{'br-asset-logo':{dur:2.6,parts:[0.7,2.1],box:[300,100],spec:{"el":"BeReal. 글자","steps":"흐리게 나타나며 살짝 커짐","enter":"없음","hold":"","exit":"로고"},rl:null,ond:0,poster:null,k:["c:,b"]},
'br-asset-icon':{dur:2.4,parts:[0.7,1.9],box:[220,220],spec:{"el":"앱 아이콘","steps":"작은 점에서 튀어나오며 커짐","enter":"없음","hold":"","exit":"아이콘"},rl:null,ond:0,poster:null,k:[]},
'br-asset-photo':{dur:3,parts:[1,2.5],box:[393,520],spec:{"el":"큰 사진, 작은 사진","steps":"큰 사진이 떠오르고 작은 사진이 모서리에 튀어나와 붙음","enter":"없음","hold":"","exit":"앞뒤 사진"},rl:null,ond:0,poster:null,k:["m:,s"]},
'br-asset-timer':{dur:5,parts:[0.7,4.5],box:[300,140],spec:{"el":"줄어드는 숫자","steps":"1초마다 숫자가 바뀌고 10초부터 빨갛게 뜀","enter":"없음","hold":"","exit":"타이머"},rl:null,ond:0,poster:null,k:["s:,60,12"]},
'br-asset-late':{dur:2.4,parts:[0.7,1.9],box:[260,90],spec:{"el":"시계나 체크, 글","steps":"알약 모양이 튀어나옴","enter":"없음","hold":"","exit":"표시"},rl:null,ond:0,poster:null,k:["m2:,o"]},
'br-asset-shutter':{dur:2.4,parts:[0.7,1.9],box:[180,180],spec:{"el":"흰 고리","steps":"나타난 뒤 눌리면 작아졌다 돌아옴","enter":"없음","hold":"","exit":"촬영 단추"},rl:null,ond:0,poster:null,k:[]},
'br-asset-realmoji':{dur:2.6,parts:[1,2.1],box:[240,240],spec:{"el":"동그란 셀카, 이모지","steps":"셀카가 튀어나오고 이모지가 뒤따라 붙음","enter":"없음","hold":"","exit":"RealMoji"},rl:null,ond:0,poster:null,k:["e:,1,2,3,4,5"]},
'br-asset-realmojis':{dur:2.8,parts:[1,2.3],box:[320,130],spec:{"el":"셀카 세 개, 더 보기 숫자","steps":"얼굴이 하나씩 튀어나와 겹침","enter":"없음","hold":"","exit":"반응 줄"},rl:null,ond:0,poster:null,k:[]},
'br-asset-send':{dur:2.4,parts:[0.7,1.9],box:[300,110],spec:{"el":"보내기, 화살표","steps":"글자가 왼쪽에서 밀려 들어오고 화살표가 튀어나감","enter":"없음","hold":"","exit":"보내기"},rl:null,ond:0,poster:null,k:[]},
'br-asset-lock':{dur:2.8,parts:[1,2.3],box:[393,520],spec:{"el":"흐린 사진, 안내, 단추","steps":"흐린 사진 위에 안내와 단추가 나타남","enter":"없음","hold":"","exit":"가려진 사진"},rl:null,ond:0,poster:null,k:[]},
'br-asset-push':{dur:3,parts:[0.7,2.5],box:[393,110],spec:{"el":"앱 아이콘, 글","steps":"위에서 내려왔다가 올라감","enter":"없음","hold":"","exit":"알림"},rl:null,ond:0,poster:null,k:["nt:,p,r,c,m"]},
'br-asset-comment':{dur:2.6,parts:[0.7,2.1],box:[393,100],spec:{"el":"프로필 사진, 이름, 댓글","steps":"왼쪽에서 밀려 들어옴","enter":"없음","hold":"","exit":"댓글"},rl:null,ond:0,poster:null,k:[]},
'br-asset-calendar':{dur:3,parts:[1.7,2.55],box:[393,420],spec:{"el":"달 이름, 날짜 사진","steps":"날짜 칸이 하나씩 튀어나와 채워짐","enter":"없음","hold":"","exit":"한 달 달력"},rl:null,ond:0,poster:null,k:[]}});
})();
