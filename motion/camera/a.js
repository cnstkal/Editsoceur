/* 1~72 카메라 */
(function(){
const {O,clamp,lerp,E,Lin,S,IO,L,T,G,clip,rr,cir,line,grad,shade,txt,tw,ic,touch,press}=K,{mid,lines}=FID,{mat,I}=CC,{wall,home,lockui}=HM,{F,lay,ui,bk,ph,soft,bolt,live,moon,mac,gb,shut,zoomb,dial,modes,MD,VD,PO,scene,view:pic,cam,thumb,recT,tc,focus,grid,gp,ch,zm,W,Y,BL,RD,Z,P0,P1,SX,SY,ZS,flt}=CAM,PI=Math.PI,ly={ly:1},own={own:1},dk={dk:1};
const Q=(a,b,o)=>Object.assign({parts:[a,b]},o),pr=(t,a,d)=>clamp(S(t,a,.16,1)-S(t,a+(d||.12),.34,.55),-.25,1);
/* 01 실행·종료 */
const ap=[320,560];
F(1,3,'camera-dismiss','카메라 화면 퇴장',Z,1.500,'카메라 화면|아래에서 쓸어올리면 화면이 작아지며 위로 올라가 사라짐|카메라|아무것도 없음',2,t=>{const g=E(t,.2,.35),k=S(t,.55,.45,1);G({s:1-.22*g-.6*k,a:1-clamp(k*1.500-.3,0,1),dy:-60*g-60*k,x:SX,y:426},()=>cam(t,{}));touch(SX,lerp(845,620,g),IO(t,.15,.6,.12))},{own:1,poster:.2});
/* 앱 열고 닫기 2: 한 모션. 고른 동작에 따라 이어 그림 */
F(1,2,'camera-appear','앱 열고 닫기 2',Z,1.600,'카메라 화면|흐린 화면이 또렷해지며 나타나고 버튼이 이어서 나타남|검은 화면|카메라',2,t=>{switch((K.O.opt||{})['jn_camera-appear']){
case 'camera-ui-appear':{return cam(t,{k:Lin(t,.25,.55)});break}
default:{return cam(t,{k:Lin(t,.35,.5),bl:1-E(t,.3,.5),dim:1-E(t,.1,.35)});}}},K.one('jn_camera-appear',['camera-appear','camera-ui-appear'],[ly,
 ly]));
K.acts('jn_camera-appear',[['camera-appear','카메라 화면 등장'],['camera-ui-appear','카메라 버튼과 UI 등장']],{'camera-appear':{dur:1.6,parts:null,box:[393,852],spec:{"el":"카메라 화면","steps":"흐린 화면이 또렷해지며 나타나고 버튼이 이어서 나타남","enter":"검은 화면","hold":"","exit":"카메라"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-ui-appear':{dur:1.6,parts:null,box:[393,852],spec:{"el":"셔터, 줌, 도구, 모드 메뉴","steps":"버튼들이 살짝 커지며 한꺼번에 나타남","enter":"아무것도 없음","hold":"","exit":"카메라 UI"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]}});
const pdet=(i)=>{rr(-2,-2,397,856,0,O.dark?'#000':W);ph(()=>pic(i,0,164,393,524))};
/* 앱 열고 닫기 1: 한 모션. 고른 동작에 따라 이어 그림 */
F(1,1,'camera-launch','앱 열고 닫기 1',Z,2.200,'홈 화면, 카메라 아이콘, 카메라 화면|아이콘을 누름 → 아이콘이 커지며 카메라가 열림 → 버튼이 나타남|홈 화면|카메라',2,t=>{switch((K.O.opt||{})['jn_camera-launch']){
case 'camera-launch-lockscreen':{return clip(0,0,393,852,55,()=>{const g=E(t,.4,.45),k=.55*g+.45*S(t,.85,.45,1);wall(0);G(K.bk(k,120),()=>lockui({w:0}));rr(0,0,393,852,0,`rgba(0,0,0,${.4*k})`);G(K.go(k,393),()=>cam(t,{k:Lin(t,.9,.45),bl:1-E(t,.9,.4)}));touch(lerp(350,120,g),520,IO(t,.3,.9,.12))});break}
case 'camera-launch-control-center':{return clip(0,0,393,852,55,()=>{const k=S(t,.75,.5,.9);wall(0);soft(0,0,393,852,1,14);rr(0,0,393,852,0,'rgba(0,0,0,.25)');G({s:1-.1*press(t,.5),x:310,y:560},()=>{mat(276,526,68,68,34,{f:'rgba(255,255,255,.2)',key:'#6d6d74'});ic('camera',310,560,30,W,1.900)});if(k>0)zm(k,2,310,560,68,()=>cam(t,{k:Lin(t,.9,.45),bl:1-E(t,1,.4)}));touch(310,560,IO(t,.35,.75,.15))});break}
case 'camera-to-photos':{const k=S(t,.8,.48,.9),q=clamp(k,0,1);cam(t,{th:2,ths:k>0?0:1-.1*press(t,.6)});if(k>0){const w=lerp(47,393,k),h=lerp(47,852,k),x=lerp(58.500,SX,k),y=lerp(798,426,k),r=lerp(23.500,55,q),ihh=lerp(47,524,k);clip(x-w/2,y-h/2,w,h,r,()=>{rr(x-w/2,y-h/2,w,h,0,O.dark?'#000':W);pic(2,x-w/2,y-ihh/2,w,ihh)})}touch(58.500,798,IO(t,.45,.8,.15));break}
case 'camera-to-home':{return clip(0,0,393,852,55,()=>{const g=E(t,.3,.35),k=1-.2*g-.8*S(t,.7,.5,.9);wall(0);home({t:0,k:lerp(.94,1,1-clamp(k,0,1))});if(k>.01)zm(Math.max(0,k),2,SX,470,62,()=>cam(t,{}));touch(SX,lerp(845,560,g),IO(t,.2,.75,.12))});break}
default:{return clip(0,0,393,852,55,()=>{const k=S(t,.6,.5,.88);wall(0);home({t:0,k:1-.06*clamp(k,0,1)});if(k>0)zm(k,2,SX,470,62,()=>cam(t,{k:Lin(t,.75,.5),bl:1-E(t,.9,.4)}))});}}},K.one('jn_camera-launch',['camera-launch','camera-launch-lockscreen','camera-launch-control-center','camera-to-photos','camera-to-home'],[null,
 null,
 null,
 null,
 null]));
K.acts('jn_camera-launch',[['camera-launch','카메라 앱 실행'],['camera-launch-lockscreen','잠금 화면에서 카메라 실행'],['camera-launch-control-center','제어 센터에서 카메라 실행'],['camera-to-photos','카메라에서 사진 앱으로 이동'],['camera-to-home','카메라에서 홈 화면으로 복귀']],{'camera-launch':{dur:2.2,parts:null,box:[393,852],spec:{"el":"홈 화면, 카메라 아이콘, 카메라 화면","steps":"아이콘을 누름 → 아이콘이 커지며 카메라가 열림 → 버튼이 나타남","enter":"홈 화면","hold":"","exit":"카메라"},rl:null,ond:null,poster:null,k:[]},
'camera-launch-lockscreen':{dur:2.4,parts:null,box:[393,852],spec:{"el":"잠금 화면, 카메라 화면","steps":"왼쪽으로 쓸어넘기면 카메라가 오른쪽에서 따라 들어옴","enter":"잠금 화면","hold":"","exit":"카메라"},rl:null,ond:null,poster:null,k:[]},
'camera-launch-control-center':{dur:2.2,parts:null,box:[393,852],spec:{"el":"제어 센터 카메라 버튼, 카메라 화면","steps":"카메라 버튼을 누름 → 버튼 자리에서 카메라가 커지며 열림","enter":"카메라 버튼","hold":"","exit":"카메라"},rl:null,ond:null,poster:null,k:[]},
'camera-to-photos':{dur:2.2,parts:null,box:[393,852],spec:{"el":"썸네일, 카메라 화면, 사진 화면","steps":"왼쪽 아래 썸네일을 누름 → 썸네일이 커지며 사진 화면이 됨","enter":"카메라","hold":"","exit":"사진 화면"},rl:null,ond:null,poster:null,k:[]},
'camera-to-home':{dur:2,parts:null,box:[393,852],spec:{"el":"카메라 화면, 홈 화면","steps":"아래에서 쓸어올림 → 카메라가 작아지며 아이콘 자리로 들어감","enter":"카메라","hold":"","exit":"홈 화면"},rl:null,ond:null,poster:null,k:[]}});
/* 02 촬영 */
const SB=[110,110],sx=55,sy=55;
const blink=(t,a)=>t<a?0:t<a+.045?1:1-E(t,a+.045,.14);
F(2,13,'camera-flash','사진 촬영 순간의 화면 깜빡임',[393,526],1.200,'화면 영역만|찍는 순간 화면이 아주 짧게 까맣게 됐다가 돌아옴|투명|투명',2,t=>rr(0,0,393,526,0,`rgba(0,0,0,${blink(t,.4)})`),own);
const shot=(t,a,o)=>cam(t,Object.assign({sh:pr(t,a),flash:blink(t,a+.050),th:t>a+.28?1:2,ths:t>a+.28?lerp(.55,1,S(t,a+.28,.38,.6)):1},o));
/* 촬영하기 2: 한 모션. 고른 동작에 따라 이어 그림 */
F(2,10,'camera-shutter-idle','촬영하기 2',SB,3,'흰 원, 얇은 테두리|그대로 유지|촬영 버튼|촬영 버튼',1,t=>{switch((K.O.opt||{})['jn_camera-shutter-idle']){
case 'camera-shutter':{shut(sx,sy,{p:pr(t,.35)});touch(sx,sy,IO(t,.15,.5,.12));break}
case 'camera-shutter-hold':{shut(sx,sy,{p:pr(t,.35,.95)});touch(sx,sy,IO(t,.15,1.350,.12));break}
case 'camera-thumbnail-update':{const k=S(t,.5,.38,.6);[[2,1],[1,k]].forEach(q=>{if(q[1]>0)G({s:q[1],x:45,y:45},()=>{clip(21.500,21.500,47,47,23.500,()=>pic(q[0],21.500,21.500,47,47));cir(45,45,23,null,'rgba(255,255,255,.35)',1)})});break}
default:{return shut(sx,sy,{});}}},K.one('jn_camera-shutter-idle',['camera-shutter-idle','camera-shutter','camera-shutter-hold','camera-thumbnail-update'],[dk,
 dk,
 dk,
 null]));
K.acts('jn_camera-shutter-idle',[['camera-shutter-idle','촬영 버튼 기본 상태'],['camera-shutter','촬영 버튼 누르기'],['camera-shutter-hold','촬영 버튼 눌림 효과 (누른 채 유지)'],['camera-thumbnail-update','촬영한 사진 썸네일 갱신']],{'camera-shutter-idle':{dur:3,parts:null,box:[110,110],spec:{"el":"흰 원, 얇은 테두리","steps":"그대로 유지","enter":"촬영 버튼","hold":"","exit":"촬영 버튼"},rl:null,ond:1,poster:null,k:[]},
'camera-shutter':{dur:1.4,parts:null,box:[110,110],spec:{"el":"촬영 버튼","steps":"흰 원이 안쪽으로 쏙 눌렸다가 튕기며 돌아옴","enter":"촬영 버튼","hold":"","exit":"촬영 버튼"},rl:null,ond:1,poster:null,k:[]},
'camera-shutter-hold':{dur:2.2,parts:null,box:[110,110],spec:{"el":"촬영 버튼","steps":"눌린 채 작고 어두워진 상태로 멈춤 → 떼면 튕기며 복원","enter":"촬영 버튼","hold":"","exit":"촬영 버튼"},rl:null,ond:1,poster:null,k:[]},
'camera-thumbnail-update':{dur:1.6,parts:null,box:[90,90],spec:{"el":"동그란 썸네일","steps":"새 사진이 작은 크기에서 튀어나오며 이전 사진을 덮음","enter":"이전 사진","hold":"","exit":"새 사진"},rl:null,ond:null,poster:null,k:[]}});
/* 촬영하기 1: 한 모션. 고른 동작에 따라 이어 그림 */
F(2,9,'camera-photo-mode','촬영하기 1',Z,3,'카메라 화면 전체|기본 모습을 유지|사진 모드|사진 모드',1,t=>{switch((K.O.opt||{})['jn_camera-photo-mode']){
case 'camera-capture':{shot(t,.7);touch(SX,SY,IO(t,.45,.85,.12));break}
case 'camera-switch-while-shooting':{const b=t>1.700;shot(t,b?1.900:.6,{th:b?(t>2.180?3:1):(t>.88?1:2),sc:{i:b?3:1}});touch(SX,SY,IO(t,.35,.75,.12)+IO(t,1.650,2.050,.12));break}
default:{return cam(t,{});}}},K.one('jn_camera-photo-mode',['camera-photo-mode','camera-capture','camera-switch-while-shooting'],[ly,
 ly,
 ly]));
K.acts('jn_camera-photo-mode',[['camera-photo-mode','사진 모드 기본 화면'],['camera-capture','촬영 완료 애니메이션'],['camera-switch-while-shooting','촬영하면서 화면 전환 (사진 → 사진)']],{'camera-photo-mode':{dur:3,parts:null,box:[393,852],spec:{"el":"카메라 화면 전체","steps":"기본 모습을 유지","enter":"사진 모드","hold":"","exit":"사진 모드"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-capture':{dur:2.4,parts:null,box:[393,852],spec:{"el":"셔터, 화면, 썸네일","steps":"셔터가 눌림 → 화면이 짧게 깜빡임 → 왼쪽 아래 썸네일이 새 사진으로 튀어나옴","enter":"카메라","hold":"","exit":"새 썸네일이 생긴 카메라"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-switch-while-shooting':{dur:3.4,parts:null,box:[393,852],spec:{"el":"셔터, 화면, 썸네일","steps":"사진을 두 번 이어 찍으면 그때마다 깜빡이고 썸네일이 바뀜","enter":"카메라","hold":"","exit":"카메라"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]}});
const MB=[393,64],mb=(t,i)=>G({dy:-766},()=>modes(798,i));
F(2,17,'camera-mode-menu','카메라 모드 선택 메뉴',MB,3,'모드 이름, 노란 선택 표시|기본 모습을 유지|사진 모드 선택|사진 모드 선택',1,t=>mb(t,PO),dk);
F(2,18,'camera-mode-switch','사진 모드와 비디오 모드 전환',Z,3.600,'모드 메뉴, 셔터, 화면|비디오를 누름 → 화면이 흐려졌다 또렷해지며 세로로 길어지고 셔터가 빨개짐 → 다시 사진으로|사진 모드|사진 모드',2,t=>{const k=S(t,.7,.42,.95)-S(t,2.300,.42,.95);cam(t,{m:PO-clamp(k,0,1),bl:IO(t,.7,1,.2,1)+IO(t,2.300,2.600,.2,1)});touch(136,798,IO(t,.4,.75,.12));touch(258,798,IO(t,2,2.350,.12))},ly);
/* 03 줌·초점 */
const ZB=[210,56],zb=(t,z,o)=>G({dx:-110,dy:-586},()=>zoomb(614,z,o));
const zp=(no,z,i,id)=>F(3,no,id,ZS[i][0]+'x 줌 선택',Z,2.200,`줌 단추, 화면|${ZS[i][0]}x를 누름 → 노란 원이 옮겨 가고 화면이 ${i?'확대':'넓어지게 축소'}됨|${i===1?'0.5x':'1x'}|${ZS[i][0]}x`,2,t=>{const a=i===1?0:1,k=S(t,.7,.4,1),q=clamp(k,0,1);cam(t,{z:Math.exp(lerp(Math.log(ZS[a][0]),Math.log(z),q)),zi:lerp(a,i,q),zp:press(t,.55)});touch(ZS[i][2],614,IO(t,.4,.75,.12))},ly);
zp(19,.5,0,'camera-zoom-05x');zp(20,1,1,'camera-zoom-1x');zp(21,2,2,'camera-zoom-2x');zp(22,5,3,'camera-zoom-5x');
const seq=(t,a)=>{let i=1;a.forEach(q=>{i+=(q[1]-q[2])*clamp(S(t,q[0],.34,1),0,1)});return i};
const DB=[393,110],db=(z,k)=>G({dy:-548},()=>dial(z,k));
/* 모드·줌 3: 한 모션. 고른 동작에 따라 이어 그림 */
F(3,23,'camera-zoom-buttons','모드·줌 3',ZB,4.400,'줌 단추 네 개|노란 원이 .5 → 1 → 2 → 5로 옮겨 감|1x|5x',2,t=>{switch((K.O.opt||{})['jn_camera-zoom-buttons']){
case 'camera-zoom-slider':{return db(1,S(t,.3,.4,.9));break}
case 'camera-zoom-slider-drag':{const g=E(t,.5,1.900);db(Math.exp(Math.log(2.800)*g),1);touch(lerp(260,120,g),70,IO(t,.3,2.500,.15));break}
default:{return zb(t,1,{i:seq(t,[[.5,0,1],[1.500,1,0],[2.400,2,1],[3.300,3,2]])});}}},K.one('jn_camera-zoom-buttons',['camera-zoom-buttons','camera-zoom-slider','camera-zoom-slider-drag'],[dk,
 dk,
 dk]));
K.acts('jn_camera-zoom-buttons',[['camera-zoom-buttons','줌 버튼 전환'],['camera-zoom-slider','줌 슬라이더 등장'],['camera-zoom-slider-drag','줌 슬라이더 드래그']],{'camera-zoom-buttons':{dur:4.4,parts:null,box:[210,56],spec:{"el":"줌 단추 네 개","steps":"노란 원이 .5 → 1 → 2 → 5로 옮겨 감","enter":"1x","hold":"","exit":"5x"},rl:null,ond:1,poster:null,k:[]},
'camera-zoom-slider':{dur:1.8,parts:null,box:[393,110],spec:{"el":"둥근 눈금 다이얼, 배율","steps":"줌 단추를 길게 누르면 아래에서 둥근 다이얼이 올라옴","enter":"아무것도 없음","hold":"","exit":"줌 다이얼"},rl:null,ond:1,poster:null,k:[]},
'camera-zoom-slider-drag':{dur:3.2,parts:null,box:[393,110],spec:{"el":"둥근 눈금 다이얼, 배율","steps":"손가락으로 끌면 눈금이 돌아가고 배율 숫자가 바뀜","enter":"1x","hold":"","exit":"2.8x"},rl:null,ond:1,poster:null,k:[]}});
/* 모드·줌 4: 한 모션. 고른 동작에 따라 이어 그림 */
F(3,26,'camera-zoom','모드·줌 4',Z,3.800,'화면, 줌 다이얼, 배율|줌 단추를 길게 누르고 끌면 다이얼이 나오며 화면이 부드럽게 확대됨 → 떼면 다이얼이 사라짐|1x|3.2x',2,t=>{switch((K.O.opt||{})['jn_camera-zoom']){
case 'camera-pinch-zoom':{const g=E(t,.6,1)-E(t,2.200,1);cam(t,{z:Math.exp(Math.log(2.600)*g)});[1,-1].forEach(d=>touch(SX+d*(35+70*g),390-d*(40+75*g),IO(t,.4,3.300,.15)));break}
default:{const g=E(t,1,1.500);cam(t,{z:Math.exp(Math.log(3.200)*g),dl:clamp(IO(t,.6,2.900,.35,.9),0,1),zi:null});touch(lerp(220,120,g),614,IO(t,.35,2.800,.15));}}},K.one('jn_camera-zoom',['camera-zoom','camera-pinch-zoom'],[ly,
 ly]));
K.acts('jn_camera-zoom',[['camera-zoom','줌 배율 변경'],['camera-pinch-zoom','화면 확대 및 축소 (두 손가락)']],{'camera-zoom':{dur:3.8,parts:null,box:[393,852],spec:{"el":"화면, 줌 다이얼, 배율","steps":"줌 단추를 길게 누르고 끌면 다이얼이 나오며 화면이 부드럽게 확대됨 → 떼면 다이얼이 사라짐","enter":"1x","hold":"","exit":"3.2x"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-pinch-zoom':{dur:3.8,parts:null,box:[393,852],spec:{"el":"화면, 배율","steps":"두 손가락을 벌리면 확대되고 오므리면 축소됨","enter":"1x","hold":"","exit":"1x"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]}});
const FB=[210,200],f1=(no,id,nm,d,sp,rl,fn)=>F(3,no,id,nm,FB,d,sp,rl,t=>fn(t),dk);
/* 초점·노출 2: 한 모션. 고른 동작에 따라 이어 그림 */
f1(29,'camera-focus-area','초점·노출 2',2.200,'노란 초점 사각형, 해 모양|크게 나타났다가 줄어들며 자리 잡음 → 두 번 깜빡임|아무것도 없음|초점 사각형',1,t=>{switch((K.O.opt||{})['jn_camera-focus-area']){
case 'camera-exposure-slider':{return focus(85,100,1,{ev:.8*E(t,.5,.6)-1.500*E(t,1.300,.8)+.7*E(t,2.200,.4),ln:IO(t,.4,2.600,.2,1)});break}
default:{return focus(85,100,S(t,.2,.3,.85),{a:t<.2?0:t>.55&&t<1?.55+.45*Math.cos((t-.55)*PI*2/.225):1});}}},K.one('jn_camera-focus-area',['camera-focus-area','camera-exposure-slider'],[null,
 null]));
K.acts('jn_camera-focus-area',[['camera-focus-area','초점 영역 표시'],['camera-exposure-slider','노출 슬라이더']],{'camera-focus-area':{dur:2.2,parts:null,box:[210,200],spec:{"el":"노란 초점 사각형, 해 모양","steps":"크게 나타났다가 줄어들며 자리 잡음 → 두 번 깜빡임","enter":"아무것도 없음","hold":"","exit":"초점 사각형"},rl:null,ond:1,poster:null,k:[]},
'camera-exposure-slider':{dur:3.2,parts:null,box:[210,200],spec:{"el":"초점 사각형, 해 모양, 세로줄","steps":"끌기 시작하면 세로줄이 나타나고 해가 위아래로 움직임 → 놓으면 줄이 사라짐","enter":"초점 사각형","hold":"","exit":"초점 사각형"},rl:null,ond:1,poster:null,k:[]}});
const lk=a=>{const s=L('자동 노출/초점 고정','AE/AF LOCK'),w=tw(s,14,600)+20;G({a},()=>{rr(SX-w/2,136,w,26,5,Y);mid(s,SX,154,14,600,'#111')})};
/* 초점·노출 1: 한 모션. 고른 동작에 따라 이어 그림 */
F(3,28,'camera-focus','초점·노출 1',Z,2.400,'화면, 노란 초점 사각형, 해 모양|화면을 누름 → 큰 사각형이 줄어들며 자리 잡음 → 흐리던 화면이 또렷해짐|카메라|초점이 맞은 카메라',1,t=>{switch((K.O.opt||{})['jn_camera-focus']){
case 'camera-focus-move':{const b=t>1.400;cam(t,{bl:.4*IO(t,1.350,1.500,.15,1),fn:()=>b?focus(290,520,S(t,1.400,.3,.85)):focus(140,290,1)});touch(290,520,IO(t,1.100,1.450,.12));break}
case 'camera-exposure':{const e=.8*E(t,.7,.7)-1.600*E(t,1.800,1);cam(t,{sc:{ev:e},fn:()=>focus(190,370,1,{ev:e,ln:IO(t,.6,3.100,.2,1)})});touch(244,370-e*62,IO(t,.4,3,.15));break}
case 'camera-focus-lock':{const p=t>1&&t<1.700?.12*Math.sin((t-1)*PI*2/.35):0;cam(t,{fn:()=>{G({s:1+p,x:205,y:370},()=>focus(205,370,S(t,.55,.3,.85),{a:t>.55?1:0}));lk(E(t,1.650,.2))}});touch(205,370,IO(t,.35,1.750,.15));break}
case 'camera-focus-unlock':{cam(t,{fn:()=>{const a=1-E(t,.85,.2);focus(205,370,1,{a});lk(a)}});touch(120,520,IO(t,.5,.9,.12));break}
default:{cam(t,{bl:.55*(E(t,.55,.12)-E(t,.8,.35)),fn:()=>focus(205,360,S(t,.7,.3,.85),{a:t>.7?1:0})});touch(205,360,IO(t,.4,.75,.12));}}},K.one('jn_camera-focus',['camera-focus','camera-focus-move','camera-exposure','camera-focus-lock','camera-focus-unlock'],[ly,
 ly,
 ly,
 ly,
 ly]));
K.acts('jn_camera-focus',[['camera-focus','화면 초점 맞추기'],['camera-focus-move','초점 위치 변경'],['camera-exposure','노출 조절'],['camera-focus-lock','자동 초점 및 노출 고정'],['camera-focus-unlock','초점 고정 해제']],{'camera-focus':{dur:2.4,parts:null,box:[393,852],spec:{"el":"화면, 노란 초점 사각형, 해 모양","steps":"화면을 누름 → 큰 사각형이 줄어들며 자리 잡음 → 흐리던 화면이 또렷해짐","enter":"카메라","hold":"","exit":"초점이 맞은 카메라"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-focus-move':{dur:3,parts:null,box:[393,852],spec:{"el":"화면, 초점 사각형","steps":"다른 곳을 누르면 사각형이 그 자리에 새로 나타남","enter":"첫 번째 초점","hold":"","exit":"두 번째 초점"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-exposure':{dur:3.6,parts:null,box:[393,852],spec:{"el":"화면, 초점 사각형, 해 모양","steps":"해 모양을 위로 끌면 화면이 밝아지고 아래로 끌면 어두워짐","enter":"보통 밝기","hold":"","exit":"어두워진 화면"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-focus-lock':{dur:3.2,parts:null,box:[393,852],spec:{"el":"화면, 초점 사각형, 고정 표시","steps":"길게 누르면 사각형이 커졌다 작아지며 두 번 튕김 → 위에 노란 고정 표시가 나타남","enter":"카메라","hold":"","exit":"초점이 고정된 카메라"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-focus-unlock':{dur:2,parts:null,box:[393,852],spec:{"el":"화면, 초점 사각형, 고정 표시","steps":"화면을 누름 → 고정 표시와 사각형이 사라짐","enter":"초점이 고정된 카메라","hold":"","exit":"카메라"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]}});
/* 04 모드 */
const cap=(s,y)=>{const w=tw(s,14,600)+22;rr(SX-w/2,y-13,w,26,13,'rgba(0,0,0,.45)');mid(s,SX,y+5,14,600,W)};
const xt={5:()=>{const y=560;[-2,-1,0,1,2].forEach(i=>{const a=i*.32,X=SX+Math.sin(a)*150,Yy=y+18-Math.cos(a)*18+Math.abs(i)*3,c=i===0;G({a:1-Math.abs(i)*.22},()=>{cir(X,Yy,c?17:13,'rgba(0,0,0,.4)',c?Y:'rgba(255,255,255,.7)',1.400);cir(X-(c?3:2),Yy-(c?3:2),c?8:6,c?Y:'rgba(255,255,255,.75)')})});cap(L('자연 조명','NATURAL LIGHT'),y-34)},6:(t)=>{const g=Lin(t||0,.8,2.200);ui(()=>{rr(20,350,353,96,8,'rgba(0,0,0,.35)','rgba(255,255,255,.7)',1.200)});ph(()=>{if(g>0)clip(20,350,30+300*g,96,8,()=>pic(1,20,350,353,96))});ui(()=>{line([[20,398],[373,398]],Y,1.200);const x=60+290*g;K.c().fillStyle=W;p3(x,398);cap(L('iPhone을 천천히 옮기십시오','Move iPhone continuously'),480)})}},p3=(x,y)=>{const g=K.c();g.beginPath();g.moveTo(x-16,y-6);g.lineTo(x,y-6);g.lineTo(x,y-14);g.lineTo(x+18,y);g.lineTo(x,y+14);g.lineTo(x,y+6);g.lineTo(x-16,y+6);g.closePath();g.fill()};
const vidm=(m,t)=>({m,y0:m===6?P0:null,y1:m===6?P1:null,top:m===6?()=>{}:m===5||m===4?null:m===3?null:y=>{const s=['',L('240 fps','240 fps'),L('4K · 30','4K · 30')][m];bolt(174,y,20,W,1);if(s)txt(s,200,y+5,14,600,W)},nozoom:m===6,left:m===2?(x,y)=>gb(x,y,23.500,(a,b)=>CAM.fnum(a,b,21,Y)):null,fn:xt[m]?()=>xt[m](t):null});
const md=(no,m,id,nm,el,rl)=>F(4,no,id,nm,Z,m===6?4:3,`${el}|${m===6?'촬영하면 화살표가 가로줄을 따라 오른쪽으로 가고 사진이 이어 붙음':'기본 모습을 유지'}|${nm}|${nm}`,rl||2,t=>cam(t,Object.assign(vidm(m,t),m===6?{sh:pr(t,.6)}:{})),ly);
md(35,4,'camera-mode-photo','사진 모드','셔터, 플래시, Live, 심도',1);md(36,3,'camera-mode-video','비디오 모드','빨간 녹화 버튼, 화질 표시');md(37,5,'camera-mode-portrait','인물 사진 모드','조명 효과, 심도 버튼');md(38,6,'camera-mode-panorama','파노라마 모드','가로 안내줄, 화살표, 안내 글');md(39,1,'camera-mode-slow-motion','슬로 모션 모드','빨간 녹화 버튼, 프레임 표시');md(40,0,'camera-mode-time-lapse','타임랩스 모드','눈금이 있는 녹화 버튼');md(41,2,'camera-mode-cinematic','시네마틱 모드','빨간 녹화 버튼, 심도 버튼');
F(4,42,'camera-mode-swipe','모드 선택 메뉴 좌우 스와이프',MB,4,'모드 이름, 노란 선택 표시|손가락으로 밀면 이름들이 옆으로 흐르고 가운데 모드가 노랗게 됨|사진|인물 사진',2,t=>{const i=PO-3*S(t,.6,.6,.95)+4*S(t,2.200,.7,.95);mb(t,clamp(i,0,6));touch(lerp(130,270,E(t,.4,.4)),32,IO(t,.3,.85,.12));touch(lerp(270,120,E(t,2,.4)),32,IO(t,1.900,2.450,.12))},dk);
/* 모드 전환: 한 모션. 고른 동작에 따라 이어 그림 */
F(4,43,'camera-mode-transition','모드 전환',Z,2.200,'화면, 모드 메뉴, 셔터|화면이 흐려지며 비율이 바뀌고 셔터 색이 바뀜 → 또렷해짐|사진 모드|비디오 모드',2,t=>{switch((K.O.opt||{})['jn_camera-mode-transition']){
case 'camera-mode-tour':{const u=t/1.200,m=Math.min(6,Math.floor(u)),f=u-m,i=m-(m>0?1-clamp(S(f*1.200,0,.35,1),0,1):0);cam(t,Object.assign(vidm(m,0),{m:i,vid:m<=3?1:m===4?1-clamp(S(f*1.200,0,.35,1),0,1):0,bl:m>0?1-E(f*1.200,.05,.35):0}));break}
default:{return cam(t,{m:PO-clamp(S(t,.6,.45,.95),0,1),bl:E(t,.55,.15)-E(t,.95,.35)});}}},K.one('jn_camera-mode-transition',['camera-mode-transition','camera-mode-tour'],[ly,
 ly]));
K.acts('jn_camera-mode-transition',[['camera-mode-transition','모드 전환 애니메이션'],['camera-mode-tour','모드별 UI 변화']],{'camera-mode-transition':{dur:2.2,parts:null,box:[393,852],spec:{"el":"화면, 모드 메뉴, 셔터","steps":"화면이 흐려지며 비율이 바뀌고 셔터 색이 바뀜 → 또렷해짐","enter":"사진 모드","hold":"","exit":"비디오 모드"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-mode-tour':{dur:8.4,parts:null,box:[393,852],spec:{"el":"모든 모드의 화면","steps":"타임랩스부터 파노라마까지 차례로 넘어가며 버튼과 표시가 바뀜","enter":"타임랩스","hold":"","exit":"파노라마"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]}});
/* 05 옵션 */
const IC1=[70,70],ico=(no,id,nm,sp,fn)=>F(5,no,id,nm,IC1,1.600,sp,2,t=>G({s:1.700*(1-.12*press(t,.4)),x:35,y:35},()=>fn(t)),dk);
/* 플래시·타이머·필터 1: 한 모션. 고른 동작에 따라 이어 그림 */
ico(45,'camera-flash-on','플래시·타이머·필터 1','번개 아이콘|빗금이 지워지며 노란색으로 바뀜|꺼진 플래시|켜진 플래시',t=>{switch((K.O.opt||{})['jn_camera-flash-on']){
case 'camera-flash-off':{const k=E(t,.5,.25);bolt(35,35,22,k<.5?Y:W,k);break}
default:{const k=E(t,.5,.25);bolt(35,35,22,k>.5?Y:W,1-k);}}},K.one('jn_camera-flash-on',['camera-flash-on','camera-flash-off'],[null,
 null]));
K.acts('jn_camera-flash-on',[['camera-flash-on','플래시 켜기'],['camera-flash-off','플래시 끄기']],{'camera-flash-on':{dur:1.6,parts:null,box:[70,70],spec:{"el":"번개 아이콘","steps":"빗금이 지워지며 노란색으로 바뀜","enter":"꺼진 플래시","hold":"","exit":"켜진 플래시"},rl:null,ond:1,poster:null,k:[]},
'camera-flash-off':{dur:1.6,parts:null,box:[70,70],spec:{"el":"번개 아이콘","steps":"빗금이 그어지며 흰색으로 바뀜","enter":"켜진 플래시","hold":"","exit":"꺼진 플래시"},rl:null,ond:1,poster:null,k:[]}});
const lb=(k,on)=>{const s=T('LIVE');G({a:k},()=>{const w=tw(s,13,700)+18;rr(SX-w/2,132,w,24,5,on?Y:'rgba(120,120,128,.8)');mid(s,SX,149,13,700,on?'#111':W)})};
const lv=(no,id,nm,on)=>F(5,no,id,nm,Z,2.200,`동심원 아이콘, LIVE 표시|아이콘을 누름 → ${on?'빗금이 지워지고 노랗게 되며 LIVE 표시가 잠깐 나타남':'빗금이 그어지고 LIVE 표시가 잠깐 나타남'}|Live Photo ${on?'꺼짐':'켜짐'}|Live Photo ${on?'켜짐':'꺼짐'}`,2,t=>{const k=E(t,.7,.25),q=on?k:1-k;cam(t,{lv:q>.5?2:0,lo:1-q,fn:()=>lb(IO(t,.75,1.700,.2,1),on)});touch(218,82,IO(t,.4,.75,.12))},ly);
lv(47,'camera-live-on','Live Photo 켜기',1);lv(48,'camera-live-off','Live Photo 끄기',0);
const pane=(t,a)=>S(t,a,.45,.88),TM=()=>L(['끔','3초','5초','10초'],['Off','3s','5s','10s']);
F(5,50,'camera-timer-countdown','타이머 카운트다운',[260,260],3.600,'큰 숫자|3 → 2 → 1로 바뀔 때마다 숫자가 살짝 커졌다 작아짐|3|아무것도 없음',2,t=>{const n=clamp(parseInt(T('3'))||3,1,10),sp=3/n,i=Math.floor((t-.2)/sp),u=t-.2-i*sp;if(t<.2||i>=n)return;G({s:lerp(1.250,1,S(u,0,.35,.8)),a:Lin(u,0,.08)*(1-E(u,sp-.15,.15)),x:130,y:130},()=>shade(14,2,'rgba(0,0,0,.35)',()=>mid(String(n-i),130,192,170,500,W)))},{own:1,dk:1});
/* 필터 */
const FL=()=>L(['원본','선명하게','선명한 웜톤','선명한 쿨톤','드라마틱','모노','실버톤','느와르'],['Original','Vivid','Vivid Warm','Vivid Cool','Dramatic','Mono','Silvertone','Noir']),FT=[null,'rgba(255,120,60,.13)','rgba(255,150,40,.24)','rgba(40,130,255,.22)','rgba(20,30,60,.32)','mono','silver','noir'],mono=(x,y,w,h,k,q)=>{const g=K.c();g.save();g.globalAlpha*=k;g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(x,y,w,h);g.restore();if(q)rr(x,y,w,h,0,`rgba(0,0,0,${q*k})`)},apf=(x,y,w,h,i,k)=>{const f=FT[i];if(!f||k<=0)return;if(f==='mono'||f==='silver'||f==='noir')mono(x,y,w,h,k,f==='noir'?.28:f==='silver'?.08:0);else G({a:k},()=>rr(x,y,w,h,0,f))};CAM.FL=FL;CAM.apf=apf;
const fsl=(i,y,o)=>{const f=FL(),c=Math.round(i);mid(f[c],SX,y-42,14,600,W);f.forEach((s,j)=>{const x=SX+(j-i)*62;if(x<-40||x>433)return;const b=j===c;clip(x-27,y-27,54,54,8,()=>{pic(1,x-27,y-27,54,54);apf(x-27,y-27,54,54,j,1)});if(b)rr(x-27,y-27,54,54,8,null,Y,2.200)})};CAM.fsl=fsl;
F(5,51,'camera-filter-select','카메라 필터 선택',[393,110],3.600,'필터 미리보기, 이름, 노란 테두리|옆으로 밀면 필터 칸이 흐르고 가운데 필터가 선택됨|원본|드라마틱',2,t=>{fsl(clamp(4*S(t,.7,1.100,1),0,7),74);touch(lerp(310,90,E(t,.5,.6)),74,IO(t,.35,1.150,.12))},dk);

F(5,52,'camera-filter','필터 적용',Z,4,'화면, 필터 줄|필터를 넘기면 화면 색이 바로 바뀜|원본|흑백 필터',2,t=>{const i=clamp(2*S(t,.8,.6,1)+3*S(t,2.200,.7,1),0,7),a=Math.floor(i),u=i-a;cam(t,{nozoom:1,fn:()=>{ph(()=>{apf(0,P0,393,P1-P0,a,1-u);if(u>.01)apf(0,P0,393,P1-P0,a+1,u)});fsl(i,600)}});touch(lerp(290,150,E(t,.6,.4)),600,IO(t,.5,1.050,.12)+IO(t,2,2.500,.12))},{ly:3});
const ST=()=>L(['표준','골드','로즈 골드','쿨 로즈','뉴트럴'],['Standard','Gold','Rose Gold','Cool Rose','Neutral']),SC=[null,'rgba(255,180,40,.2)','rgba(255,120,90,.2)','rgba(230,120,190,.18)','rgba(150,150,150,.16)'];
/* 플래시·타이머·필터 2: 한 모션. 고른 동작에 따라 이어 그림 */
F(5,49,'camera-timer','플래시·타이머·필터 2',Z,3.600,'타이머 선택 패널|아래에서 패널이 올라옴 → 3초를 누름 → 노랗게 선택되고 패널이 내려감|카메라|타이머가 켜진 카메라',2,t=>{switch((K.O.opt||{})['jn_camera-timer']){
case 'camera-aspect-ratio':{const a=clamp(S(t,1.200,.4,.95),0,1),b=clamp(S(t,2.700,.4,.95),0,1),y0=lerp(lerp(P0,190,a),40,b),y1=lerp(lerp(P1,583,a),738,b);cam(t,{y0,y1,ba:0,nozoom:1,nobot:1,fn:()=>ch(pane(t,.2),L('화면비','Aspect Ratio'),['4:3','1:1','16:9'],a+b)});touch(SX,791,IO(t,.9,1.250,.12));touch(312,791,IO(t,2.400,2.750,.12));break}
case 'camera-photographic-style':{const k=S(t,.9,.45,1),q=clamp(k,0,1),g=E(t,2.200,1.200);cam(t,{ba:0,nobot:1,nozoom:1,sc:{tint:q>0?`rgba(255,${Math.round(180-30*g)},40,${.2*q+.12*g})`:null},fn:()=>gp(pane(t,.2),y=>{const n=ST();[0,1,2].forEach(i=>{const x=SX+(i-k)*150;G({a:1-clamp(Math.abs(i-k)*.6,0,.7)},()=>mid(n[i],x,y+44,17,600,Math.abs(i-k)<.5?Y:W))});const cx=SX,cy=y+128;rr(cx-62,cy-62,124,124,18,'rgba(0,0,0,.35)');for(let a=0;a<81;a++){const u=a%9-4,v=Math.floor(a/9)-4;cir(cx+u*13,cy+v*13,1.300,'rgba(255,255,255,.6)')}const X=cx+34*g,Yy=cy-26*g;cir(X,Yy,9,null,W,2.500);line([[60,y+216],[333,y+216]],'rgba(255,255,255,.3)',4);line([[60,y+216],[lerp(196,270,g),y+216]],Y,4);cir(lerp(196,270,g),y+216,9,W);touch(X,Yy,IO(t,1.950,3.600,.15))},{y:600})});touch(lerp(280,130,E(t,.7,.35)),645,IO(t,.6,1.100,.12));break}
default:{const k=pane(t,.4)-S(t,2.600,.4,1);cam(t,{ba:1-clamp(k*2,0,1),fn:()=>{ch(k,L('타이머','Timer'),TM(),clamp(S(t,1.700,.25,1),0,1));if(t>2.600)G({a:E(t,2.700,.3)},()=>{CAM.timer(262,82,20,Y);txt(TM()[1],275,87,14,600,Y)})}});touch(153,791,IO(t,1.400,1.750,.12));}}},K.one('jn_camera-timer',['camera-timer','camera-aspect-ratio','camera-photographic-style'],[ly,
 ly,
 ly]));
K.acts('jn_camera-timer',[['camera-timer','타이머 설정'],['camera-aspect-ratio','화면 비율 변경'],['camera-photographic-style','사진 스타일 선택']],{'camera-timer':{dur:3.6,parts:null,box:[393,852],spec:{"el":"타이머 선택 패널","steps":"아래에서 패널이 올라옴 → 3초를 누름 → 노랗게 선택되고 패널이 내려감","enter":"카메라","hold":"","exit":"타이머가 켜진 카메라"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-aspect-ratio':{dur:4.2,parts:null,box:[393,852],spec:{"el":"화면, 비율 선택 패널","steps":"1:1을 누르면 화면이 정사각형으로, 16:9를 누르면 길게 바뀜","enter":"4:3","hold":"","exit":"16:9"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-photographic-style':{dur:4.6,parts:null,box:[393,852],spec:{"el":"화면, 스타일 이름, 점으로 된 조절판, 강도 줄","steps":"옆으로 넘기면 스타일이 바뀜 → 점판 위의 손잡이를 끌면 톤과 색이 달라짐","enter":"표준","hold":"","exit":"골드"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]}});
const nv={sc:{ev:-.65,i:2}};
/* 앞뒤 카메라: 화면이 흐려지며 뒤집힘 */
const fl=(no,id,nm,a)=>F(5,no,id,nm,Z,2.200,`화면, 전환 버튼|버튼을 누름 → 아이콘이 돌고 화면이 흐려지며 가로로 뒤집힘 → ${a?'앞쪽':'뒤쪽'} 카메라 화면이 또렷해짐|${a?'후면':'전면'} 카메라|${a?'전면':'후면'} 카메라`,2,t=>{const k=clamp(S(t,.7,.5,1),0,1),f=k>.5?a:1-a,c=Math.abs(Math.cos(k*PI));clip(0,0,393,852,55,()=>{bk(()=>rr(0,P0,393,P1-P0,0,'#000'));cam(t,{bl:E(t,.65,.15)-E(t,1.050,.35),sc:f?{fr:1}:{},fr:PI*S(t,.65,.5,.8),pf:press(t,.6),y0:P0,y1:P1});ph(()=>{if(c<.98&&!lay())rr(0,P0,393,P1-P0,0,`rgba(0,0,0,${.55*(1-c)})`)})});touch(336,798,IO(t,.4,.75,.12))},ly);
fl(58,'camera-front','전면 카메라 전환',1);fl(59,'camera-rear','후면 카메라 전환',0);
/* 야간·매크로·설정 판: 한 모션. 고른 동작에 따라 이어 그림 */
F(5,55,'camera-night-mode','야간·매크로·설정 판',Z,2.600,'어두운 화면, 노란 달 아이콘|어두운 곳에서 위쪽에 노란 달 아이콘이 나타남|카메라|야간 모드가 켜진 카메라',1,t=>{switch((K.O.opt||{})['jn_camera-night-mode']){
case 'camera-night-exposure':{const n=clamp(parseInt(T('3초'))||3,1,30),u=Lin(t,1.200,3),l=Math.ceil(n*(1-u)-.001);cam(t,{sc:{i:2,ev:-.65+.45*u*(u<1?1:0)},ni:1,ns:(u>0&&u<1?l:n)+L('초','s'),sh:pr(t,1),flash:blink(t,4.250),fn:()=>{if(u>0&&u<1){const g=K.c();g.strokeStyle=Y;g.lineWidth=2.500;g.beginPath();g.arc(SX,SY,38.300,-PI/2,-PI/2+PI*2*u);g.stroke();cap(L('iPhone을 움직이지 마십시오','Hold still'),560)}}});touch(SX,SY,IO(t,.8,1.150,.12));break}
case 'camera-macro':{const k=E(t,.9,.35);cam(t,{z:lerp(1.500,1.900,k),zi:1,bl:.5*IO(t,.85,1,.15,1),fn:()=>{const q=S(t,1.100,.4,.7);G({a:clamp(q*2,0,1),s:lerp(.4,1,q),x:35,y:614},()=>{cir(35,614,18.700,'rgba(20,22,18,.6)');mac(35,614,23,Y)})}});break}
case 'camera-settings-expand':{const k=S(t,.75,.48,.86);cam(t,{pg:press(t,.6),ba:1-clamp(k*2,0,1),nozoom:k>.5,fn:()=>grid(k)});touch(336,SY,IO(t,.4,.8,.12));break}
case 'camera-settings-collapse':{const g=E(t,.5,.3),k=1-.25*g-.75*S(t,.8,.4,1);cam(t,{ba:1-clamp(k*2,0,1),nozoom:k>.5,fn:()=>grid(k)});touch(SX,lerp(510,650,g),IO(t,.35,.85,.12));break}
default:{return cam(t,Object.assign({ni:E(t,.8,.3)},nv));}}},K.one('jn_camera-night-mode',['camera-night-mode','camera-night-exposure','camera-macro','camera-settings-expand','camera-settings-collapse'],[ly,
 ly,
 ly,
 ly,
 ly]));
K.acts('jn_camera-night-mode',[['camera-night-mode','야간 모드 표시'],['camera-night-exposure','야간 모드 노출 시간 표시'],['camera-macro','매크로 촬영 전환'],['camera-settings-expand','카메라 설정 패널 확장'],['camera-settings-collapse','카메라 설정 패널 축소']],{'camera-night-mode':{dur:2.6,parts:null,box:[393,852],spec:{"el":"어두운 화면, 노란 달 아이콘","steps":"어두운 곳에서 위쪽에 노란 달 아이콘이 나타남","enter":"카메라","hold":"","exit":"야간 모드가 켜진 카메라"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-night-exposure':{dur:5,parts:null,box:[393,852],spec:{"el":"달 아이콘, 노출 시간, 셔터","steps":"달 옆에 노출 시간이 나타남 → 찍는 동안 시간이 줄며 화면이 점점 밝아짐","enter":"야간 모드","hold":"","exit":"찍은 뒤"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-macro':{dur:2.8,parts:null,box:[393,852],spec:{"el":"화면, 꽃 모양 버튼","steps":"가까이 가면 화면이 살짝 바뀌며 울트라 와이드로 전환되고 노란 꽃 버튼이 나타남","enter":"카메라","hold":"","exit":"접사 카메라"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-settings-expand':{dur:2.2,parts:null,box:[393,852],spec:{"el":"점 여섯 개 버튼, 유리 패널, 도구 아이콘","steps":"버튼을 누름 → 아래에서 둥근 유리 패널이 올라옴","enter":"카메라","hold":"","exit":"도구 패널이 열린 카메라"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-settings-collapse':{dur:2,parts:null,box:[393,852],spec:{"el":"유리 패널","steps":"손가락으로 아래로 쓸어내림 → 패널이 내려가 사라짐","enter":"도구 패널이 열린 카메라","hold":"","exit":"카메라"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]}});
/* 06 동영상 */
const vc=(t,o)=>cam(t,Object.assign({m:VD},o)),rcam=(t,o)=>vc(t,Object.assign({rec:1,ba:0,right:()=>{}},o,{fn:()=>{const r=o&&o.rx!=null?o.rx:1;G({a:r},()=>{gb(56.300,SY,23.500,(x,y)=>{if(!(o&&o.pz))ic('pause',x,y,20,W)},{p:o&&o.pp});if(o&&o.pz)cir(56.300,SY,8,RD);gb(336,SY,23.500,(x,y)=>{cir(x,y,13,W);cir(x,y,14.800,null,'rgba(0,0,0,.4)',1.500)})});if(o&&o.fx)o.fx()}}));
const s0=()=>{const p=T('00:00:00').split(':').map(v=>parseInt(v)||0);return p.length>2?p[0]*3600+p[1]*60+p[2]:p[0]*60+(p[1]||0)};
/* 동영상 녹화 1: 한 모션. 고른 동작에 따라 이어 그림 */
F(6,62,'camera-video-enter','동영상 녹화 1',Z,2,'화면, 모드 메뉴, 녹화 버튼|사진에서 비디오로 넘어가며 화면이 길어지고 버튼이 빨개짐|사진 모드|비디오 모드',2,t=>{switch((K.O.opt||{})['jn_camera-video-enter']){
case 'camera-video-record':{const k=S(t,.8,.36,.8),q=clamp(k,0,1);vc(t,{rec:q>0?k:null,tm:t>.8?t-.8:0,sh:pr(t,.65),ba:1-q,right:q>0?()=>{}:null,fn:()=>{if(q>0)G({a:q},()=>{gb(56.300,SY,23.500,(x,y)=>ic('pause',x,y,20,W));gb(336,SY,23.500,(x,y)=>cir(x,y,13,W))})}});touch(SX,SY,IO(t,.45,.85,.12));break}
case 'camera-record-pause':{const z=t>1;rcam(t,{tm:12+Math.min(t,1),pz:z,pp:press(t,.85),sc:{dx:z?0:0}});touch(56,SY,IO(t,.6,1.050,.12));break}
case 'camera-record-resume':{const z=t<1;rcam(t,{tm:13+Math.max(0,t-1),pz:z,pp:press(t,.85)});touch(56,SY,IO(t,.6,1.050,.12));break}
case 'camera-video-stop':{const k=1-S(t,.85,.36,.8),q=clamp(k,0,1);vc(t,{rec:q>.02?k:null,tm:q>.02?15+Math.min(t,.85):null,sh:pr(t,.7),ba:1-q,right:q>.5?()=>{}:null,th:t>1.100?1:2,ths:t>1.100?lerp(.55,1,S(t,1.100,.38,.6)):1,fn:()=>{if(q>.02)G({a:q},()=>{gb(56.300,SY,23.500,(x,y)=>ic('pause',x,y,20,W));gb(336,SY,23.500,(x,y)=>cir(x,y,13,W))})}});touch(SX,SY,IO(t,.5,.9,.12));break}
case 'camera-record-zoom':{const k=clamp(S(t,1,.7,1),0,1);rcam(t,{tm:8+t,z:Math.pow(2,k),zi:1+k});touch(ZS[2][2],614,IO(t,.7,1.050,.12));break}
case 'camera-record-ui':{const q=E(t,.7,.35);vc(t,{rec:q>0?q:null,tm:t>.7?t-.7:0,ba:1-q,right:q>0?()=>{}:null,fn:()=>G({a:q},()=>{gb(56.300,SY,23.500,(x,y)=>ic('pause',x,y,20,W));gb(336,SY,23.500,(x,y)=>cir(x,y,13,W))})});break}
case 'camera-video-complete':{return vc(t,{ba:E(t,.4,.3),right:t<.4?()=>{}:null,th:1,ths:S(t,.6,.4,.6)});break}
default:{cam(t,{m:PO-clamp(S(t,.6,.42,.95),0,1),bl:IO(t,.6,.9,.2,1)});touch(136,798,IO(t,.3,.65,.12));}}},K.one('jn_camera-video-enter',['camera-video-enter','camera-video-record','camera-record-pause','camera-record-resume','camera-video-stop','camera-record-zoom','camera-record-ui','camera-video-complete'],[ly,
 ly,
 ly,
 ly,
 ly,
 ly,
 ly,
 ly]));
K.acts('jn_camera-video-enter',[['camera-video-enter','비디오 모드 진입'],['camera-video-record','녹화 시작'],['camera-record-pause','녹화 일시정지'],['camera-record-resume','녹화 재개'],['camera-video-stop','녹화 종료'],['camera-record-zoom','녹화 중 줌 변경'],['camera-record-ui','동영상 촬영 중 UI 변화'],['camera-video-complete','동영상 촬영 완료']],{'camera-video-enter':{dur:2,parts:null,box:[393,852],spec:{"el":"화면, 모드 메뉴, 녹화 버튼","steps":"사진에서 비디오로 넘어가며 화면이 길어지고 버튼이 빨개짐","enter":"사진 모드","hold":"","exit":"비디오 모드"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-video-record':{dur:3.2,parts:null,box:[393,852],spec:{"el":"녹화 버튼, 빨간 시간 표시","steps":"버튼을 누름 → 빨간 원이 둥근 네모로 줄어듦 → 위쪽 시간이 빨간 배경으로 바뀌며 올라감","enter":"비디오 모드","hold":"","exit":"녹화 중"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-record-pause':{dur:3,parts:null,box:[393,852],spec:{"el":"일시정지 버튼, 시간 표시","steps":"일시정지를 누름 → 시간이 멈추고 배경색이 옅어지며 버튼이 빨간 점으로 바뀜","enter":"녹화 중","hold":"","exit":"일시정지"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-record-resume':{dur:3,parts:null,box:[393,852],spec:{"el":"빨간 점 버튼, 시간 표시","steps":"빨간 점을 누름 → 시간이 다시 올라가고 배경이 진해짐","enter":"일시정지","hold":"","exit":"녹화 중"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-video-stop':{dur:2.6,parts:null,box:[393,852],spec:{"el":"녹화 버튼, 시간 표시, 썸네일","steps":"네모를 누름 → 다시 빨간 원으로 커지고 시간이 0으로 돌아감 → 썸네일이 바뀜","enter":"녹화 중","hold":"","exit":"비디오 모드"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-record-zoom':{dur:3.6,parts:null,box:[393,852],spec:{"el":"화면, 줌 단추, 시간 표시","steps":"녹화하면서 2x를 누름 → 화면이 부드럽게 확대됨","enter":"1x 녹화","hold":"","exit":"2x 녹화"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-record-ui':{dur:3,parts:null,box:[393,852],spec:{"el":"녹화 버튼, 시간, 일시정지, 사진 찍기 버튼","steps":"모드 메뉴와 썸네일이 사라지고 일시정지와 흰 버튼이 나타남","enter":"비디오 모드","hold":"","exit":"녹화 중 UI"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]},
'camera-video-complete':{dur:2.2,parts:null,box:[393,852],spec:{"el":"썸네일, 모드 메뉴, 녹화 버튼","steps":"녹화가 끝난 직후 버튼들이 돌아오고 새 썸네일이 튀어나옴","enter":"녹화 직후","hold":"","exit":"비디오 모드"},rl:null,ond:0,poster:null,k:["ly:,u,b,p"]}});
/* 동영상 녹화 2: 한 모션. 고른 동작에 따라 이어 그림 */
F(6,64,'camera-record-button','동영상 녹화 2',SB,3,'녹화 버튼|원 → 둥근 네모 → 원으로 바뀜|녹화 전 버튼|녹화 전 버튼',2,t=>{switch((K.O.opt||{})['jn_camera-record-button']){
case 'camera-record-timer':{return G({dx:75-SX,dy:27-82},()=>recT(82,{tm:s0()+t,rec:1}));break}
case 'camera-video-thumbnail':{const k=S(t,.5,.38,.6);[[2,1],[4,k]].forEach(q=>{if(q[1]>0)G({s:q[1],x:45,y:45},()=>{clip(21.500,21.500,47,47,23.500,()=>pic(q[0],21.500,21.500,47,47));cir(45,45,23,null,'rgba(255,255,255,.35)',1)})});break}
default:{shut(sx,sy,{vid:1,rec:S(t,.6,.36,.8)-S(t,2.100,.36,.8),p:pr(t,.45)+pr(t,1.950)});touch(sx,sy,IO(t,.25,.65,.12)+IO(t,1.750,2.150,.12));}}},K.one('jn_camera-record-button',['camera-record-button','camera-record-timer','camera-video-thumbnail'],[dk,
 dk,
 null]));
K.acts('jn_camera-record-button',[['camera-record-button','녹화 중 빨간색 버튼'],['camera-record-timer','녹화 시간 카운터'],['camera-video-thumbnail','촬영한 동영상 썸네일 갱신']],{'camera-record-button':{dur:3,parts:null,box:[110,110],spec:{"el":"녹화 버튼","steps":"원 → 둥근 네모 → 원으로 바뀜","enter":"녹화 전 버튼","hold":"","exit":"녹화 전 버튼"},rl:null,ond:1,poster:null,k:[]},
'camera-record-timer':{dur:6,parts:null,box:[150,54],spec:{"el":"빨간 배경, 시:분:초","steps":"1초마다 숫자가 올라감","enter":"00:00:00","hold":"","exit":"00:00:05"},rl:null,ond:1,poster:null,k:[]},
'camera-video-thumbnail':{dur:1.6,parts:null,box:[90,90],spec:{"el":"동그란 썸네일","steps":"동영상의 첫 장면이 작은 크기에서 튀어나옴","enter":"이전 사진","hold":"","exit":"동영상 썸네일"},rl:null,ond:null,poster:null,k:[]}});
CAM.pr=pr;CAM.blink=blink;
})();
