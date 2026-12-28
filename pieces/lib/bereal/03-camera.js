/* 03 카메라 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,tw,wrap,touch}=K,{c01,opt,lb,lp,lt,lu,seg,push:nav,ty,IOe,kb,ask,DIR}=IG,{W,BK,MU,CD,C2,LN,RD,BL,GN,YL,KT,V,F,bg,hit,pr,seq,AP,tl,tm,tr,para,pm,q,ib,logo,pic,self,PW,PHH,dual,blur,btn,sw,rows,head,sheet,toast,tst,skel,spin,av,un,nm,cur,inp,EMJ,rm,app,mmss,PS,top,post,HP,HH,feed,capb,CY,cam,send,CM,det,cbar,prof,cell,CW,CH,cpos,mem,day,frow,frs,PN,NK,push}=BR;
/* 앞뒤 차례로 찍기. a 셔터 누른 때 */
const shot=(t,a,o)=>{o=o||{};const b=a+.35,c=b+1,d=c+.45;if(t<b)cam(Object.assign({b:5,u:Math.min(t,a+.1),tm:96-t,ps:pr(t,a),fl:t<a+.1?0:1-E(t,a+.1,.25)},o.c));else if(t<d){const f=t>=c?1-E(t,c,.3):0;cam({m:1,f:0,u:t<c?t:c,tm:96-a,ps:0,fl:f,msg:t<c?T('웃어요!'):null,ma:S(t,b,.25,1)*(1-E(t,c-.2,.2)),zl:0});lu(()=>rr(27,CY+11,79,105,11,BK));pic(5,29,CY+13,75,101,9)}else{const k=S(t,d,.45,.85);send({sa:E(t,d+.25,.3),sub:o.sub});if(k<1)G({a:1-c01(k)},()=>{lb(()=>rr(-2,650,397,210,0,BK))})}};BR.shot=shot;
/* 카메라: 한 모션. 고른 동작에 따라 이어 그림 */
V(3,'cam-open','카메라',2.600,'촬영 단추, 카메라 화면|피드 아래의 동그란 단추를 누르면 카메라 화면이 올라오고 남은 시간이 보임|피드|카메라',2,t=>{switch((K.O.opt||{})['jn_br-cam-open']){
case 'br-cam-flip':{const x=opt('dir')==='x',k=E(t,.75,.45);cam({b:5,u:t,tm:110-t,m:x?1:0,flip:k,pr1:k});hit(319,716,t,.7);break}
case 'br-cam-focus':{const m=opt('m');if(m==='z'){const k=IOe(t,.5,1);cam({b:5,u:t,tm:104-t,zm:k});const f=IO(t,.4,1.550,.12),d=30+62*k;touch(196-d,390+d*.6,f);touch(196+d,390-d*.6,f)}else if(m==='f'){cam({b:5,u:t,tm:104-t,fa:t>.8,pf:pr(t,.75)});hit(74,716,t,.75)}else{cam({b:5,u:t,tm:104-t,fo:[250,330,S(t,.7,.3,.7)*(1-E(t,2,.3))]});hit(250,330,t,.7)}break}
case 'br-shoot':{shot(t,.8);hit(196.500,716,t,.8);break}
case 'br-shutter':{cam({b:5,u:Math.min(t,.8),tm:96-t,ps:pr(t,.7),fl:t<.8?0:1-E(t,.8,.35)});hit(196.500,716,t,.7);break}
case 'br-pip-size':{if(opt('m2')==='s'){const k=IOe(t,.6,.8)-.75*IOe(t,1.750,.7);send({ps:1+.32*k});touch(lerp(134,170,k),lerp(306,354,k),IO(t,.5,2.500,.12))}else{const k=S(t,.7,.55,.85);send({x:0,px:k,pp:IO(t,.5,1.200,.12)});touch(lerp(83,310,c01(k)),236,IO(t,.5,1.200,.12))}break}
case 'br-retake':{const a=.6,b=2.050,k=E(t,b+.15,.35);if(k<1)send({px1:pr(t,a)});if(k>0)G({a:K.ts(k)},()=>cam({b:6,u:t,tm:71-t,rt:T('다시 찍기 1번')}));ask(t,{ti:T('다시 찍을까요?'),bd:T('다시 찍은 횟수는 친구들에게 보여요.'),bs:[[T('취소'),''],[T('다시 찍기'),'b']]},a+.15,b,1);hit(349,178,t,a);break}
default:{const a=.6,k=c01(S(t,a+.1,.45,1));feed({lk:1,pcap:pr(t,a)});if(k>0)G({dy:(1-k)*860},()=>clip(0,0,393,860,0,()=>cam({b:5,u:t,tm:118-Math.max(0,t-1.200)})));hit(196.500,780,t,a);}}},K.one('jn_br-cam-open',['br-cam-open','br-cam-flip','br-cam-focus','br-shoot','br-shutter','br-pip-size','br-retake'],[{parts:[1.300,2.200]},
 {opts:[DIR('앞쪽으로','뒤쪽으로')]},
 {opts:[seg('m','동작',[['','초점'],['z','확대'],['f','플래시']])]},
 {parts:[.6,3.200]},
 null,
 K.ren({opts:[seg('m','동작',[['','자리 옮기기'],['s','크기 바꾸기']])]},{"m":"m2"}),
 {parts:[.4,2.900]}]));
