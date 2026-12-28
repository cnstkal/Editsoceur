/* ── 10 도구 막대 ── */
(function(){
const {lerp,E,S,IO,L,G,rr,tw,touch,press}=K,{mid}=FID,{W,c01,lu,F,V,seg,web,BY,bar,url,more,IOe,tp}=SF,op=SF.opt;
const LS=seg('lay','주소창 배치',[['','축소'],['b','하단'],['t','상단']]),lay=()=>op('lay')||'c';
/* 도구 막대: 한 모션. 고른 동작에 따라 이어 그림 */
V(10,'safari-scroll-hide-toolbar','도구 막대',4.400,'주소창, 도구 막대, 웹페이지|아래로 밀면 버튼이 사라지고 주소창이 작은 알약이 됨 → 위로 밀면 다시 펼쳐짐|펼친 도구 막대|펼친 도구 막대',1,t=>{switch((K.O.opt||{})['jn_safari-scroll-hide-toolbar']){
case 'safari-layout-switch':{const n=t<1.700?0:t<3.500?1:2,a=[0,1.700,3.500][n],k=n?S(t,a,.5,.88):1,l=['c','b','t'];web(0,{top:lerp(62,112,n===2?c01(k):0)});if(n&&k<1)bar({lay:l[n-1],a:1-c01(k*2.500),dy:20*k});bar({lay:l[n],a:n?c01(k*2-.4):1,dy:n===2?0:(1-k)*30});lu(()=>{const s=[L('축소','Compact'),L('하단','Bottom'),L('상단','Top')][n],w=tw(s,17,700)+44;if(op('nm')!=='n')G({a:.95},()=>{rr(196.500-w/2,405,w,42,21,'rgba(20,20,24,.82)');mid(s,196.500,432,17,700,W)})});break}
case 'safari-more-menu':{const a=.5,b=2.100;web(0);bar({p:{more:press(t,a-.15)}});more(S(t,a,.42,.8)-S(t,b,.32,1));tp(336,BY,t,a);tp(70,260,t,b);break}
default:{const a=IOe(t,.4,1)*320-IOe(t,2.500,.8)*160,k=S(t,.65,.45,.95)-S(t,2.650,.45,.9),l=lay();web(0,{sc:a,top:l==='t'?lerp(112,62,c01(k)):null});bar({k,lay:l});touch(200,600-210*IOe(t,.4,.6),IO(t,.2,1.050,.12));touch(200,380+170*IOe(t,2.500,.6),IO(t,2.300,3.150,.12));}}},K.one('jn_safari-scroll-hide-toolbar',['safari-scroll-hide-toolbar','safari-layout-switch','safari-more-menu'],[{parts:[.4,3.400],opts:[LS]},
 {parts:[1.700,4.400],opts:[seg('nm','이름표',[['','보이기'],['n','숨기기']])]},
 {parts:[.5,2.500]}]));
K.acts('jn_safari-scroll-hide-toolbar',[['safari-scroll-hide-toolbar','스크롤하면 작아지고 멈추면 돌아오기'],['safari-layout-switch','주소창 배치 바꾸기 (축소·하단·상단)'],['safari-more-menu','더 보기 메뉴 열기·닫기']],{'safari-scroll-hide-toolbar':{dur:4.4,parts:[0.4,3.4],box:[393,852],spec:{"el":"주소창, 도구 막대, 웹페이지","steps":"아래로 밀면 버튼이 사라지고 주소창이 작은 알약이 됨 → 위로 밀면 다시 펼쳐짐","enter":"펼친 도구 막대","hold":"","exit":"펼친 도구 막대"},rl:null,ond:0,poster:null,k:["lay:,b,t","ly:,web,ui"]},
'safari-layout-switch':{dur:5.4,parts:[1.7,4.4],box:[393,852],spec:{"el":"세 가지 주소창 배치","steps":"축소 → 하단 → 상단 배치로 차례로 바뀜","enter":"축소 배치","hold":"","exit":"상단 배치"},rl:null,ond:0,poster:null,k:["nm:,n","ly:,web,ui"]},
'safari-more-menu':{dur:3,parts:[0.5,2.5],box:[393,852],spec:{"el":"더 보기 버튼, 메뉴 목록","steps":"버튼을 누름 → 메뉴가 버튼에서 자라나듯 펼쳐짐 → 밖을 누르면 줄어들며 닫힘","enter":"주소창","hold":"","exit":"주소창"},rl:null,ond:0,poster:null,k:["ly:,web,ui"]}});
F(10,'safari-toolbar','도구 막대만 (기본·누름·켜짐 상태)',[393,150],3.200,'주소창, 뒤로, 앞으로, 더 보기|버튼을 누르면 살짝 커졌다 돌아옴 → 뒤로·앞으로 버튼이 켜지거나 꺼짐|기본 상태|바뀐 상태',2,t=>{const n=op('tb'),l=lay(),a=1.200,k=E(t,a,.2);G({dy:l==='c'?-720:-(l==='t'?700:690)},()=>{if(l==='t')G({dy:660},()=>0);bar({lay:l,back:n==='b'?(t>a?1:0):1,fwd:n==='f'&&t>a?1:0,fk:l==='c'&&n==='f'?S(t,a,.45,.85):0,p:n?{}:{back:press(t,a-.15),more:press(t,a+.65),url:press(t,a+.25),share:press(t,a+.4)}})});void k},{opts:[seg('tb','동작',[['','버튼 눌림'],['b','뒤로 버튼 켜짐'],['f','앞으로 버튼 켜짐']]),LS]});
})();
