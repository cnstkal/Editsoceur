/* 07 따로 저장하는 부품 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{hit,pr,seq,AP,push,over}=FO,{P,BL,F,q,logo,app,bg,comp,drawR,dotk,shim,ub,bub,menu,orb,MO,card,image,an,AO,imgs}=GM,D=(p,o)=>Object.assign({parts:p},o);
const pop=(t,a,x,y,f)=>{const k=S(t,a,.45,.65);G({s:.6+.4*k,a:c01(k*1.500),x,y},f)};
GM.ban=k=>{if(k<=.003)return;G({dy:-120*(1-k)},()=>{lb(()=>shade(24,8,'rgba(0,0,0,.18)',()=>rr(12,58,369,76,26,GM.D()?'rgba(44,44,46,.97)':'rgba(250,250,252,.97)')));app(48,96,42);tl('ChatGPT',80,90,15,600,P.tx());tl(T('마라톤 훈련 계획: 답변이 준비됐어요'),80,111,15,400,P.tx());tl(T('지금'),365-tw(T('지금'),13,400),89,13,400,P.sb())})};
/* 교체용 부품: 한 모션. 고른 동작에 따라 이어 그림 */
F('logo','교체용 부품',[240,240],2.200,'로고|돌면서 나타남',t=>{switch((K.O.opt||{})['jn_cg-asset-logo']){
case 'cg-asset-orb':{return orb(140,140,100*S(t,.1,.5,.8),t,opt('m2')?.3+.7*Math.abs(Math.sin(t*7)*Math.sin(t*2.300)):.1);break}
case 'cg-asset-bubble':{const s=T('마라톤 훈련 계획 짜 줘'),u=ub(s);pop(t,.2,375-u.w/2,34+u.h/2,()=>bub(s,34));break}
case 'cg-asset-answer':{return drawR(an(opt('an')),12,(t-.2)*46);break}
case 'cg-asset-composer':{const y=ty(t,.5,T('마라톤 훈련 계획 짜 줘'),9);comp(112,{k:1,s:y.s,cu:t,act:y.s?'go':'w'});break}
case 'cg-asset-shimmer':{return shim({'':T('생각 중'),w:T('웹 검색 중'),i:T('이미지 만드는 중')}[opt('m3')||''],20,37,t,22);break}
case 'cg-asset-dot':{return G({s:3,x:50,y:50},()=>dotk(50,50,t));break}
case 'cg-asset-actions':{return GM.F&&['copy','vol','like','dis','redo','share'].forEach((e,i)=>{const k=S(t,.2+i*.06,.4,.7);lu(()=>G({s:.5+.5*k,a:c01(k),x:60+i*54,y:30},()=>q(e,60+i*54,30,24,P.tx())))});break}
case 'cg-asset-send':{const i=Math.min(2,Math.floor(t/.95)),u=t-i*.95,k=S(t,i*.95+.02,.35,.65);G({s:2.200*(.7+.3*k),x:60,y:60},()=>lu(()=>{cir(60,60,19,i===2?P.tx():BL);q(['wave','up','stop'][i],60,60,i===2?18:21,i===2?P.bg():'#fff')}));break}
case 'cg-asset-menu':{return menu(S(t,.2,.38,.72),260,12,240,[[T('공유'),'share'],[T('이름 바꾸기'),'pen'],[T('고정'),'pin'],[T('프로젝트로 이동'),'fol'],[T('보관'),'arc'],0,[T('삭제'),'del',1]],{r:1});break}
case 'cg-asset-card':{const L=MO(),e=L.find(e=>e[0]===opt('n'))||L[1];pop(t,.2,100,70,()=>card(e,15.700,14));break}
case 'cg-asset-image':{return G({dx:0,dy:0},()=>image({im:2,u:E(t,2.200,1.200),t,w:300,h:300},20));break}
case 'cg-asset-push':{return G({dy:-46},()=>GM.ban(S(t,.2,.5,.85)));break}
default:{const k=S(t,.2,.6,.7);G({s:.5+.5*k,a:c01(k*1.500),x:120,y:120},()=>opt('m')?app(120,120,150):logo(120,120,150,null,-1.200*(1-k)));}}},K.one('jn_cg-asset-logo',['cg-asset-logo','cg-asset-orb','cg-asset-bubble','cg-asset-answer','cg-asset-composer','cg-asset-shimmer','cg-asset-dot','cg-asset-actions','cg-asset-send','cg-asset-menu','cg-asset-card','cg-asset-image','cg-asset-push'],[D([.8,1.700],{opts:[seg('m','모양',[['','로고만'],['i','앱 아이콘']])]}),
 K.ren(D([.6,3.700],{opts:[seg('m','모습',[['','듣는 중'],['s','말하는 중']])]}),{"m":"m2"}),
 D([.7,1.600]),
 D([.3,4.900],{opts:[AO]}),
 D([.4,3.300]),
 K.ren(D([.2,2.800],{opts:[seg('m','글',[['','생각 중'],['w','웹 검색 중'],['i','이미지 만드는 중']])]}),{"m":"m3"}),
 D([.2,1.800]),
 D([.8,1.700]),
 D([.4,2.600]),
 D([.6,1.700]),
 D([.7,1.600],{opts:[seg('n','카드',[['','프로젝트'],['space','스페이스'],['imgs','이미지'],['codex','Codex'],['plug','플러그인']])]}),
 D([.3,3.500]),
 D([.7,2.200])]));
