/* 버디버디 모션 4: 쪽지, 애니쪽지, 메시지함 */
(function(){const {V,E,S,T,G,c01,lerp,NW,NH,NP,note,AW,AH,AP,ani,BW,BH,boxw,stage,box,show,pr,ty,mouse,seg,opt,WHO,who,nm}=BD;
const TH=[[6,1,'생일축하',1],[1,2,'좋은 아침',2],[3,3,'대박나세요',3],[4,4,'메리 크리스마스',1],[2,5,'사랑해',2],[5,2,'잘자',2]],AO=seg('ah','애니쪽지 종류',TH.map((q,i)=>[i?String(i):'',q[2]]));
const at=()=>{const q=TH[+opt('ah')||0];return{bg:q[0],de:q[1],mv:q[3],sg:T(q[2])}};
/* 쪽지: 한 모션. 고른 동작에 따라 이어 그림 */
V(4,'note-in','쪽지',NW,NH,3.2,'쪽지 창|창 틀 → 글 → 이미지|톡 커지며 나타남|머무름|살짝 작아지며 사라짐',2,t=>{switch((K.O.opt||{})['jn_bd-note-in']){
case 'bd-note-write':{const s=T('콜!! 정문에서 만나~ 늦으면 니가 쏘는거 ㅋㅋ (사랑)');show(t,-1,NW,NH,()=>note({out:1,x:ty(t,.5,2.6,s),f:1,p:{send:pr(t,3.8)}},t),3.95);if(t<4.1)mouse(t,[[0,150,150],[3.8,...NP.send,1]]);break}
case 'bd-note-reply':{if(t<1.7)note({x:T('나 폰 바꿨어 번호 저장해줘~ (방긋)'),p:{reply:pr(t,1.5)}},t);else show(t,1.6,NW,NH,()=>note({out:1,x:ty(t,2.2,2.2,T('ㅇㅋ 저장했당 (윙크)')),f:1},t));if(t<2.4)mouse(t,[[0,220,140],[1.5,...NP.reply,1]]);break}
case 'bd-ani-in':{return show(t,.3,AW,AH,()=>ani({a:at(),x:T('생일 진짜진짜 축하해!! 맛있는거 많이 먹어 (축하)')},t),4);break}
case 'bd-ani-stage':{return stage('ani',0,0,288,216,at(),t);break}
case 'bd-box':{const k=E(t,1,.3),L=[['ani',nm(1),T('생일축하'),T('방금'),1,k,0]].concat([['note',nm(7),T('떡볶이 먹으러 갈래??'),'17:40',1],['note',nm(5),T('축구화 챙겨와'),'16:12',0],['sms',nm(8),T('폰 바꿨음'),'12:05',0],['note',nm(9),T('수학숙제 보여줘ㅠㅠ'),T('어제'),0]].map((q,i)=>q.concat([1,(i+k)*21])));boxw({L,sel:t>2.4?0:-1,p:pr(t,3.2)},t);mouse(t,[[0,250,220],[2.4,240,91,1],[3.2,41,272,1]]);break}
default:{return show(t,.3,NW,NH,()=>note({x:T('오늘 학교 끝나고 떡볶이 먹으러 갈래??\n대답 안하면 삐짐 (메롱)')},t),2.8);}}},K.one('jn_bd-note-in',['bd-note-in','bd-note-write','bd-note-reply','bd-ani-in','bd-ani-stage','bd-box'],[{op:1,opts:[WHO],parts:[.8,2.75]},
 {mc:1,opts:[WHO]},
 {mc:1,opts:[WHO]},
 {op:1,opts:[AO,WHO],parts:[.8,3.95]},
 {th:0,opts:[AO]},
 {mc:1}]));
K.acts('jn_bd-note-in',[['bd-note-in','쪽지 도착'],['bd-note-write','쪽지 쓰고 보내기'],['bd-note-reply','쪽지 읽고 답장 누르기'],['bd-ani-in','애니쪽지 도착'],['bd-ani-stage','애니쪽지 그림만'],['bd-box','통합 메시지함']],{'bd-note-in':{dur:3.2,parts:[0.8,2.75],box:[426,286],spec:{"el":"쪽지 창","steps":"창 틀 → 글 → 이미지","enter":"톡 커지며 나타남","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","op:,n","th:,c"]},
'bd-note-write':{dur:5,parts:null,box:[426,286],spec:{"el":"쪽지 쓰는 창","steps":"글자 → 보내기 → 닫힘","enter":"자음부터 하나씩","hold":"","exit":"글자 수가 올라감"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","mc:,n","th:,c"]},
'bd-note-reply':{dur:5.4,parts:null,box:[426,286],spec:{"el":"받은 쪽지 → 쓰는 창","steps":"답장 누름 → 창 바뀜 → 글자","enter":"바로 바뀜","hold":"","exit":"커서가 깜빡임"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","mc:,n","th:,c"]},
'bd-ani-in':{dur:4.4,parts:[0.8,3.95],box:[294,398],spec:{"el":"애니쪽지 창","steps":"창 틀 → 배경 → 이미지 → 글","enter":"톡 커지며 나타남","hold":"","exit":"배경과 이미지가 춤춤"},rl:null,ond:0,poster:null,k:["ah:,1,2,3,4,5","who:,1,2,5,9","op:,n","th:,c"]},
'bd-ani-stage':{dur:4,parts:null,box:[294,222],spec:{"el":"배경 → 이미지 → 글","steps":"한꺼번에","enter":"없음","hold":"","exit":"계속 춤춤"},rl:null,ond:0,poster:null,k:["ah:,1,2,3,4,5"]},
'bd-box':{dur:4,parts:null,box:[446,306],spec:{"el":"메시지 목록","steps":"위에서부터","enter":"새 쪽지가 맨 위로 들어옴","hold":"","exit":"안 읽은 것은 굵게"},rl:null,ond:0,poster:null,k:["mc:,n","th:,c"]}});
})();
