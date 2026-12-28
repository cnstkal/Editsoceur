/* 디스코드 모션 7: 따로 쓰는 부품 */
(function(){
const {S,E,G,T,O,lerp,clip,rr,cir}=K,{F,c,c01,opt,seg,q,tl,pic,BR,RD,GN,nm,av}=DM,now=T('오후 9:41'),ME=seg('me','보낸 사람',[['','상대'],['1','나']]),out=(t,d)=>1-E(t,d-.3,.25),card=(x,y,w,h,f)=>{K.shade(20,6,'rgba(0,0,0,.25)',()=>rr(x,y,w,h,10,c('b1'),c('ln'),1));f()};
/* 교체용 부품: 한 모션. 고른 동작에 따라 이어 그림 */
F('message','교체용 부품',[560,110],2.6,'메시지|한 줄이 올라옴|아래에서 올라옴',t=>{switch((K.O.opt||{})['jn_dc-asset-message']){
case 'dc-asset-reaction':{const k=S(t,.15,.35,.5),n=t>1.100?4:3,b=S(t,1.100,.3,.5);G({a:c01(k*2)*out(t,2.4),s:.5+.5*k,x:110,y:55},()=>{rr(30,22,160,66,18,c('b3'));rr(30,22,160,66,18,'rgba(88,101,242,.25)',BR,2.500);G({s:t>1.100?.7+.3*b:1,x:76,y:55},()=>tl('🔥',76,69,38,400,null,'center'));tl(String(n),140,68,36,700,opt('th')==='l'?'#4752c4':'#c9cdfb','center')});break}
case 'dc-asset-typing':{const k=S(t,.1,.3,.9);G({a:c01(k)*out(t,3)},()=>card(10,10,320,50,()=>{[0,1,2].forEach(i=>cir(34+i*14,36-4*Math.max(0,Math.sin(t*6-i*.8)),5,c('tx')));tl(nm(1),82,41,15.500,700,c('hd'));tl(T('님이 입력하는 중이에요…'),84+K.tw(nm(1),15.500,700),41,15.500,400)}));break}
case 'dc-asset-toast':{const k=S(t,.15,.4,.85),e=E(t,2.6,.3);G({a:c01(k*2)*(1-e),dx:60*(1-k)+60*e},()=>DM.toast(14,12));break}
case 'dc-asset-call':{const a=S(t,.1,.4,.7)*out(t,3.4),x=20,y=20;G({a:c01(a*1.500),s:.85+.15*a,x:150,y:190},()=>{K.shade(24,8,'rgba(0,0,0,.35)',()=>rr(x,y,260,340,14,c('b2'),c('ln'),1));const u=t*1.100%1;G({a:1-u},()=>cir(150,y+108,56+26*u,null,GN,2.500));av(1,96,y+54,108);tl(nm(1),150,y+212,22,700,c('hd'),'center');tl(T('전화가 왔어요…'),150,y+238,14.500,400,c('mu'),'center');[[RD,'x',-46],[GN,'phone',46]].forEach(([C,i,d])=>{cir(150+d,y+286,26,C);q(i,150+d,y+286,24,'#fff')})});break}
case 'dc-asset-voice':{const k=S(t,.1,.4,.85);G({a:c01(k*2)*out(t,3.6),s:.9+.1*k,x:210,y:130},()=>DM.tile(1,14,14,392,232,{u:opt('me')?0:1,sp:Math.sin(t*4)>-.2}));break}
case 'dc-asset-server':{const k=S(t,.1,.4,.7),b=S(t,.9,.35,.5);G({a:c01(k*2)*out(t,2.6),s:.7+.3*k,x:90,y:75},()=>{pic('n8',40,25,100,100,28,'서버 사진 1');if(b>0)G({s:b,x:132,y:116},()=>{cir(132,116,23,c('b0'));cir(132,116,18,RD);tl('3',132,124,22,700,'#fff','center')});const h=60*S(t,.4,.35,.85);rr(4,75-h/2,8,h,4,c('hd'))});break}
case 'dc-asset-buttons':{const m=t>1.800;['mic','vidoff','hp','scr','snd','hang'].forEach((k,i)=>{const e=K.en(S,t,.1,i*.07,.4,.7);G({a:c01(e*2)*out(t,3.2),s:(.6+.4*e)*(i?1:1-.08*DM.pr(t,1.750)),x:46+i*65,y:45},()=>{rr(18+i*65,21,56,48,12,k==='hang'?RD:!i&&m?'#4a2327':'#28282d');q(!i&&m?'micoff':k,46+i*65,45,24,!i&&m?'#ff7a80':'#fff')})});break}
case 'dc-asset-mention':{const k=S(t,.15,.4,.65),s='@'+T('나'),w=K.tw(s,38,600);G({a:c01(k*2)*out(t,2.4),s:.7+.3*k,x:150,y:45},()=>{rr(150-w/2-12,16,w+24,58,8,'#3c4270');tl(s,150,58,38,600,'#c9cdfb','center')});break}
default:{const k=S(t,.15,.4,.85);G({a:c01(k)*out(t,2.6),dy:20*(1-k)},()=>card(10,10,540,86,()=>DM.msg({u:opt('me')?0:6,x:T('오늘 밤 9시에 블록 배틀 하실 분?'),n:now},14,28,530)));}}},K.one('jn_dc-asset-message',['dc-asset-message','dc-asset-reaction','dc-asset-typing','dc-asset-toast','dc-asset-call','dc-asset-voice','dc-asset-server','dc-asset-buttons','dc-asset-mention'],[{opts:[ME],own:1},
 {own:1},
 {own:1},
 {opts:[DM.KD],own:1},
 {own:1},
 {opts:[ME],own:1,th:0},
 {own:1},
 {own:1,th:0},
 {own:1,th:0}]));
K.acts('jn_dc-asset-message',[['dc-asset-message','메시지 한 줄'],['dc-asset-reaction','반응 단추'],['dc-asset-typing','입력 중 표시'],['dc-asset-toast','알림 창'],['dc-asset-call','전화 창'],['dc-asset-voice','말하는 사람 칸'],['dc-asset-server','서버 아이콘과 배지'],['dc-asset-buttons','통화 단추 줄'],['dc-asset-mention','멘션 글자']],{'dc-asset-message':{dur:2.6,parts:null,box:[560,110],spec:{"el":"메시지","steps":"한 줄이 올라옴","enter":"아래에서 올라옴","hold":"","exit":"빈 자리"},rl:null,ond:0,poster:null,k:["me:,1","th:,l,a,o"]},
'dc-asset-reaction':{dur:2.4,parts:null,box:[220,110],spec:{"el":"이모지와 숫자","steps":"톡 튀어나옴 → 숫자가 오름","enter":"작은 크기에서 튀어나옴","hold":"","exit":"빈 자리"},rl:null,ond:0,poster:null,k:["th:,l,a,o"]},
'dc-asset-typing':{dur:3,parts:null,box:[340,70],spec:{"el":"점 세 개","steps":"점이 차례로 튐","enter":"서서히 나타남","hold":"","exit":"빈 자리"},rl:null,ond:0,poster:null,k:["th:,l,a,o"]},
'dc-asset-toast':{dur:3,parts:null,box:[370,120],spec:{"el":"알림 창","steps":"옆에서 밀려 들어옴","enter":"오른쪽에서","hold":"","exit":"빈 자리"},rl:null,ond:0,poster:null,k:["nt:,m,v","th:,l,a,o"]},
'dc-asset-call':{dur:3.4,parts:null,box:[300,380],spec:{"el":"전화 온 창","steps":"프로필 둘레가 퍼짐","enter":"커지며 나타남","hold":"","exit":"빈 자리"},rl:null,ond:0,poster:null,k:["th:,l,a,o"]},
'dc-asset-voice':{dur:3.6,parts:null,box:[420,260],spec:{"el":"음성 칸","steps":"초록 테두리가 켜졌다 꺼짐","enter":"커지며 나타남","hold":"","exit":"빈 자리"},rl:null,ond:0,poster:null,k:["me:,1"]},
'dc-asset-server':{dur:2.6,parts:null,box:[180,150],spec:{"el":"서버 아이콘","steps":"아이콘이 뜨고 배지가 튀어나옴","enter":"작은 크기에서 커짐","hold":"","exit":"빈 자리"},rl:null,ond:0,poster:null,k:["th:,l,a,o"]},
'dc-asset-buttons':{dur:3.2,parts:null,box:[420,90],spec:{"el":"마이크·카메라·화면 공유·끊기","steps":"하나씩 나타남 → 마이크를 끔","enter":"차례로 커짐","hold":"","exit":"빈 자리"},rl:null,ond:0,poster:null,k:[]},
'dc-asset-mention':{dur:2.4,parts:null,box:[300,90],spec:{"el":"@이름","steps":"톡 커지며 나타남","enter":"작은 크기에서 커짐","hold":"","exit":"빈 자리"},rl:null,ond:0,poster:null,k:[]}});
})();
