/* 04 음성 대화: 목소리 고르기, 연결, 듣기·말하기, 끝내기 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{hit,pr,seq,AP,push,over}=FO,{P,V,bg,cb,ph,lay,len,menu,li,orb,home,room,vdock,vpick}=GM,D=(p,o)=>Object.assign({parts:p},o);
const SY=[['con','연결 중'],['lis','듣는 중'],['gen','응답 생성 중'],['spk','말하는 중']],amp=(s,t)=>s==='lis'?.35+.35*Math.abs(Math.sin(t*3.100)*Math.sin(t*1.700)):s==='spk'?.3+.7*Math.abs(Math.sin(t*7)*Math.sin(t*2.300)):s==='gen'?.15+.15*Math.sin(t*5):0,
 full=(s,t,o)=>{o=o||{};bg();cb('menu',38,82);cb('sl',355,82);G({a:s==='con'?.55:1},()=>orb(196.500,390,94*(o.z==null?1:o.z),t,amp(s,t)));const e=SY.find(e=>e[0]===s);G({a:o.a},()=>tm(o.l||T(e[1]),196.500,540,17,400,P.sb()));vdock(o)};
V(4,'state','상태별 구름 원',4,'구름 원, 상태 글|상태마다 숨 쉬는 빠르기와 크기가 다름|구름 원|구름 원',3,t=>full(opt('st')||'lis',t),D([.2,3.800],{opts:[seg('st','상태',[['con','연결 중'],['','듣는 중'],['gen','응답 생성 중'],['spk','말하는 중']])],loop:1}));
/* 음성 대화: 한 모션. 고른 동작에 따라 이어 그림 */
V(4,'start','음성 대화',4.200,'음성 단추, 구름 원, 상태 글|구름 원이 커지며 나타나고 연결 중에서 듣는 중으로 바뀜|홈|듣는 중',2,t=>{switch((K.O.opt||{})['jn_cg-voice-start']){
case 'cg-voice-talk':{const a=2,k=S(t,a,.6,.95),u=c01(k),R=lay([['p',T('15분이면 되는 토마토 달걀볶음 어때요?')],['li',T('토마토 2개, 달걀 3개면 충분해요')],['li',T('센 불에 달걀부터 반만 익히세요')]]),n=(t-a-1.300)*34,N=len(R),s=t<a?'lis':n<=0?'gen':'spk';if(u<1)full('lis',t,{z:0,a:1-u});if(u>0)G({a:K.ts(u)},()=>{room([{me:1,x:T('오늘 저녁 메뉴 하나만 추천해 줘'),k:S(t,a+.5,.42,.9)},n<=0?{ph:'dot',t,k:S(t,a+.6,.3,1)}:{R,n,ak:0}],{cp:0,b:104,sl:1});vdock();tm(T(SY.find(e=>e[0]===s)[1]),196.500,744,13,400,P.sb())});orb(196.500,lerp(390,690,k),lerp(94,36,k),t,amp(s,t));break}
case 'cg-voice-mute':{const a=.8,k=E(t,a,.22);full(k>.5?'con':'lis',t,{pm:pr(t,a),mu:k,l:k>.5?T('음소거됨'):null});hit(285,791,t,a);break}
case 'cg-voice-end':{const a=.8,k=E(t,a+.05,.35);if(k<1)full('lis',t,{px:pr(t,a),z:1-.8*k,a:1-k});if(k>0)G({a:k},()=>home());hit(345,791,t,a);break}
case 'cg-voice-pick':{const a=.4,b=1.700,c=2.700,u=E(t,b,.4),v=E(t,c,.4);home();vpick(S(t,a,.45,.95),{i:0,u:u+v});const f=(s)=>touch(lerp(290,110,E(t,s,.35)),500,IO(t,s-.12,s+.38,.1));f(b);f(c);break}
default:{const a=.6,u=E(t,a+.05,.25),s=t<2?'con':'lis';if(u<1)home({p1:pr(t,a)});if(u>0)G({a:K.ts(u)},()=>full(s,t,{z:.3+.7*S(t,a+.05,.55,.75),a:s==='con'?1:E(t,2,.25)}));hit(355,82,t,a);}}},K.one('jn_cg-voice-start',['cg-voice-start','cg-voice-talk','cg-voice-mute','cg-voice-end','cg-voice-pick'],[D([.6,3.200]),
 D([.3,6.800]),
 D([.7,2.200]),
 D([.7,1.800]),
 D([.4,3.600])]));
K.acts('jn_cg-voice-start',[['cg-voice-start','음성 대화 시작'],['cg-voice-talk','묻고 답하는 한 번의 대화'],['cg-voice-mute','음소거 켜기'],['cg-voice-end','음성 대화 끝내기'],['cg-voice-pick','목소리 고르기']],{'cg-voice-start':{dur:4.2,parts:[0.6,3.2],box:[393,852],spec:{"el":"음성 단추, 구름 원, 상태 글","steps":"구름 원이 커지며 나타나고 연결 중에서 듣는 중으로 바뀜","enter":"홈","hold":"","exit":"듣는 중"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-voice-talk':{dur:7.6,parts:[0.3,6.8],box:[393,852],spec:{"el":"구름 원, 말풍선, 답변","steps":"듣던 원이 작아져 아래로 내려가고 말한 내용과 답변이 글로 남음","enter":"듣는 중","hold":"","exit":"말하는 중"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-voice-mute':{dur:3,parts:[0.7,2.2],box:[393,852],spec:{"el":"마이크 단추, 빨간 줄","steps":"마이크에 빨간 줄이 그어지고 구름 원이 잔잔해짐","enter":"듣는 중","hold":"","exit":"음소거됨"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-voice-end':{dur:2.8,parts:[0.7,1.8],box:[393,852],spec:{"el":"X 단추, 구름 원","steps":"원이 작아지며 사라지고 홈으로 돌아감","enter":"듣는 중","hold":"","exit":"홈"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-voice-pick':{dur:4.6,parts:[0.4,3.6],box:[393,852],spec:{"el":"목소리 이름, 점, 언어·속도, 시작 단추","steps":"판이 올라오고 옆으로 넘기면 이름과 점이 옮겨 감","enter":"홈","hold":"","exit":"고른 목소리"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();
