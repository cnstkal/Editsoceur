/* 버디버디 모션 3: 대화창 */
(function(){const {V,E,S,T,G,c01,lerp,TW_,TH_,TP,talk,EW,EH,EP,emo,show,pr,ty,mouse,seg,opt,WHO,who,nm}=BD,k=(t,a)=>E(t,a,.12);
const M=(id,n,d,sp,fn,o)=>V(3,'talk-'+id,n,TW_,TH_,d,sp,2,fn,Object.assign({opts:[]},o)),A=()=>[{w:1,x:T('안녕~ (방긋)')},{w:0,x:T('어 하이하이!!')}];
M('open','대화창 열기',3,'대화창|창 틀 → 대화 칸 → 입력 칸|톡 커지며 나타남|커서가 깜빡임|살짝 작아지며 사라짐',t=>show(t,.2,TW_,TH_,()=>talk({f:1},t),2.6),{op:1,opts:[WHO],parts:[.7,2.55]});
/* 대화(사용자 요청): 한 화면. 상대 이름·개인/그룹·광고 문구·도착 시각·글·사진은 수정창(O.talk)에서 */
BD.talkDef=()=>({name:'솜사탕ㅎㅎ',group:false,members:['★은하별★','Orㄱi공쥬'],tm:'12-25 18:23:06',ad:'버디빈 새 이모티콘 24종 등장!!',seq:6,
 msgs:['안녕~ (방긋)','어 하이하이!!','숙제 다 했어?','아니 ㅠㅠ 보여줘 (엉엉)','ㅋㅋㅋ 떡볶이 사주면','콜!!! (최고)'].map((x,i)=>({id:i+1,w:i%2?0:1,x,img:false}))});
M('chat','대화',7,'대화 글|그대로|바로 나타남|이모티콘이 움직임|그대로',t=>{const D=Object.assign(BD.talkDef(),BD.O.talk),names=D.group?[D.name].concat(D.members):[D.name];
 talk({ids:names.map((n,i)=>i),who:names.map(n=>[n,'','on']),ak:i=>['tk-p'+i,names[i]+' 프로필 사진'],L:D.msgs.map(m=>({w:m.w?Math.min(m.w,names.length):0,x:m.x,img:m.img?'tk-m'+m.id:''})),ad:D.ad,tm:D.tm,f:1},t)});
M('send','글 치고 보내기',4.6,'입력 칸 → 대화 칸|글자 → 보내기 → 올라감|자음부터 하나씩|커서가 깜빡임|입력 칸이 비워짐',t=>{const s=T('지금 뭐해? 버디챗 들어와~ (윙크)'),on=t>3.1;talk({L:A().concat({w:0,x:s,k:k(t,3.1)}),in:on?'':ty(t,.5,2,s),f:1,p:{send:pr(t,3)}},t);mouse(t,[[0,150,360],[3,...TP.send,1]])},{mc:1,opts:[WHO]});
M('receive','답장 오고 창 깜빡이기',4.4,'제목 줄 → 새 글|새 글 → 주황색 깜빡임|바로 나타남|세 번 깜빡임|누르면 파랗게',t=>{const b=t>.9&&t<3.3&&Math.floor((t-.9)/.35)%2===0,f=t>3.3;talk({L:A().concat({w:1,x:T('야 대답좀 (화남)'),k:k(t,.9)}),f},t,{blink:b,off:!f&&!b});if(t>2.6)mouse(t,[[2.6,390,420],[3.3,...TP.inp,1]])},{mc:1,opts:[WHO]});
M('emoticon','이모티콘 고르기',5,'이모티콘 단추 → 창 → 대화 칸|누름 → 창 → 고름 → 보냄|창이 톡 나타남|버디빈이 움직임|창이 닫힘',t=>{const n=+(opt('en')||2),e='('+BA.BN[n]+')',P=EP(n),x=78,y=26;talk({L:A().concat({w:0,x:e,k:k(t,4)}),in:t>2.6&&t<4?e:'',f:1,p:{cool:pr(t,.8),send:pr(t,3.9)}},t);G({dx:x,dy:y},()=>show(t,.9,EW,EH,()=>emo(t,t>1.7?n:-1),2.6));mouse(t,[[0,190,360],[.8,...TP.emo,1],[1.9,x+P[0],y+P[1]],[2.5,x+P[0],y+P[1],1],[3.9,...TP.send,1]])},{mc:1,own:1,opts:[seg('en','고를 이모티콘',[['','방긋'],['0','0번'],['5','5번'],['8','8번'],['13','13번'],['20','20번']].map(q=>q[0]===''?q:[q[0],BA.BN[+q[0]]]))]});
M('photo','사진 보내기',3.4,'사진 단추 → 대화 칸|누름 → 사진이 올라옴|바로 나타남|머무름|그대로',t=>{const on=t>1.4;talk({L:A().concat({w:opt('ps')?1:0,pic:1,x:'',k:E(t,1.4,.2)}),f:1,p:{img:opt('ps')?0:pr(t,.8)}},t);if(!opt('ps'))mouse(t,[[0,200,350],[.8,...TP.pic,1]])},{mc:1,opts:[seg('ps','보내는 사람',[['','나'],['1','상대']])]});
M('group','여러 명 대화 (초대)',5.4,'초대 → 대화 상대 목록|초대 누름 → 들어옴 → 글|목록에 줄이 늘어남|차례로 말함|그대로',t=>{const a=t>1.2,ids=a?[7,1,5]:[7],p=n=>T(n);talk({ids,L:[{w:1,x:T('안녕~ (방긋)')},{s:1,x:nm(1)+', '+nm(5)+' '+T('님이 들어왔습니다.'),k:k(t,1.2)},{w:2,x:T('나왔당~~ (축하)'),k:k(t,2)},{w:3,x:T('축구하러 갈사람'),k:k(t,2.9)},{w:0,x:T('나나나!!! (최고)'),k:k(t,3.8)}],f:1,p:{inv:pr(t,.8)}},t);mouse(t,[[0,200,300],[.8,...TP.inv,1]])},{mc:1});
M('close','대화창 닫기',2.2,'닫기 단추 → 창|누름 → 사라짐|바로 눌림|없음|작아지며 사라짐',t=>{show(t,-1,TW_,TH_,()=>talk({L:A(),f:1},t,{pc:pr(t,1)}),1.12);if(t<1.3)mouse(t,[[0,220,240],[1,...TP.x,1]])},{mc:1});
})();
