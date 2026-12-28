/* 채팅하기의 말풍선에 할 일(공감·삭제·수정·공지·캡처)·서랍(열기·모아보기·설정·초대)·통화 줄. 지금 만든 대화 위에 그대로 적용됨.
   KK.TKS.ext[종류] = {need 'msg'|…, len(줄) → [장면 길이, 결과가 남는 때], draw(c)}  c={t,a,r,e,room,l,n,g,P,copt} */
(function(){
const {O,lerp,E,S,IO,L,T,G,clip,rr,cir,press,touch,tw,cover,slot}=K,A=KK,I=IG,{W,KT,c01,lb,lp,lu,push,ty,kb,tp,tl,tm,pic}=I,{ink}=PH,{YL,DK,ki,ib,nm,av,bgc,fil,sb,LN,card,bg,top,rows,rad,frow,btn,drawer,call,CD,chat}=A;
KK.TKS.KN.push(['sn_react','공감 누르기','말풍선에 할 일'],['sn_del','삭제하기','말풍선에 할 일'],['sn_edit','수정하기','말풍선에 할 일'],['sn_pin','공지로 등록','말풍선에 할 일'],['sn_cap','대화 캡처','말풍선에 할 일'],
 ['sn_plus','+ 판 열고 닫기','장면'],['sn_call','통화하기','통화'],['sn_drawer','서랍 열고 닫기','서랍'],['sn_media','사진·동영상 모아보기','서랍'],['sn_set','채팅방 설정','서랍'],['sn_invite','대화상대 초대 (그룹)','서랍']);
const M=()=>A.msgx,mine=e=>!e.w,mm=v=>{v=Math.max(0,v);const s=String(Math.floor(v/60)).padStart(2,'0')+':'+String(Math.floor(v%60)).padStart(2,'0');return K.F(s,s)};
/* 길게 누르기 → 메뉴의 한 줄 */
const hold=(c,b,row,o)=>{const e=c.e.tg,rows=mine(e)?M().MN():M().YN(),i=row==='trash'||row==='pen'||row==='noti'?row:null;const h=M().hold(c.t,c.a+.2,b,c.l,c.n,Object.assign({rows,c:c.copt()},i!=null?{pr:i}:{},o));if(i!=null){const p=h.row(i);tp(p[0],p[1],c.t,b-.050)}return h};
const open=(c,at,o,shut)=>{const k=S(c.t,at+.1,.42,1)-(shut?S(c.t,shut,.38,1):0);drawer(k,Object.assign({g:c.g},o));tp(354,80,c.t,at);return k};
const callT=r=>{const d=Math.max(1,+r.d||3),c=r.no?1e6:r.in?1.700:2.600;return{c,end:r.no?(r.in?2.600:4.200):c+d}};
const PN={f:'file',map:'map',con:'con',cal:'cal',d:'voice'},FULL=k=>/^(f|con|cal|d)$/.test(k);
const X={
sn_react:{need:'msg',len:()=>[2.500,1.600],draw:c=>{const i=+c.r.e||0;if(c.u<1.900){const h=hold(c,c.a+1.500,null,{r:i}),p=h.rx(i);tp(p[0],p[1],c.t,c.a+1.450)}else c.room()}},
sn_del:{need:'msg',len:()=>[3.500,2.800],draw:c=>{const me=mine(c.e.tg),only=!me,self=only||!!c.r.self;if(c.u<1.600)hold(c,c.a+1.200,'trash');else c.room();M().dlg(c.t,c.a+1.350,c.a+2,c.a+2.700,self,only)}},
sn_edit:{need:'edit',len:r=>{const c=ty(0,2,String(r.x||' '),9).end+.5;return[c+1,c]},draw:c=>{const {t,a}=c,b=a+1.300,s1=String(c.r.x||''),y=ty(t,a+2,s1,9),end=a+c.len-1;if(t<b+.15){hold(c,b,'pen');return}
  const k=S(t,b+.15,.42,1)-S(t,end+.1,.4,1),bx=c01(S(t,b+.15,.42,1)-E(t,end,.15)),dn=t>end,s=dn?'':t<a+1.850?c.e.tg.r.x:y.s;
  c.room({k:c01(k),lift:48*bx,s,on:1,sk:dn?1-E(t,end,.12):1,ps:press(t,end-.13),over:(z,bt)=>{if(bx>.01)G({a:bx,dy:(1-bx)*16},()=>{lb(()=>rr(12,bt-52,369,44,16,card()));lu(()=>ki('pen',34,bt-30,17));tl(L('메시지 수정','Edit message'),52,bt-25,14,600);ib('x',359,bt-30,17,{c:sb()})})}});kb(c01(k),t<a+1.850?{h:{}}:y);tp(357,KT-31,t,end-.050)}},
sn_pin:{need:'text',len:()=>[2.600,1.500],draw:c=>{if(c.u<1.800)hold(c,c.a+1.300,'noti');else c.room()}},
sn_cap:{need:'msg',len:()=>[4,4],draw:c=>{const {t,a}=c,s=a+.9,e=a+1.500,cl=a+2.600,k=S(t,a+.3,.4,1)-S(t,cl+.5,.4,1),fl=E(t,cl,.06)-E(t,cl+.08,.3);let p1=0,p2=0;
  c.room({nc:k>.02,over:z=>{const r=z.r;if(!r.length)return;const f=r[Math.max(0,r.length-3)],l=r[r.length-1],A0=f.Y-4,B0=lerp(f.Y+f.h+4,l.Y+l.h+6,S(t,e,.4,1)),q=c01(S(t,s,.3,1))*c01(k);p1=f.Y+18;p2=l.Y+18;if(q>0)G({a:q},()=>lu(()=>{rr(-2,108,397,A0-108,0,'rgba(0,0,0,.35)');rr(-2,B0,397,768-B0,0,'rgba(0,0,0,.35)');rr(4,A0,385,B0-A0,10,null,YL,2.500)}));
   if(k>.02)G({dy:(1-c01(k))*90},()=>{lb(()=>rr(-2,768,397,90,0,bgc()));tl(q<.5?K.F('캡처할 메시지를 선택하세요','Select messages'):K.F('프로필 가리기','Hide profiles'),20,806,15.500,500);btn(296,780,81,42,L('저장','Save'),{off:q<.5,p:press(t,cl-.13),r:21})})}});
  if(fl>0)lu(()=>rr(-2,-2,397,860,0,`rgba(255,255,255,${.75*fl})`));tp(130,p1,t,s-.050);tp(130,p2,t,e-.050);tp(336,801,t,cl-.050)}},
sn_drawer:{len:()=>[3,3],draw:c=>{const a=c.a;c.room({hp:{menu:press(c.t,a+.17)}});open(c,a+.3,{},a+2.200);tp(30,420,c.t,a+2.150)}},
sn_media:{len:()=>[4.400,4.400],draw:c=>{const {t,a}=c,b=a+1.300,d=a+3.300,k=S(t,b+.05,.45,1)-S(t,d+.05,.45,1),ph=[];c.P.X.forEach(e=>{if((e.r.k==='p'||e.r.k==='v')&&e.at<=t)for(let i=0;i<(e.r.k==='p'?Math.max(1,Math.min(10,+e.r.n||1)):1);i++)ph.push('tk_'+e.r.id+(i?'_'+i:''))});
  const room=()=>{c.room();drawer(t<a+3.900?c01(S(t,a+.4,.42,1)):1-c01(S(t,a+3.900,.38,1)),{g:c.g,pr:[0,press(t,b-.13)]})};
  push(k,room,()=>{bg();top(L('사진/동영상','Photos/Videos'),{});tl(K.F('2026년 12월','December 2026'),16,134,14,600);[...Array(12)].forEach((_,i)=>{const x=i%3*132,y=146+Math.floor(i/3)*132,key=ph[ph.length-1-i],im=key&&O.img[key];if(im)lp(()=>cover(im,x,y,129,129));else pic([5,0,3,1,7,4,6,2,8,9][i%10],x,y,129,129)})});
  tp(354,80,t,a+.25);tp(130,131,t,b-.050);tp(29,80,t,d);tp(30,420,t,a+3.850)}},
sn_set:{len:()=>[4,4],draw:c=>{const {t,a}=c,b=a+1.200,s=a+2.100,d=a+3,k=S(t,b+.05,.48,1)-S(t,d+.05,.48,1);const room=()=>{c.room();drawer(t<a+3.600?c01(S(t,a+.4,.42,1)):1-c01(S(t,a+3.600,.38,1)),{g:c.g,p:{set:press(t,b-.13)}})};
  push(k,room,()=>{bg();top(L('채팅방 설정','Chat settings'),{});av(c.g?[1,2,3]:1,196.500,160,34);tm(c.g?L('대학교 친구들','College friends'):nm(1),196.500,222,18,700);rows(20,252,353,[['pen',L('채팅방 이름 변경','Rename chat'),{chev:1}],['pinf',L('채팅방 상단 고정','Pin to top'),{sw:S(t,s,.28,1)}],['bell',L('채팅방 알림','Notifications'),{sw:1}],['dl',L('대화 내용 내보내기','Export chat'),{chev:1}],['trash',L('대화 내용 모두 삭제','Clear chat'),{red:1}]],{h:58})});
  tp(354,80,t,a+.25);tp(366,798,t,b-.050);tp(349,339,t,s-.050);tp(29,80,t,d);tp(30,420,t,a+3.550)}},
sn_invite:{len:()=>[4.600,3.900],draw:c=>{const {t,a}=c,b=a+1.200,s=[a+2,a+2.400],d=a+3.200,k=S(t,b+.05,.45,1)-S(t,d+.05,.42,1);c.room();if(t<d+.1)open(c,a+.3,{p:{inv:press(t,b-.13)},n:c.P.cn(t)});
  if(k>.002)G(K.go(c01(k),852,'dy'),()=>{bg();const n=s.filter(v=>t>v).length;top(L('대화상대 초대','Invite people'),{x:1,r:(n?n+' ':'')+L('확인','OK'),ro:n?1:0});tl(L('친구','Friends'),16,136,13.500,700);[9,8,6,5,7,4].forEach((u,i)=>frow(u,146+i*66,{rad:i<2?S(t,s[i],.3,.8):0}))});tp(103,474,t,b-.050);s.forEach((v,i)=>tp(359,179+i*66,t,v-.050));tp(352,80,t,d-.050)}},
/* + 판. r.to 가 있으면 그 줄(내가 보내는 사진·파일…)을 판에서 골라 보냄 */
sn_plus:{len:r=>{const z=r.to;if(!z)return[3.600,3.600];const d=z.k==='p'||z.k==='v'?2.300+.350*KK.TKR.gsel(z).length:FULL(z.k)?2.300:1.500;return[d+.25,d+.1]},draw:c=>{const {t,a,r}=c,z=r.to,o={},pl={plus:press(t,a+.17)};let d;
  if(!z){d=a+3;o.ex=c01(S(t,a+1.300,.5,1))}else{d=a+c.len-.25;if(z.k==='p'||z.k==='v'){const l=KK.TKR.gsel(z),zz={};l.forEach((g,i)=>{zz[g]=S(t,a+1.750+i*.350,.3,.75);const q=A.gtap(g);tp(q[0],q[1],t,a+1.700+i*.350)});c.room({p:pl});A.plus(S(t,a+.35,.45,1)-S(t,a+1.300,.3,1),{pr:['photo',press(t,a+.900)]});A.picker(S(t,a+1.100,.45,1)-S(t,d+.02,.4,1),{sel:l,z:zz,ps:press(t,d-.13)});tp(35,799,t,a+.25);tp(100,A.rowY('photo',0),t,a+.950);tp(356,150,t,d-.050);return}else{const f=FULL(z.k);o.ex=f?c01(S(t,a+1.100,.5,1)):0;o.pr=[PN[z.k],press(t,d-.13)];tp(120,A.rowY(PN[z.k],f?1:0),t,d-.050)}}
  if(o.ex>0||!z||FULL(z.k)){const s=a+1.050;touch(196,lerp(700,420,E(t,s+.05,.4)),IO(t,s-.05,s+.4,.12))}
  c.room({p:pl});A.plus(S(t,a+.35,.45,1)-S(t,d+.02,.4,1),o);tp(35,799,t,a+.25);if(!z)tp(196,60,t,d-.050)}},
sn_call:{len:r=>{const q=callT(r);return[q.end+1.400,q.end+.5]},draw:c=>{const {t,a,r}=c,v=r.v==='v',inc=!!r.in,q=callT(r),cn=a+q.c,end=a+q.end,out=c01(S(t,end+.15,.4,1)),b=a+1.400;
  if(!inc){const s=S(t,a+.4,.42,1)-S(t,b,.35,1);if(t<b+.6){c.room(c.g?{}:{hp:{call:press(t,a+.17)}});if(c.g){/* 그룹방 머리에는 통화 단추가 없어 + → 통화 */const q=S(t,a+.1,.35,1)-S(t,a+.75,.3,1);A.plus(q,{pr:['call',press(t,a+.6)]});A.callPick(S(t,a+.8,.4,1)-S(t,b,.35,1),v,press(t,b-.13));tp(27,816,t,a+.05);tp(60,A.rowY('call',0),t,a+.65)}else{A.pick(t,a+.4,b,v,s);tp(318,80,t,a+.25)}tp(196,v?770:688,t,b-.050)}else c.room()}else c.room();
  const k=inc?c01(S(t,a+.2,.4,1)):c01(S(t,b+.1,.45,1)),on=t>cn;if(k<=.002||out>=.999)return;
  G({a:c01(k*1.500)*(1-out),dy:(1-k)*40},()=>{const w=c01(E(t,cn,.25));call(t,Object.assign(c.g?A.gcall(+r.n||c.copt().n||4,t,cn):{},{st:on?t>end?K.F('통화 종료','Call ended'):mm(t-cn):r.no&&t>end&&!inc?K.F('통화 종료','Call ended'):inc?v?K.F('페이스톡','FaceTalk'):K.F('보이스톡','VoiceTalk'):K.F('연결 중','Connecting'),dots:1-c01(E(t,cn-.1,.3)),v:v?S(t,cn,.5,1):0,vt:v,go:(!v||c.g)&&on?w:0,ui:inc?w:1,bt:inc&&!on?0:1,ring:inc?[1-w,0,press(t,cn-.13)]:null,fc:v&&!inc,p:{end:press(t,end-.13)},over:()=>{if(v&&on)A.self(t,1,{a:c01(S(t,cn,.5,1))})}}))});
  I.bar(k>.5&&out<.5?inc&&!on?'#191919':W:null);if(inc&&!r.no)tp(A.CP.yes[0],A.CP.yes[1],t,cn-.050);if(!r.no||(!inc&&r.no!=='m'))tp(196.500,778.500,t,end-.050)}}};
A.TKS.ext=X;
})();
