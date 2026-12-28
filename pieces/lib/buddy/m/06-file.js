/* 버디버디 모션 6: 파일, 문자, 통화 */
(function(){const {V,E,S,T,G,c01,FW,FH,file,SW,SH,SP,sms,call,RW,RH,ring,show,pr,ty,mouse,seg,opt,WHO,who}=BD,VO=seg('vo','대화 종류',[['','음성'],['v','화상']]);
/* 파일·통화: 한 모션. 고른 동작에 따라 이어 그림 */
V(6,'file','파일·통화',FW,FH,4.4,'진행 막대|0% → 100%|초록 칸이 하나씩 참|숫자가 올라감|다 끝나면 글이 바뀜',2,t=>{switch((K.O.opt||{})['jn_bd-file']){
case 'bd-sms':{show(t,-1,SW,SH,()=>sms({x:ty(t,.4,2.5,T('나 버디 들어왔어! 너도 얼른 들어와~')),f:1,p:{send:pr(t,3.5)}},t),3.7);if(t<3.9)mouse(t,[[0,100,140],[3.5,...SP.send,1]]);break}
case 'bd-call-ring':{const n=opt('ay')==='n';show(t,.3,RW,RH,()=>ring({v:opt('vo'),p:n?[0,pr(t,2.8)]:[pr(t,2.8)]},t),2.95);if(t<3.1)mouse(t,[[0,280,140],[2.8,n?186:110,123,1]]);break}
case 'bd-call-voice':{call({on:E(t,2,.25),sec:t-2},t);break}
case 'bd-call-video':{call({v:1,on:E(t,1.5,.35),sec:t-1.5},t);break}
case 'bd-call-end':{const v=opt('vo2')!=='a',w=v?410:290,h=v?310:250;G({dx:(410-w)/2,dy:(310-h)/2},()=>{show(t,-1,w,h,()=>call({v,on:1,sec:83+t,pe:pr(t,1.1)},t),1.25);if(t<1.4)mouse(t,[[0,w/2,h/2],[1.1,w-34,h-28,1]])});break}
default:{file(c01((t-.4)/3),{rcv:opt('fr')},t);}}},K.one('jn_bd-file',['bd-file','bd-sms','bd-call-ring','bd-call-voice','bd-call-video','bd-call-end'],[{opts:[WHO,seg('fr','방향',[['','보내기'],['r','받기']])]},
 {mc:1},
 {mc:1,op:1,opts:[WHO,VO,seg('ay','고를 단추',[['','받기'],['n','거절']])]},
 {opts:[WHO]},
 {opts:[WHO]},
 {mc:1,opts:[seg('vo2','대화 종류',[['','화상'],['a','음성']])]}]));
K.acts('jn_bd-file',[['bd-file','파일 보내고 받기'],['bd-sms','문자 보내기'],['bd-call-ring','통화 신청 받기'],['bd-call-voice','음성 대화'],['bd-call-video','화상 대화'],['bd-call-end','통화 끊기']],{'bd-file':{dur:4.4,parts:null,box:[326,206],spec:{"el":"진행 막대","steps":"0% → 100%","enter":"초록 칸이 하나씩 참","hold":"","exit":"숫자가 올라감"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","fr:,r","th:,c"]},
'bd-sms':{dur:4.6,parts:null,box:[212,362],spec:{"el":"문자 창","steps":"글자 → 보내기","enter":"자음부터 하나씩","hold":"","exit":"바이트가 올라감"},rl:null,ond:0,poster:null,k:["mc:,n","th:,c"]},
'bd-call-ring':{dur:4,parts:null,box:[306,156],spec:{"el":"물음 창","steps":"창 → 받기나 거절","enter":"톡 커지며 나타남","hold":"","exit":"머무름"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","vo:,v","ay:,n","op:,n","mc:,n","th:,c"]},
'bd-call-voice':{dur:6,parts:null,box:[296,256],spec:{"el":"통화 창","steps":"연결하는 중 → 연결됨","enter":"동그라미가 퍼짐","hold":"","exit":"소리 막대가 움직이고 시간이 감"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","th:,c"]},
'bd-call-video':{dur:6,parts:null,box:[416,316],spec:{"el":"통화 창","steps":"연결하는 중 → 화면","enter":"어두운 화면에서 켜짐","hold":"","exit":"시간이 감"},rl:null,ond:0,poster:null,k:["who:,1,2,5,9","th:,c"]},
'bd-call-end':{dur:2.4,parts:null,box:[416,316],spec:{"el":"끊기 단추 → 창","steps":"누름 → 사라짐","enter":"바로 눌림","hold":"","exit":"없음"},rl:null,ond:0,poster:null,k:["vo2:,a","mc:,n","th:,c"]}});
})();