K.acts('jn_cg-asset-logo',[['cg-asset-logo','로고'],['cg-asset-orb','음성 구름 원'],['cg-asset-bubble','질문 말풍선'],['cg-asset-answer','답변 한 덩이'],['cg-asset-composer','입력창'],['cg-asset-shimmer','빛나는 상태 글'],['cg-asset-dot','숨 쉬는 점'],['cg-asset-actions','답변 도구 줄'],['cg-asset-send','전송 단추'],['cg-asset-menu','채팅 메뉴'],['cg-asset-card','더 보기 카드'],['cg-asset-image','그림이 만들어지는 칸'],['cg-asset-push','답변 완료 알림']],{'cg-asset-logo':{dur:2.2,parts:[0.8,1.7],box:[240,240],spec:{"el":"로고","steps":"돌면서 나타남","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["m:,i"]},
'cg-asset-orb':{dur:4,parts:[0.6,3.7],box:[280,280],spec:{"el":"구름 원","steps":"구름이 흐르며 숨을 쉼","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["m2:,s"]},
'cg-asset-bubble':{dur:2,parts:[0.7,1.6],box:[393,110],spec:{"el":"말풍선","steps":"톡 튀어나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'cg-asset-answer':{dur:5.6,parts:[0.3,4.9],box:[393,330],spec:{"el":"글, 목록, 표, 코드, 그래프, 이메일","steps":"한 글자씩 나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["an:,tb,code,ch,em"]},
'cg-asset-composer':{dur:4,parts:[0.4,3.3],box:[393,130],spec:{"el":"입력창, 글자, 전송 단추","steps":"글이 써짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'cg-asset-shimmer':{dur:3,parts:[0.2,2.8],box:[260,60],spec:{"el":"상태 글","steps":"빛이 왼쪽에서 오른쪽으로 지나감","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["m3:,w,i"]},
'cg-asset-dot':{dur:2,parts:[0.2,1.8],box:[100,100],spec:{"el":"점","steps":"작아졌다 커짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'cg-asset-actions':{dur:2.2,parts:[0.8,1.7],box:[393,60],spec:{"el":"여섯 단추","steps":"왼쪽부터 나타남","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'cg-asset-send':{dur:3,parts:[0.4,2.6],box:[120,120],spec:{"el":"음성, 보내기, 멈추기","steps":"모양이 차례로 바뀜","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'cg-asset-menu':{dur:2.2,parts:[0.6,1.7],box:[280,340],spec:{"el":"메뉴 줄","steps":"퍼지며 나타남","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'cg-asset-card':{dur:2,parts:[0.7,1.6],box:[200,140],spec:{"el":"이름, 색 아이콘","steps":"톡 튀어나옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:["n:,space,imgs,codex,plug"]},
'cg-asset-image':{dur:4.2,parts:[0.3,3.5],box:[340,340],spec:{"el":"파스텔 구름, 그림","steps":"흐릿하다가 또렷해짐","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]},
'cg-asset-push':{dur:2.8,parts:[0.7,2.2],box:[393,100],spec:{"el":"앱 아이콘, 제목, 내용","steps":"위에서 내려옴","enter":"빈 자리","hold":"","exit":"부품"},rl:null,ond:0,poster:null,k:[]}});
})();
