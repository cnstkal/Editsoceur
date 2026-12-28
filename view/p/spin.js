/* 스핀스핀 공용: Edit_video spinspin/m.js 의 폰 화면(393×852)을 글·사진을 바꿀 수 있게 옮김. 위 44(상태 막대)는 잘라 냄 */
(function(){var d=VW.d,K=d.K,T=K.txt,rr=K.rr,cir=K.cir,tw=K.tw,wrap=K.wrap,W='#fff',RED='#e73a4e',BK='#17171a',GY='#8a8a90',LN='#eeeef0',BG='#f8f8f8',DK='#323232',PK='#fdeef0',BL='#3b9cf0';
var V=VW.spx={W:W,RED:RED,BK:BK,GY:GY,LN:LN,BG:BG,DK:DK,PK:PK,BL:BL},PP={},pth=function(s){return PP[s]||(PP[s]=new Path2D(s))};
V.g=function(k){var e=document.getElementById('set');return e&&e.dataset[k]||''};
V.li=function(n){return[].map.call(document.querySelectorAll('#d-'+n+' li'),function(e){return e.dataset})};
var ic=V.ic=function(n,x,y,z,c,fill,w){K.quiet(function(){var g=K.c(),p=pth(SPP.I[n]);g.save();g.translate(x-z/2,y-z/2);g.scale(z/24,z/24);g.strokeStyle=c||BK;g.lineWidth=w||1.8;g.lineCap=g.lineJoin='round';if(fill){g.fillStyle=c||BK;g.fill(p)}g.stroke(p);g.restore()})};
var cut=V.cut=function(s,w,z,m){return d.cut(String(s),w,z,m||400)},mid=V.mid=function(s,x,y,z,m,c){d.mid(s,x,y,z,m,c)},rt=V.rt=function(s,x,y,z,m,c){T(s,x-tw(s,z,m),y,z,m,c)};
V.logo=function(x,y,z){K.quiet(function(){var g=K.c();g.save();g.translate(x,y-z*.86);g.scale(z/32,z/32);g.strokeStyle=RED;g.lineWidth=4.2;g.lineCap=g.lineJoin='round';g.stroke(pth(SPP.MARK));g.restore();T('pin spin',x+z*.94,y,z,900,RED)})};
V.anon=function(x,y,z){cir(x,y,z/2,'#ececef');K.quiet(function(){var g=K.c(),q=z*.68;g.save();g.translate(x-q/2,y-q/2);g.scale(q/24,q/24);g.fillStyle='#b9b9bf';g.fill(pth(SPP.ANON));g.restore()})};
V.av=function(u,n,x,y,r){if(u){d.av(u,x,y,r);return}cir(x,y,r,PK);mid(String(n).slice(0,1),x,y+r*.36,r,700,RED)};
var sh=V.sh=function(x,y,w,h,r,f){K.shade(16,3,'rgba(0,0,0,.08)',function(){rr(x,y,w,h,r||14,f||W)})};
V.btn=function(x,y,w,s,o){o=o||{};var h=o.h||46,c=o.c||W,z=o.z||15;rr(x,y,w,h,o.r||11,o.f||RED,o.s||null,1);var q=tw(s,z,700)+(o.ic?26:0),X=x+(w-q)/2;if(o.ic)ic(o.ic,X+9,y+h/2,19,c);T(s,X+(o.ic?26:0),y+h/2+z*.36,z,700,c)};
V.chip=function(s,x,y,on){var w=tw(s,13,600)+26;rr(x,y,w,32,16,on?DK:BG);T(s,x+13,y+21,13,600,on?W:BK);return w};
var tag=function(s,x,y){var w=tw(s,10.5,600)+14;rr(x,y,w,18,9,BG);T(s,x+7,y+13,10.5,600,GY)},star=V.star=function(n,x,y){var s='⭐ '+n,w=tw(s,12.5,700)+18;rr(x-w,y,w,26,13,BG);T(s,x-w+9,y+18,12.5,700,BK)};
/* 질문·답변 카드. q: {q,a,when,star,lk,cm,img,lock}. 답변이 비면 '대기 중' */
V.card=function(y,q,name,av){var ql=[],al=[];String(q.q||'').split('\n').forEach(function(s){ql=ql.concat(wrap(s,329,15,400))});if(q.a)String(q.a).split('\n').forEach(function(s){al=al.concat(wrap(s,300,14,400))});
 var lock=q.lock==='1',has=!!q.a,qh=44+ql.length*22+22,ah=!has?46:lock?116:66+al.length*21+(q.img?150:0),h=qh+ah+48;
 sh(16,y,361,h);V.anon(47,y+31,28);T('익명',68,y+36,13,700,BK);tag('익명 질문',98,y+22);if(q.star)star(q.star,361,y+18);ql.forEach(function(s,i){T(s,32,y+66+i*22,15,400,BK)});T(q.when||'',32,y+44+ql.length*22+16,11.5,400,GY);
 var A=y+qh;if(!has){rr(32,A,329,36,11,BG);cir(48,A+18,3.5,'#f5a524');T('답변 대기 중이에요',59,A+23,13,400,GY)}else{rr(32,A,329,ah-10,11,null,LN,1);V.av(av,name,58,A+26,13);T(cut(name,180,13,700),78,A+31,13,700,BK);
  if(lock){ic('lock',196,A+55,22,GY);mid('멤버십 전용 답변',196,A+90,13,700,BK)}else{al.forEach(function(s,i){T(s,46,A+62+i*21,14,400,BK)});if(q.img)d.img(q.img,46,A+50+al.length*21,301,138,10)}}
 var by=y+h-24;ic('heart',42,by,19,GY);T(q.lk||'0',56,by+4.5,12.5,400,GY);var x=56+tw(q.lk||'0',12.5,400)+26;ic('cmt',x,by,19,GY);T(q.cm||'0',x+14,by+4.5,12.5,400,GY);ic('share',x+28+tw(q.cm||'0',12.5,400)+18,by,19,GY);ic('more',351,by,20,GY,0,3);return h};
V.tabs=function(on,y,n){rr(0,y,393,85,0,W);rr(0,y,393,1,0,LN);[['home','홈'],['search','탐색'],['ask','질문'],['bell','알림'],['user','마이']].forEach(function(t,i){var x=39.3+i*78.6,c=i===on?RED:GY;ic(t[0],x,y+23,24,c,0,i===on?2.4:1.7);mid(t[1],x,y+49,10.5,i===on?700:400,c);if(i===3&&n){cir(x+11,y+14,8,RED);mid(String(n),x+11,y+18,10,700,W)}})};
V.head=function(title,right){rr(0,0,393,104,0,W);ic('back',26,78,24,BK,0,2);mid(title,196.5,85,17,700,BK);if(right)rt(right,377,84,14,400,BK)};
/* 화면 등록. body(y 밀림, 보이는 줄 수) → 본문 끝 y, fixed(바닥 y): 머리·아래 탭 */
V.page=function(name,o){var bot=function(){return Math.max(852,o.end()+85)};
 VW.page({el:'#cap',name:'spinspin-'+name,w:393,vw:1080,vh:852,min:808,bg:'#fff',scroll:'영상 속도',
  draw:function(){var A=d.anim,H=A?852:bot();rr(0,0,393,H,0,'#fff');K.clip(0,44,393,H-44,0,function(){o.body(A?A.off||0:0,A&&A.n!=null?A:null)});o.fixed(H-85,A?A.off||0:0);return H},
  video:function(){return o.appear&&V.g('mv')==='1'?d.steps(o.appear()):d.scroll(bot()-852)}})};
})();
