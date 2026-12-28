/* 02 핀·저장 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch}=K,{c01,lb,lu,seg,opt,ty,kb,tl,tm,KT,cut}=IG,{hit,pr,seq,AP}=FO,{V,home,homeL,pin,picker,toast,sheet,bn,PD,ti,av,an,q,cur,RD,BK,SB,C1,mas,lay,pp}=PI,D=(p,o)=>Object.assign({parts:p},o),SG=seg('b','보드',[['','우리 집 거실'],['3','배경화면'],['4','여름 포스터']]);
const CS=()=>[[2,T('차곡식탁'),T('소파 색 너무 예뻐요'),T('1일')],[1,T('무이 포스터'),T('창 방향이 남서쪽인가요?'),T('9시간')]];
V(2,'comment','댓글 달기',6,'댓글 판, 키보드, 새 댓글|글자가 찍히고 보내면 댓글이 올라감|핀 상세|댓글이 달린 판',2,t=>{const s=T('이 색 조합 그대로 따라 해 볼래요'),a=.6,y=ty(t,1.750,s,10),e=y.end+.45,k=S(t,a+.05,.45,1),kk=S(t,1.250,.4,1)*(1-S(t,e+.15,.4,1)),sent=t>e+.05,L=CS();if(sent)L.push([-1,T('김하루'),s,T('방금'),S(t,e+.1,.4,.9)]);pin({i:0});sheet(k,lerp(420,420+KI,c01(kk)),T('댓글'),Y=>{L.forEach(([w,n,x,d,z],j)=>G({a:z==null?1:c01(z),dy:z==null?0:(1-c01(z))*18},()=>{const y0=Y+j*66;av(w,36,y0+24,36);tl(n,64,y0+20,14.500,700,BK);tl(cut(x,300,15,400),64,y0+40,15,400,BK);tl(d,72+tw(n,14.500,700),y0+20,12.500,400,SB)}));const b=lerp(822,KT-10,c01(kk));lb(()=>{rr(0,b-56,393,100,0,'#fff');rr(56,b-46,322,46,23,'#fff','#b9b9b2',1.300)});av(-1,33,b-23,34);const v=t>1.750&&!sent?y.s||'':'';tl(cut(v||T('댓글 추가'),250,15.500,400),72,b-17.500,15.500,400,v?BK:SB);if(kk>.8&&!sent)cur(72+tw(v,15.500,400)+2,b-17,t);lu(()=>G({s:1-.15*pr(t,e),x:356,y:b-23},()=>q('send',356,b-23,20,RD)))});kb(kk,y);hit(102,667,t,a);hit(190,799,t,1.250);hit(356,KT-33,t,e)},D([.6,5],{rlx:1}));const KI=852-KT-10;
const SH=o=>{const L=[['차곡식탁',2],['무이 포스터',1],['온유의 방',0],['패턴상점 결',3],['걷는 하진',4]];return y=>{L.forEach(([n,i],j)=>AP(o.ap,j,()=>{const x=47+j*75;G({s:1-.07*(j===1?o.p||0:0),x,y:y+30},()=>av(i,x,y+30,56));if(j===1&&o.ck>0)lu(()=>G({s:o.ck,x:x+20,y:y+50},()=>{K.cir(x+20,y+50,12,'#fff');K.cir(x+20,y+50,10,RD);q('check',x+20,y+50,12,'#fff',3)}));K.txt(cut(T(n),70,12,500),x,y+76,12,500,BK,'center')}));[['link','링크 복사'],['msg','메시지로 보내기'],['dl','이미지 다운로드'],['ext','다른 앱으로 공유']].forEach(([ic,s],j)=>{lb(()=>rr(18,y+100+j*56,44,44,14,C1));lu(()=>q(ic,40,y+122+j*56,20));tl(T(s),76,y+128+j*56,16,500,BK)})}};
/* 핀: 한 모션. 고른 동작에 따라 이어 그림 */
V(2,'save','핀',3.800,'저장 단추, 보드 고르기 판|빨간 저장을 누르면 보드 목록이 올라오고 고르면 검은 저장됨으로 바뀜|핀 상세|저장된 핀',2,t=>{switch((K.O.opt||{})['jn_pi-pin-save']){
case 'pi-pin-quick':{const b=+opt('b')||0,a=.6,c=1.950,k=S(t,a+.05,.45,1)*(1-S(t,c+.35,.4,1)),e=homeL({})[1];home({p:{1:pr(t,a)},on:{1:S(t,c+.45,.35,.7)}});picker(k,{p:{[b]:IO(t,c-.1,c+.2,.1)},ck:b,ckk:S(t,c+.03,.3,.7),add:t>c?b:-1});hit(e.x+e.w-23,e.y+e.h-23,t,a);hit(150,482+b*62,t,c);break}
case 'pi-pin-like':{const a=.6;pin({i:0,like:E(t,a,.35)});hit(27,PD[0][1]*393+36,t,a);break}
case 'pi-pin-share':{const a=.6,c=1.700,k=S(t,a+.05,.45,1)*(1-S(t,c+.55,.4,1));pin({i:0});sheet(k,410,T('공유'),SH({ap:seq(t,a+.15,.05),p:pr(t,c),ck:S(t,c+.03,.35,.65)}));hit(150,666,t,a);hit(122,532,t,c);break}
case 'pi-pin-menu':{const a=.6,k=S(t,a+.05,.42,1);pin({i:0});sheet(k,320,T('이 핀으로'),y=>['이미지 다운로드','메시지로 보내기','링크 복사','비슷한 핀 덜 보기'].forEach((s,j)=>{const p=j===0?IO(t,1.550,1.950,.1):0;if(p)lb(()=>G({a:p},()=>rr(8,y+j*54,377,50,14,C1)));tl(T(s),22,y+31+j*54,16.500,500,BK)}));hit(198,667,t,a);hit(120,620,t,1.700);break}
case 'pi-pin-more':{const z=[.6,1.900],y=K.roll(t,z.reduce((s,a)=>s+410*E(t,a,1),0),410,1050);pin({i:17,y});z.forEach(a=>touch(200,lerp(640,320,E(t,a,.3)),IO(t,a-.15,a+.3,.1)));break}
case 'pi-pin-follow':{const a=.6;pin({i:17,fo:E(t,a,.28),fp:pr(t,a)});hit(340,591,t,a);break}
default:{const b=+opt('b')||0,a=.6,c=2.050,k=S(t,a+.05,.45,1)*(1-S(t,c+.35,.4,1)),on=E(t,c+.4,.25);pin({i:5,on,bn:bn(b),p:pr(t,a)});picker(k,{p:{[b]:IO(t,c-.1,c+.2,.1)},ck:b,ckk:S(t,c+.03,.3,.7),add:t>c?b:-1});hit(334,608,t,a);hit(150,482+b*62,t,c);}}},K.one('jn_pi-pin-save',['pi-pin-save','pi-pin-quick','pi-pin-like','pi-pin-share','pi-pin-menu','pi-pin-more','pi-pin-follow'],[D([.6,2.900],{opts:[SG]}),
 D([.6,2.700],{opts:[SG]}),
 D([.6,1.300]),
 D([.6,2.400]),
 D([.6,1.900]),
 D([.6,3.200]),
 D([.6,1.300])]));
