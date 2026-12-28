/* 버디버디 모션 3: 대화창 */
(function(){const {V,E,S,T,G,c01,lerp,TW_,TH_,TP,talk,EW,EH,EP,emo,show,pr,ty,mouse,seg,opt,WHO,who,nm}=BD,k=(t,a)=>E(t,a,.12);
const M=(id,n,d,sp,fn,o)=>V(3,'talk-'+id,n,TW_,TH_,d,sp,2,fn,Object.assign({opts:[]},o)),A=()=>[{w:1,x:T('안녕~ (방긋)')},{w:0,x:T('어 하이하이!!')}];
M('emoticon','이모티콘 고르기',5,'이모티콘 단추 → 창 → 대화 칸|누름 → 창 → 고름 → 보냄|창이 톡 나타남|버디빈이 움직임|창이 닫힘',t=>{const n=+(opt('en')||2),e='('+BA.BN[n]+')',P=EP(n),x=78,y=26;talk({L:A().concat({w:0,x:e,k:k(t,4)}),in:t>2.6&&t<4?e:'',f:1,p:{cool:pr(t,.8),send:pr(t,3.9)}},t);G({dx:x,dy:y},()=>show(t,.9,EW,EH,()=>emo(t,t>1.7?n:-1),2.6));mouse(t,[[0,190,360],[.8,...TP.emo,1],[1.9,x+P[0],y+P[1]],[2.5,x+P[0],y+P[1],1],[3.9,...TP.send,1]])},{mc:1,own:1,opts:[seg('en','고를 이모티콘',[['','방긋'],['0','0번'],['5','5번'],['8','8번'],['13','13번'],['20','20번']].map(q=>q[0]===''?q:[q[0],BA.BN[+q[0]]]))]});
/* 대화창: 한 모션. 고른 동작에 따라 이어 그림 */
M('open','대화창',3,'대화창|창 틀 → 대화 칸 → 입력 칸|톡 커지며 나타남|커서가 깜빡임|살짝 작아지며 사라짐',t=>{switch((K.O.opt||{})['jn_bd-talk-open']){
case 'bd-talk-chat':{const L=[[1,T('안녕~ (방긋)')],[0,T('어 하이하이!!')],[1,T('숙제 다 했어?')],[0,T('아니 ㅠㅠ 보여줘 (엉엉)')],[1,T('ㅋㅋㅋ 떡볶이 사주면')],[0,T('콜!!! (최고)')]].map((q,i)=>({w:q[0],x:q[1],k:k(t,.5+i*1)}));talk({L,f:1},t);break}
case 'bd-talk-send':{const s=T('지금 뭐해? 버디챗 들어와~ (윙크)'),on=t>3.1;talk({L:A().concat({w:0,x:s,k:k(t,3.1)}),in:on?'':ty(t,.5,2,s),f:1,p:{send:pr(t,3)}},t);mouse(t,[[0,150,360],[3,...TP.send,1]]);break}
case 'bd-talk-receive':{const b=t>.9&&t<3.3&&Math.floor((t-.9)/.35)%2===0,f=t>3.3;talk({L:A().concat({w:1,x:T('야 대답좀 (화남)'),k:k(t,.9)}),f},t,{blink:b,off:!f&&!b});if(t>2.6)mouse(t,[[2.6,390,420],[3.3,...TP.inp,1]]);break}
case 'bd-talk-photo':{const on=t>1.4;talk({L:A().concat({w:opt('ps')?1:0,pic:1,x:'',k:E(t,1.4,.2)}),f:1,p:{img:opt('ps')?0:pr(t,.8)}},t);if(!opt('ps'))mouse(t,[[0,200,350],[.8,...TP.pic,1]]);break}
case 'bd-talk-group':{const a=t>1.2,ids=a?[7,1,5]:[7],p=n=>T(n);talk({ids,L:[{w:1,x:T('안녕~ (방긋)')},{s:1,x:nm(1)+', '+nm(5)+' '+T('님이 들어왔습니다.'),k:k(t,1.2)},{w:2,x:T('나왔당~~ (축하)'),k:k(t,2)},{w:3,x:T('축구하러 갈사람'),k:k(t,2.9)},{w:0,x:T('나나나!!! (최고)'),k:k(t,3.8)}],f:1,p:{inv:pr(t,.8)}},t);mouse(t,[[0,200,300],[.8,...TP.inv,1]]);break}
case 'bd-talk-close':{show(t,-1,TW_,TH_,()=>talk({L:A(),f:1},t,{pc:pr(t,1)}),1.12);if(t<1.3)mouse(t,[[0,220,240],[1,...TP.x,1]]);break}
default:{return show(t,.2,TW_,TH_,()=>talk({f:1},t),2.6);}}},K.one('jn_bd-talk-open',['bd-talk-open','bd-talk-chat','bd-talk-send','bd-talk-receive','bd-talk-photo','bd-talk-group','bd-talk-close'],[{op:1,opts:[WHO],parts:[.7,2.55]},
 {opts:[WHO]},
 {mc:1,opts:[WHO]},
 {mc:1,opts:[WHO]},
 {mc:1,opts:[seg('ps','보내는 사람',[['','나'],['1','상대']])]},
 {mc:1},
 {mc:1}]));
K.acts('jn_bd-talk-open',[['bd-talk-open','대화창 열기'],['bd-talk-chat','주고받기'],['bd-talk-send','글 치고 보내기'],['bd-talk-receive','답장 오고 창 깜빡이기'],['bd-talk-photo','사진 보내기'],['bd-talk-group','여러 명 대화 (초대)'],['bd-talk-close','대화창 닫기']],{'bd-talk-open':{dur:3,parts:[0.7,2.55],box:[422,432],spec:{"el":"대화창","steps":"창 틀 → 대화 칸 → 입력 칸","enter":"톡 커지며 나타남","hold":"","exit":"커서가 깜빡임"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","op:,n","th:,c"]},
'bd-talk-chat':{dur:7,parts:null,box:[422,432],spec:{"el":"대화 글","steps":"아래로 한 줄씩","enter":"바로 나타남","hold":"","exit":"이모티콘이 움직임"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","th:,c"]},
'bd-talk-send':{dur:4.6,parts:null,box:[422,432],spec:{"el":"입력 칸 → 대화 칸","steps":"글자 → 보내기 → 올라감","enter":"자음부터 하나씩","hold":"","exit":"커서가 깜빡임"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","mc:,n","th:,c"]},
'bd-talk-receive':{dur:4.4,parts:null,box:[422,432],spec:{"el":"제목 줄 → 새 글","steps":"새 글 → 주황색 깜빡임","enter":"바로 나타남","hold":"","exit":"세 번 깜빡임"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","mc:,n","th:,c"]},
'bd-talk-photo':{dur:3.4,parts:null,box:[422,432],spec:{"el":"사진 단추 → 대화 칸","steps":"누름 → 사진이 올라옴","enter":"바로 나타남","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:["ps:,1","mc:,n","th:,c"]},
'bd-talk-group':{dur:5.4,parts:null,box:[422,432],spec:{"el":"초대 → 대화 상대 목록","steps":"초대 누름 → 들어옴 → 글","enter":"목록에 줄이 늘어남","hold":"","exit":"차례로 말함"},rl:null,ond:0,poster:null,k:["mc:,n","th:,c"]},
'bd-talk-close':{dur:2.2,parts:null,box:[422,432],spec:{"el":"닫기 단추 → 창","steps":"누름 → 사라짐","enter":"바로 눌림","hold":"","exit":"없음"},rl:null,ond:0,poster:null,k:["mc:,n","th:,c"]}});
})();
