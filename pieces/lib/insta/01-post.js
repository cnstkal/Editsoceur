/* 01 게시물에서 하는 일: 반응(좋아요·리포스트·저장), 더 보기 메뉴, 사람 태그. 01-feed.js 다음에 불러옴 */
(function(){
const {O,lerp,E,S,IO,touch,L,T,G,rr,cir,tw,press}=K,{check}=FID,I=IG,{W,c01,opt,lb,lu,seg,on,V,NVO,LN,sb,un,pic,tl,tm,tp,push,feed,f0,X_,moreSheet,btn}=I,{ink}=PH,AY=689,PY=170,last=()=>K.clips[K.clips.length-1];
/* 반응: rk 할 것(''좋아요·r 리포스트·s 저장·a 모두 차례로), rd 취소, lk 좋아요 방법 */
const RT={h:[X_.h,'h'],r:[X_.r,'r'],s:[X_.b,'b']};
V(1,'ig-post-react','반응 (좋아요·리포스트·저장)',2.8,'하트·리포스트·책갈피 버튼, 숫자|버튼을 누르면 하트가 빨갛게 튀고 숫자가 오름, 리포스트는 화살표가 돌며 체크, 저장은 책갈피가 까맣게 참|누르기 전|누른 뒤',2,t=>{const m=opt('rk'),x=opt('rd')==='x',d=opt('lk')==='d'&&!x,l=m==='a'?['h','r','s']:[m||'h'],o={p:{}},at=i=>.8+i*1.15;l.forEach((k,i)=>{const a=at(i),v=x?1-E(t,a,.12):k==='h'?S(t,a,.32,.5):k==='r'?S(t,a,.45,.8):S(t,a,.32,.55);o[{h:'lk',r:'rp',s:'sv'}[k]]=v;if(k!=='h'||!d)o.p[RT[k][1]]=press(t,a-.13)});if(d&&l[0]==='h')o.over=Y=>I.big(t,.75,196.5,Y+245,118);f0(o);l.forEach((k,i)=>{const a=at(i);if(k==='h'&&d){tp(196.5,PY+245,t,a-.22);tp(196.5,PY+245,t,a-.05)}else tp(RT[k][0],AY,t,a-.05)})},{opts:[seg('rk','누를 것',[['','좋아요'],['r','리포스트'],['s','저장'],['a','모두 차례로']]),seg('rd','동작',[['','누르기'],['x','취소하기']]),seg('lk','좋아요 방법',[['','하트 버튼'],['d','사진 두 번 누르기']]),NVO]});
K.talk.vary(last(),()=>opt('rk')==='a'?{dur:4.8,parts:[.8,4]}:{dur:2.8,parts:[.8,2]});
/* 더 보기 메뉴: 관심 없음(게시물이 접힘), 팔로우 취소(이름 옆에 팔로우 단추) */
V(1,'ig-post-menu','게시물 더 보기 메뉴',4.4,'점 세 개 버튼, 메뉴 판, 숨김 안내, 팔로우 버튼|점 세 개를 누르면 메뉴가 올라옴 → 고른 것을 누르면 게시물이 숨겨지거나 팔로우가 취소됨|피드|결과 화면',2,t=>{const m=opt('mo'),a=.6,b=1.9;if(m==='x'||m==='o'){const k=m==='x'?1-S(t,a,.4,1):S(t,a,.45,.95);feed({p0:{p:{m:m==='x'?0:press(t,a-.13)}}});moreSheet(k);tp(m==='x'?200:363,m==='x'?250:264,t,a-.05);return}const u=m==='u',i=u?1:3,k=S(t,a,.45,.95)-S(t,b,.4,1),h=u?0:S(t,b+.25,.55,1);feed({p0:{p:{m:press(t,a-.13)},fw:u?S(t,b+.3,.35,.8):0},hid:h,hbox:y=>{lu(()=>{cir(40,y+44,17,null,ink(),1.6);check(40,y+44,16,1,ink(),2.2)});tl(L('게시물이 숨겨졌습니다','Post hidden'),70,y+40,15.5,600);tl(L('이런 게시물이 더 적게 표시됩니다.','You’ll see fewer posts like this.'),70,y+60,13.5,400,sb());tl(L('실행 취소','Undo'),70,y+88,14.5,600,'#4a5df9');lb(()=>rr(0,y+112,393,.7,0,LN()))}});moreSheet(k,[i,press(t,b-.16)]);tp(363,264,t,a-.05);tp(160,404+134+i*55+27,t,b-.05)},{opts:[seg('mo','누를 것',[['','관심 없음'],['u','팔로우 취소'],['o','메뉴 열기만'],['x','메뉴 닫기만']]),NVO]});
K.talk.vary(last(),()=>/[ox]/.test(opt('mo'))?{dur:2.6,parts:[.7,1.7]}:{dur:4.4,parts:[.6,3.1]});
/* 사람 태그: 자리·이름·크기를 수정 탭에서 사진 위를 끌어 정함. set.opt.tags=[{x,y 0~1,n}] */
const DT=()=>[{x:.305,y:.346,n:un(2)},{x:.692,y:.611,n:un(3)}],TG=()=>Array.isArray((O.opt||{}).tags)?O.opt.tags:DT();
const tag=(e,i,k,Y)=>{const s=e.n||' ',z=+opt('tagz')||1,w=tw(s,14,600)+24,X=e.x*393,y=Y+e.y*491;if(k>0)G({a:c01(k*2),s:Math.max(.01,k)*z,x:X,y},()=>{lu(()=>{rr(X-w/2,y+8,w,32,10,'rgba(20,20,22,.8)');const g=K.c();g.beginPath();g.moveTo(X-7,y+9);g.lineTo(X,y);g.lineTo(X+7,y+9);g.fillStyle='rgba(20,20,22,.8)';g.fill()});K.quiet(()=>tm(s,X,y+29,14,600,W))})};
const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
const ui=(v,save)=>{const w=el('div','tk'),P=el('div','tgp'),cv=el('canvas'),B=el('div');let R=JSON.parse(JSON.stringify(Array.isArray(v)?v:DT()));cv.width=393;cv.height=491;P.append(cv);const put=s=>save(JSON.parse(JSON.stringify(R)),s);
 const back=()=>{const g=cv.getContext('2d');g.clearRect(0,0,393,491);K.on(g,()=>K.quiet(()=>pic(0,0,0,393,491)))};back();setTimeout(back,400);
 const show=()=>{P.querySelectorAll('b').forEach(b=>b.remove());B.innerHTML='';R.forEach((e,i)=>{const b=el('b','',e.n||' ');b.tabIndex=0;b.setAttribute('role','button');b.setAttribute('aria-label',(i+1)+'번째 태그 옮기기. 화살표 키로도 움직임');const pos=()=>{b.style.left=e.x*100+'%';b.style.top=e.y*100+'%'};pos();const cl=(x,y)=>{e.x=Math.min(.97,Math.max(.03,x));e.y=Math.min(.95,Math.max(.02,y));pos()};
   b.onpointerdown=d=>{d.preventDefault();b.setPointerCapture(d.pointerId);const r=P.getBoundingClientRect(),dx=d.clientX-r.left-e.x*r.width,dy=d.clientY-r.top-e.y*r.height;b.onpointermove=m=>{cl((m.clientX-r.left-dx)/r.width,(m.clientY-r.top-dy)/r.height);put(1)};b.onpointerup=b.onpointercancel=()=>{b.onpointermove=b.onpointerup=b.onpointercancel=null;put()}};
   b.onkeydown=k=>{const d={ArrowLeft:[-.01,0],ArrowRight:[.01,0],ArrowUp:[0,-.01],ArrowDown:[0,.01]}[k.key];if(d){k.preventDefault();cl(e.x+d[0],e.y+d[1]);put(1)}};P.append(b);
   const c=el('div','tkr'),h=el('div','tkb'),n=el('input'),x=el('button','ghost','✕');n.value=e.n;n.setAttribute('aria-label',(i+1)+'번째 태그 이름');n.placeholder='이름';n.oninput=()=>{e.n=n.value;b.textContent=n.value||' ';put(1)};x.type='button';x.setAttribute('aria-label',(i+1)+'번째 태그 지우기');x.onclick=()=>{R.splice(i,1);put();show()};h.append(el('i','num',String(i+1)),n,x);c.append(h);B.append(c)});
  const a=el('button','ghost wide','+ 태그 추가');a.type='button';a.onclick=()=>{R.push({x:.5,y:Math.min(.85,.2+R.length*.13),n:'name'});put();show()};const f=el('div','tka');f.append(a);B.append(f)};show();w.append(P,B);return w};
/* 게시물 보기: 한 모션. 고른 동작(jn_post)에 따라 이어 그림 */
V(1,'ig-post-view','게시물 보기',4,'사진 세 장, 쪽수, 아래 점|옆으로 밀면 다음 사진이 이어지고 쪽수와 점이 바뀜|첫 사진|세 번째 사진',2,t=>{switch(opt('jn_post')){
case 'post-video':{const h=opt('vm')==='h',a=1.200,b=2.800,v=h?(t<a?t:t<b?a:t-b+a):t,sc=817;feed({sc,nk:1,v,p1:{v,mt:!h&&t>a,over:Y=>{if(!h){const k=IO(t,a,a+.7,.2);if(k>0)lu(()=>G({a:k},()=>{cir(196.500,Y+245,32,'rgba(20,20,22,.6)');const g=K.c();g.fillStyle=g.strokeStyle=W;g.lineWidth=2.800;g.lineCap='round';g.beginPath();const X=190,V=Y+245;g.moveTo(X-10,V-5);g.lineTo(X-5,V-5);g.lineTo(X+3,V-11);g.lineTo(X+3,V+11);g.lineTo(X-5,V+5);g.lineTo(X-10,V+5);g.closePath();g.fill();g.beginPath();g.arc(X+3,V,8,-.8,.8);g.moveTo(X+13,V-9);g.arc(X+3,V,14,-.7,.7);g.stroke()}))}}}});if(h)touch(196.500,440,IO(t,a-.1,b,.15));else tp(196.500,440,t,a-.050);break}
case 'post-tags':{const x=opt('dir')==='x',a=.8;f0({over:Y=>TG().forEach((e,i)=>tag(e,i,x?1-S(t,a,.25,1):S(t,a+i*.08,.38,.68),Y))});tp(196,PY+240,t,a-.05);break}
case 'post-caption':{const a=.8,k=S(t,a,.4,1);f0({ex:k},{sc:260,ex:k});tp(240,609,t,a-.050);break}
case 'post-location':{const a=.9,k=S(t,a,.5,1);push(k,()=>feed({nav:0}),()=>I.place({}));tp(100,274,t,a-.050);break}
default:{const p=S(t,.7,.42,1)+S(t,2.100,.42,1);f0({pg:p,pa:1-E(t,3.600,.3)*0});[.7,2.100].forEach(a=>touch(320-240*E(t,a-.15,.35),PY+240,IO(t,a-.25,a+.15,.12)));}}},{parts:[.6,3],act:'jn_post',opts:[seg('jn_post','보여 줄 것',[['','사진 여러 장 넘기기'],['post-video','동영상 소리·멈춤'],['post-tags','사람 태그'],['post-caption','설명 더 보기'],['post-location','위치 누르기']]),
 on('post-video',seg('vm','동작',[['','눌러서 소리 켜기'],['h','길게 눌러 멈추기']])),
 on('post-tags',{k:'tags',n:'태그 자리와 이름 (사진 위에서 끌어 옮기기)',type:'ui',ui}),
 on('post-tags',{k:'tagz',n:'태그 크기',type:'range',min:.5,max:2.5,v:1,unit:'배'}),
 on('post-tags',I.DIR('보기','숨기기')),
 on('- post-video post-tags post-caption',NVO)],by:{
'post-video':{dur:4,parts:[1,3.200],sp:'동영상, 소리 버튼|저절로 재생되다가 한 번 누르면 소리가 켜짐 (길게 누르면 멈추고, 떼면 이어짐)|재생 중|재생 중'},
'post-tags':{dur:2.8,parts:[.7,1.8],sp:'사진, 사람 이름표|사진을 한 번 누르면 이름표가 톡톡 나타남 → 다시 누르면 사라짐|사진|이름표가 보이는 사진'},
'post-caption':{dur:2.600,parts:[.7,1.600],sp:'게시물 설명, 더 보기|더 보기를 누르면 글이 아래로 펼쳐짐|두 줄 설명|전체 설명'},
'post-location':{dur:2.800,parts:[.8,1.900],sp:'게시물의 위치 이름, 장소 페이지|위치 이름을 누르면 장소 페이지가 밀려 들어옴|피드|장소 페이지'}}});
/* 합치기 전 id */
Object.assign(K.MOVE,{'ig-post-like':o=>['ig-post-react',{rk:'',rd:o.lk==='x'?'x':'',lk:o.lk==='d'?'d':''}],'ig-post-save':o=>['ig-post-react',{rk:'s',rd:o.dir==='x'?'x':''}],'ig-post-repost':()=>['ig-post-react',{rk:'r'}],'ig-post-more':o=>['ig-post-menu',{mo:o.dir==='x'?'x':'o'}],'ig-post-hide':()=>['ig-post-menu',{mo:''}],'ig-dm-send':()=>['ig-dm-talk',{}],'ig-dm-receive':()=>['ig-dm-talk',{}],'ig-dm-status':()=>['ig-dm-talk',{}]});
})();