K.acts('jn_pi-pin-save',[['pi-pin-save','핀을 보드에 저장'],['pi-pin-quick','피드에서 바로 저장'],['pi-pin-like','핀에 하트'],['pi-pin-share','핀 공유하기'],['pi-pin-menu','더 보기 메뉴'],['pi-pin-more','아래로 넘겨 관련 핀'],['pi-pin-follow','작성자 팔로우']],{'pi-pin-save':{dur:3.8,parts:[0.6,2.9],box:[393,852],spec:{"el":"저장 단추, 보드 고르기 판","steps":"빨간 저장을 누르면 보드 목록이 올라오고 고르면 검은 저장됨으로 바뀜","enter":"핀 상세","hold":"","exit":"저장된 핀"},rl:null,ond:0,poster:null,k:["b:,3,4","ly:,bg,ph,tx,ui"]},
'pi-pin-quick':{dur:3.6,parts:[0.6,2.7],box:[393,852],spec:{"el":"카드 위 압정 단추, 보드 판","steps":"압정을 누르고 보드를 고르면 체크로 바뀜","enter":"홈","hold":"","exit":"저장된 카드"},rl:null,ond:0,poster:null,k:["b:,3,4","ly:,bg,ph,tx,ui"]},
'pi-pin-like':{dur:1.9,parts:[0.6,1.3],box:[393,852],spec:{"el":"하트, 숫자","steps":"하트가 빨갛게 채워지며 톡 커짐","enter":"빈 하트","hold":"","exit":"빨간 하트"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'pi-pin-share':{dur:3.2,parts:[0.6,2.4],box:[393,852],spec:{"el":"공유 판, 친구 사진","steps":"판이 올라오고 친구를 누르면 체크가 뜸","enter":"핀 상세","hold":"","exit":"보낸 뒤 핀 상세"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'pi-pin-menu':{dur:2.6,parts:[0.6,1.9],box:[393,852],spec:{"el":"점 세 개 메뉴","steps":"메뉴가 올라오고 줄이 눌림","enter":"핀 상세","hold":"","exit":"메뉴"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'pi-pin-more':{dur:4,parts:[0.6,3.2],box:[393,852],spec:{"el":"설명, 관련 핀 목록","steps":"이미지 아래로 작성자·설명·비슷한 핀이 이어짐","enter":"핀 이미지","hold":"","exit":"관련 핀 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'pi-pin-follow':{dur:1.9,parts:[0.6,1.3],box:[393,852],spec:{"el":"작성자 줄, 팔로우 단추","steps":"회색 단추가 검은 팔로잉으로 바뀜","enter":"팔로우","hold":"","exit":"팔로잉"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();
