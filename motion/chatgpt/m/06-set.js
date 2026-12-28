/* 06 설정, 개인 맞춤, 모델 고르기, 테마, 요금제 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{hit,pr,seq,AP,push,over}=FO,{V,menu,home,more,sets,per,LV,model,plan}=GM,D=(p,o)=>Object.assign({parts:p},o);
/* 설정: 한 모션. 고른 동작에 따라 이어 그림 */
V(6,'settings','설정',2.800,'프로필, 설정 줄|아래에서 올라오며 줄이 차례로 나타남|더 보기|설정',2,t=>{switch((K.O.opt||{})['jn_cg-set-settings']){
case 'cg-set-model':{const a=.5,b=1.500,n=+(opt('n')||2),v=n*E(t,b,.9);const k=S(t,a,.45,.95)*(1-S(t,3.600,.4,1)),e=LV()[t>b?Math.round(v):0];home({k:1,y:KT-6+(816-KT)*0,c:{md:[e[0].split(' Sol')[0],e[1]],cu:null}});kb(1);model(k,v,{p:IO(t,b-.1,b+1,.12)});hit(120,KT-31,t,a);touch(43+v*76.700,485,IO(t,b-.15,b+1.050,.12));break}
case 'cg-set-tone':{const a=.6,b=1.900,k=S(t,a+.03,.38,.75)*(1-E(t,b+.05,.16));per({p:pr(t,a),st:t>b+.1?T('친근한'):T('기본')});menu(k,360,160,190,[T('기본'),T('전문적'),T('친근한'),T('솔직한'),T('독특한'),T('효율적'),T('냉소적')].map((s,i)=>[s,i===(t>b?2:0)?'ok':'']),{r:1,pi:2,p:pr(t,b)});hit(200,142,t,a);hit(240,278,t,b);break}
case 'cg-set-memory':{const x=opt('dir')==='x',a=.7,k=S(t,a,.32,.9);per({m0:x?k:1-k});hit(337,448,t,a);break}
case 'cg-set-theme':{const a=.8,k=E(t,a,.8),O=K.O,d=O.dark,x=opt('dir')==='x';O.dark=x;home();if(k>0){O.dark=!x;const g=K.c();g.save();g.beginPath();g.arc(196.500,790,k*960,0,7);g.clip();home();g.restore()}O.dark=d;K.bc=(k>.85?!x:x)?'#fff':'#000';break}
case 'cg-set-plan':{const n=+(opt('n2')||3),a=1.500,v=lerp(2,n,E(t,a,.45));plan({v,ap:seq(t,.2,.05)});hit(76.500+n*80,285,t,a);break}
case 'cg-set-done':{const k=S(t,.5,.5,.85)*(1-E(t,2.700,.35));home();GM.ban(k);break}
default:{const a=.6,k=S(t,a,.45,1);FO.up(k,()=>more({p1:pr(t,a)}),()=>sets({ap:seq(t,a+.12,.08)}));hit(355,82,t,a);}}},K.one('jn_cg-set-settings',['cg-set-settings','cg-set-model','cg-set-tone','cg-set-memory','cg-set-theme','cg-set-plan','cg-set-done'],[D([.6,2]),
 D([.5,3.500],{opts:[seg('n','고를 모델',[['1','Sol Medium'],['','Sol High'],['3','Astra Light'],['4','Astra Medium']])]}),
 D([.6,2.700]),
 D([.6,1.500],{opts:[DIR('끄기','켜기')]}),
 D([.7,2.100],{opts:[DIR('다크로','라이트로')]}),
 K.ren(D([1.200,3],{opts:[seg('n','고를 요금제',[['','Pro'],['1','Go'],['0','Free']])]}),{"n":"n2"}),
 D([.8,2.600])]));
K.acts('jn_cg-set-settings',[['cg-set-settings','설정 열기'],['cg-set-model','모델·추론 수준 고르기'],['cg-set-tone','말투 바꾸기'],['cg-set-memory','저장된 메모리 끄기'],['cg-set-theme','라이트에서 다크로'],['cg-set-plan','요금제 넘겨 보기'],['cg-set-done','답변 완료 알림']],{'cg-set-settings':{dur:2.8,parts:[0.6,2],box:[393,852],spec:{"el":"프로필, 설정 줄","steps":"아래에서 올라오며 줄이 차례로 나타남","enter":"더 보기","hold":"","exit":"설정"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-set-model':{dur:4.6,parts:[0.5,3.5],box:[393,852],spec:{"el":"모델 이름, 막대, 목록","steps":"막대를 끌면 이름과 체크가 한 칸씩 바뀜","enter":"Instant","hold":"","exit":"고른 모델"},rl:null,ond:0,poster:null,k:["n:1,,3,4","ly:,bg,ph,tx,ui"]},
'cg-set-tone':{dur:3.6,parts:[0.6,2.7],box:[393,852],spec:{"el":"기본 스타일 줄, 풍선 메뉴","steps":"메뉴에서 고르면 오른쪽 글이 바뀜","enter":"기본","hold":"","exit":"친근한"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-set-memory':{dur:2.2,parts:[0.6,1.5],box:[393,852],spec:{"el":"스위치","steps":"스위치가 옆으로 미끄러지며 색이 바뀜","enter":"켜짐","hold":"","exit":"꺼짐"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'cg-set-theme':{dur:3,parts:[0.7,2.1],box:[393,852],spec:{"el":"홈 화면","steps":"아래쪽에서 원이 퍼지듯 어두워짐","enter":"라이트","hold":"","exit":"다크"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'cg-set-plan':{dur:4.2,parts:[1.2,3],box:[393,852],spec:{"el":"요금제 이름, 기능, 가격","steps":"알약이 옮겨 가며 내용이 옆으로 넘어감","enter":"Plus","hold":"","exit":"다른 요금제"},rl:null,ond:0,poster:null,k:["n2:,1,0","ly:,bg,ph,tx,ui"]},
'cg-set-done':{dur:3.4,parts:[0.8,2.6],box:[393,852],spec:{"el":"앱 아이콘, 제목, 내용","steps":"위에서 내려와 잠시 머문 뒤 올라감","enter":"홈","hold":"","exit":"알림"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();
