/* 05 댓글 한 세트: 자료, 수정 칸, 그리기 */
(function(){
const {O,L,G,rr,txt,tw,line}=K,{c01}=SF,{P,icon,ava,me,wrapT}=YT;
/* 댓글 한 세트 = 사진·닉네임·날짜·내용·좋아요·답글 수. 수정 탭에서 개수 제한 없이 더하고 뺀다(O.opt.cmts) */
const DEF=()=>{const w=(k,e)=>O.edit[k]!=null?O.edit[k]:O.lang==='en'?e:k;return[[2,'@moodroom',w('2일 전','2 days ago'),w('영상 분위기 너무 좋아요. 밤에 틀어두기 딱이에요','Love the vibe. Perfect for late nights'),w('1.8천','1.8K'),'12'],[3,'@minatrip',w('1일 전','1 day ago'),w('2:15 이 구간 음악 제목 아시는 분 있나요?','Anyone know the song at 2:15?'),'642','4'],[4,'@techowl',w('5시간 전','5 hours ago'),w('화질 미쳤네요. 어떤 카메라로 찍으셨어요?','The quality is insane. What camera?'),'318','2'],[5,'@campnote',w('3시간 전','3 hours ago'),w('보고 있으니 드라이브 가고 싶어지네요','Now I want to go for a drive'),'95','0'],[1,'@hanakitchen',w('1시간 전','1 hour ago'),w('BGM이랑 화면이 너무 잘 어울려요','The music and visuals match so well'),'41','0'],[0,'@nightwalker',w('40분 전','40 minutes ago'),w('퇴근길에 틀어두니까 하루가 정리되는 느낌','Perfect wind-down on my way home'),'27','0'],[2,'@rainyday',w('25분 전','25 minutes ago'),w('다음엔 부산 광안대교 쪽도 부탁드려요!','Please do Busan next!'),'19','3'],[3,'@slowroad',w('12분 전','12 minutes ago'),w('4K로 보니까 진짜 차 안에 있는 것 같아요','In 4K it feels like being in the car'),'8','0']].map((c,i)=>({id:'d'+i,a:c[0],n:c[1],d:c[2],x:c[3],l:c[4],r:c[5]}))};
const cms=()=>O.opt.cmts||DEF();
const CM=()=>cms().map(c=>[c.a,c.n,c.d,c.x,c.l,+c.r===0?0:c.r,c.id,c.h]);
/* 고정 문구로 그려서 '글자·사진' 칸에 따로 나오지 않게 한다 */
const fx=s=>K.F(s,s);
const face=(c,x,y,r)=>{if(!c[6])return ava(c[0],x,y,r);YT.media(x-r,y-r,r*2,r*2,r,()=>{const im=K.slot('tk_cm'+c[6],'프로필 사진');if(im)return K.cover(im,x-r,y-r,r*2,r*2);rr(x-r,y-r,r*2,r*2,0,['#5b6c8f','#3f8f63','#8f5b7a','#8f7a3f','#4a7f91','#a0603c'][c[0]%6]);txt(fx((Array.from(String(c[1]).replace(/^@/,''))[0]||'?').toUpperCase()),x,y+r*.36,r,700,'#fff','center')})};
/* 수정 탭의 댓글 칸 */
const cmUI=(v,save,h)=>{const box=document.createElement('div');let list=(v||DEF()).map(c=>Object.assign({},c));
 const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e},btn=(s,c,f)=>{const b=el('button',c,s);b.type='button';b.onclick=e=>{e.stopPropagation();f()};return b};
 const draw=()=>{box.textContent='';list.forEach((c,i)=>{const d=el('div','plc'),top=el('div','tkh'),g=el('div','texts'),k='tk_cm'+c.id;if(h.m==='p'){d.append(el('b','','댓글 '+(i+1)+' · '+c.n));h.photos(d,[k],{p:{[k]:'프로필 사진'},own:1,solo:1});box.append(d);return}top.append(el('b','','댓글 '+(i+1)),btn('지우기','ghost',()=>{list.splice(i,1);save(list,1);draw()}));d.append(top);if(h.m!=='t')h.photos(d,[k],{p:{[k]:'프로필 사진'},own:1,solo:1});
   [['n','닉네임'],['d','날짜'],['x','댓글 내용'],['l','좋아요 수'],['r','답글 수']].forEach(([key,name])=>{const l=el('label','cmf'+(key==='x'?' cmx':''),name),n=el('input');n.value=c[key];n.oninput=()=>{c[key]=n.value;save(list,1)};l.append(n);g.append(l)});const hl=el('label','ln','채널 주인 하트'),hi=el('input');hi.type='checkbox';hi.checked=!!c.h;hi.onchange=()=>{c.h=hi.checked?1:0;save(list,1)};hl.append(hi);d.append(g,hl);box.append(d)});
  if(h.m==='p')return;box.append(btn('＋ 댓글 추가','main',()=>{list.push({id:Date.now().toString(36),a:list.length%6,n:'@user'+(list.length+1),d:L('방금','Just now'),x:L('새 댓글','New comment'),l:'0',r:'0'});save(list,1);draw()}));
  if(v||list.length)box.append(btn('댓글 처음으로 되돌리기','ghost',()=>{list=DEF();save(null,1);draw()}))};
 draw();return box};
const CMO={k:'cmts',n:'댓글',type:'ui',v:null,ui:cmUI};
/* 실제 앱 화면(3배 캡처)에서 잰 자리로 그린 아이콘 */
const CI={like:'M4.1 18.7V12.4H6.8C7.9 12.4 8.4 11.7 8.7 10.7L10.8 3.7C12.9 4 14 5.3 13.6 7.2L12.9 10.7H18.2C20.1 10.7 21 12 20.3 13.5C20.6 14.3 20.2 15.2 19.5 15.7C19.7 16.7 19.3 17.6 18.6 18.1C18.4 19.6 17.6 20.4 16.2 20.4H12C9.8 20.4 8.5 18.7 6.8 18.7Z',cmt:'M5.9 3.5H18A3 3 0 0121 6.5V15A3 3 0 0118 18H13.6L8.9 20.8V18H5.9A3 3 0 012.9 15V6.5A3 3 0 015.9 3.5ZM7.3 8.9H16.9M7.3 12.7H12.9'},CP={};
const ci=(n,x,y,c,fill,rot)=>{const g=K.c(),k=20/24;CP[n]=CP[n]||new Path2D(CI[n]);g.save();g.translate(x,y);if(rot)g.rotate(Math.PI);g.scale(k,k);g.translate(-12,-12);g.lineWidth=1.6;g.lineCap=g.lineJoin='round';g.strokeStyle=c;if(fill){g.fillStyle=c;g.fill(CP[n])}g.stroke(CP[n]);g.restore()};
/* 댓글 하나의 자리: A 사진 가운데, B 첫 줄, I 단추 줄, R 답글 줄, h 다음 댓글까지 */
const geo=(c,x,y,o)=>{const lines=wrapT(c[3],o.w||308,15.5,400),A=y+12+(o.pin?22:0),B=A+24.7,I=B+(Math.max(1,lines.length)-1)*22+29.7,rp=c[5]&&o.rp!==0,R=I+47.3;return{lines,A,B,I,R,rp,tx:x+48.7,h:(rp?R+48.6:I+48)-12-y}};
const ih=(c,o)=>geo(c,0,0,o||{}).h;
/* o.lk 좋아요, o.pop 튕김, o.ht 채널 주인 하트(0~1), o.ro 답글 펼침, o.me 내 댓글. 누를 자리를 돌려줌 */
const item=(c,x,y,o)=>{o=o||{};const p=P(),q=geo(c,x,y,o),{A,B,I,R,tx}=q,lk=(o.lk||0)>.5,ht=o.ht!=null?o.ht:c[7]?1:0,gr=O.dark?'#3d3d3d':'#e2e2e2';
 G({a:o.a},()=>{if(o.hl)rr(0,y-10,393,q.h-12,0,'rgba(62,166,255,'+(O.dark?.14:.1)*o.hl+')');
  if(o.pin){icon('pin',tx+6,A-22,13,p.sub);txt(L('@BlueAvenue님이 고정함','Pinned by @BlueAvenue'),tx+17,A-17.7,12,400,p.sub)}
  if(q.rp){const g=K.c();g.save();g.beginPath();g.moveTo(x+24,A+16);g.lineTo(x+24,R-19);g.quadraticCurveTo(x+24,R,x+43.5,R);g.strokeStyle=gr;g.lineWidth=1;g.stroke();g.restore()}
  if(o.me)me(x+24,A,12);else face(c,x+24,A,12);
  txt(fx(c[1]+' • '+c[2]),tx,A+2,13.6,400,p.sub);icon('dotsh',x?357+12:369,A,17.5,p.ink);
  q.lines.forEach((s,i)=>txt(fx(s),tx,B+i*22,15.5,400,p.ink));
  G({s:1+.3*(o.pop||0),x:tx+7,y:I},()=>ci('like',tx+7,I,p.ink,lk));
  const n=lk?String(+c[4]+1||c[4]):String(c[4]);if(n&&n!=='0')txt(fx(n),tx+19.3,I+5,13.6,400,p.ink);
  ci('like',tx+63.4,I,p.ink,0,1);ci('cmt',tx+113.3,I,p.ink);
  if(ht>0)G({s:ht,x:tx+165,y:I+2,a:c01(ht*2)},()=>{ava(0,tx+162.300,I,8);icon('heart',tx+169.700,I+5.300,14,p.sh);icon('heart',tx+169.700,I+5.300,11,'#f0323c')});
  if(q.rp){const s=fx(O.lang==='en'?c[5]+' replies':'답글 '+c[5]+'개'),w=tw(s,15.5,600),X=tx+w+10.500,f=1-2*(o.ro||0);txt(s,tx,R+5.300,15.5,600,p.ink);line([[X-4.7,R-1.8*f],[X,R+2.900*f],[X+4.7,R-1.8*f]],p.ink,1.500)}});
 return{like:[tx+7,I],heart:[tx+165,I],rep:[tx+30,R],dots:[369,A],face:[x+24,A]}};
Object.assign(YT,{cms,CM,face,item,ih,cmOpt:CMO});
})();