K.acts('jn_br-cam-open',[['br-cam-open','카메라 열기'],['br-cam-flip','앞뒤 카메라 바꾸기'],['br-cam-focus','초점·확대·플래시'],['br-shoot','앞뒤 사진 찍기'],['br-shutter','셔터 누르기'],['br-pip-size','작은 사진 자리·크기'],['br-retake','다시 찍기']],{'br-cam-open':{dur:2.6,parts:[1.3,2.2],box:[393,852],spec:{"el":"촬영 단추, 카메라 화면","steps":"피드 아래의 동그란 단추를 누르면 카메라 화면이 올라오고 남은 시간이 보임","enter":"피드","hold":"","exit":"카메라"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-cam-flip':{dur:2.4,parts:null,box:[393,852],spec:{"el":"뒤쪽 화면, 앞쪽 화면, 바꾸기 단추","steps":"바꾸기를 누르면 단추가 돌고 화면이 뒤집혀 다른 카메라가 보임","enter":"한쪽 카메라","hold":"","exit":"반대쪽 카메라"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'br-cam-focus':{dur:2.8,parts:null,box:[393,852],spec:{"el":"노란 초점 칸, 배율, 번개","steps":"화면을 누르면 노란 칸이 줄어들며 초점이 맞고, 벌리면 커지고, 번개를 누르면 플래시가 켜짐","enter":"카메라","hold":"","exit":"바뀐 카메라"},rl:null,ond:0,poster:null,k:["m:,z,f","ly:,bg,ph,tx,ui"]},
'br-shoot':{dur:4,parts:[0.6,3.2],box:[393,852],spec:{"el":"셔터, 번쩍임, 앞쪽 사진, 찍은 결과","steps":"셔터를 누르면 뒤쪽을 먼저 찍고 바로 앞쪽을 찍은 뒤 두 사진이 합쳐짐","enter":"카메라","hold":"","exit":"앞뒤 사진"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-shutter':{dur:1.8,parts:null,box:[393,852],spec:{"el":"셔터 단추, 번쩍임","steps":"누르면 고리가 작아졌다 돌아오고 화면이 하얗게 번쩍임","enter":"셔터","hold":"","exit":"찍힌 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'br-pip-size':{dur:3,parts:null,box:[393,852],spec:{"el":"작은 사진","steps":"작은 사진을 끌어 반대쪽에 두거나 모서리를 당겨 크기를 바꿈","enter":"왼쪽 위","hold":"","exit":"바뀐 자리"},rl:null,ond:0,poster:null,k:["m2:,s","ly:,bg,ph,tx,ui"]},
'br-retake':{dur:3.4,parts:[0.4,2.9],box:[393,852],spec:{"el":"닫기 단추, 확인 창, 카메라","steps":"X를 누르면 다시 찍을지 묻고, 고르면 카메라로 돌아가 다시 찍은 횟수가 보임","enter":"찍은 사진","hold":"","exit":"카메라"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();
