/* 버디버디 모션 4: 쪽지, 애니쪽지, 메시지함 */
(function(){const {V,E,S,T,G,c01,lerp,NW,NH,NP,note,AW,AH,AP,ani,BW,BH,boxw,stage,box,show,pr,ty,mouse,seg,opt,WHO,who,nm}=BD;
/* 쪽지(사용자 요청): 한 화면. 받은 쪽지/쪽지 쓰기는 수정창(O.note)에서. 고정 문구는 바꾸지 않음 */
BD.noteDef=()=>({mode:'in',name:'솜사탕ㅎㅎ',tm:'12-25 18:23:06',in:'오늘 학교 끝나고 떡볶이 먹으러 갈래??\n대답 안하면 삐짐 (메롱)',out:'콜!! 정문에서 만나~ 늦으면 니가 쏘는거 ㅋㅋ (사랑)',ad:'버디빈 새 이모티콘 24종 등장!!',type:true});
const data=()=>{const D=Object.assign(BD.noteDef(),BD.O.note);/* 영상: 이름을 안 바꾼 상대는 누른 친구 */if(window.FILMWHO&&D.name===BD.noteDef().name)D.name=window.FILMWHO;return D},
/* 영상(쪽지 쓰기): 글칸 누름 → 치기 → 보내기 → 창 닫힘 */
plan=()=>{const D=data(),f={slow:1.5,mid:1,fast:.65}[(BD.O.opt||{}).spd||'mid'],n=Array.from(D.out||'').length,P=[[0,215,8],[.35,215,8]];
 if(D.type&&n){const k=.4+.6*f,a=k+.2*f,d=Math.max(.3,n*.13)*f,go=a+d+.55*f;P.push([k,...NP.txt,1],[go,...NP.send,1]);return{P,a,d,go,dur:go+1.3}}
 const go=.4+1.4*f;P.push([go,...NP.send,1]);return{P,go,dur:go+1.3}};
V(4,'note-in','쪽지',NW,NH,3.2,'쪽지 창|그대로|바로 나타남|머무름|그대로',2,t=>{const D=data(),out=D.mode==='out',play=out&&!!(BD.O.opt||{}).play,base={name:D.name,ad:D.ad,tm:D.tm,ak:()=>['tk-note',D.name+' 사진']};
 if(!play){note(Object.assign(base,out?{out:1,x:D.out,f:1}:{x:D.in}),t);return}
 const q=plan(),x=q.a==null?D.out:t<q.a?'':ty(t,q.a,q.d,D.out);
 show(t,-1,NW,NH,()=>note(Object.assign(base,{out:1,x,f:1,p:{send:pr(t,q.go)}}),t),q.go+.25);if(t<q.go+.3)mouse(t,q.P)},{mc:1,op:1});
K.clips.find(c=>c.id==='bd-note-in').plan=()=>plan().dur;
V(4,'note-write','쪽지 쓰고 보내기',NW,NH,5,'쪽지 쓰는 창|글자 → 보내기 → 닫힘|자음부터 하나씩|글자 수가 올라감|작아지며 사라짐',2,t=>{const s=T('콜!! 정문에서 만나~ 늦으면 니가 쏘는거 ㅋㅋ (사랑)');show(t,-1,NW,NH,()=>note({out:1,x:ty(t,.5,2.6,s),f:1,p:{send:pr(t,3.8)}},t),3.95);if(t<4.1)mouse(t,[[0,150,150],[3.8,...NP.send,1]])},{mc:1,opts:[WHO]});
V(4,'note-reply','쪽지 읽고 답장 누르기',NW,NH,5.4,'받은 쪽지 → 쓰는 창|답장 누름 → 창 바뀜 → 글자|바로 바뀜|커서가 깜빡임|그대로',2,t=>{if(t<1.7)note({x:T('나 폰 바꿨어 번호 저장해줘~ (방긋)'),p:{reply:pr(t,1.5)}},t);else show(t,1.6,NW,NH,()=>note({out:1,x:ty(t,2.2,2.2,T('ㅇㅋ 저장했당 (윙크)')),f:1},t));if(t<2.4)mouse(t,[[0,220,140],[1.5,...NP.reply,1]])},{mc:1,opts:[WHO]});
const TH=[[6,1,'생일축하',1],[1,2,'좋은 아침',2],[3,3,'대박나세요',3],[4,4,'메리 크리스마스',1],[2,5,'사랑해',2],[5,2,'잘자',2]],AO=seg('ah','애니쪽지 종류',TH.map((q,i)=>[i?String(i):'',q[2]]));
const at=()=>{const q=TH[+opt('ah')||0];return{bg:q[0],de:q[1],mv:q[3],sg:T(q[2])}};
V(4,'ani-in','애니쪽지 도착',AW,AH,4.4,'애니쪽지 창|창 틀 → 배경 → 이미지 → 글|톡 커지며 나타남|배경과 이미지가 춤춤|살짝 작아지며 사라짐',2,t=>show(t,.3,AW,AH,()=>ani({a:at(),x:T('생일 진짜진짜 축하해!! 맛있는거 많이 먹어 (축하)')},t),4),{op:1,opts:[AO,WHO],parts:[.8,3.95]});
V(4,'ani-stage','애니쪽지 그림만',288,216,4,'배경 → 이미지 → 글|한꺼번에|없음|계속 춤춤|없음',3,t=>stage('ani',0,0,288,216,at(),t),{th:0,opts:[AO]});
V(4,'box','통합 메시지함',BW,BH,4,'메시지 목록|위에서부터|새 쪽지가 맨 위로 들어옴|안 읽은 것은 굵게|고르고 열기',2,t=>{const k=E(t,1,.3),L=[['ani',nm(1),T('생일축하'),T('방금'),1,k,0]].concat([['note',nm(7),T('떡볶이 먹으러 갈래??'),'17:40',1],['note',nm(5),T('축구화 챙겨와'),'16:12',0],['sms',nm(8),T('폰 바꿨음'),'12:05',0],['note',nm(9),T('수학숙제 보여줘ㅠㅠ'),T('어제'),0]].map((q,i)=>q.concat([1,(i+k)*21])));boxw({L,sel:t>2.4?0:-1,p:pr(t,3.2)},t);mouse(t,[[0,250,220],[2.4,240,91,1],[3.2,41,272,1]])},{mc:1});
})();
