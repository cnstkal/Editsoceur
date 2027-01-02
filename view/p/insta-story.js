/* 인스타 스토리. 막대·머리·입력칸이 숨겨지면(원래 영상 저장 코드가 층을 나눠 찍을 때) 안 그림 */
(function(){var who=null,d=VW.d,I=IG,K=d.K,W='#fff',vis=function(s){var e=d.q(s);return e&&e.style.visibility!=='hidden'};
/* 댓글 직접 치기(사용자 요청): 입력칸 누름 → 키보드 올라옴 → 치기 → 보내기 → 키보드 내려감 → 댓글 말풍선 */
var UP=1.1,TY=1.6;function ease(x){x=Math.max(0,Math.min(1,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
/* 뿅: 0.45초, 살짝 넘쳤다가 제자리 */
function back(x){x=Math.max(0,Math.min(1,x))-1;return 1+2.4*x*x*x+1.4*x*x}
function plan(){var m=d.v('iCmtIn');if(m!=='type'&&m!=='late')return{err:"'영상에서'를 골라 주세요."};if(!d.c('iCmt'))return{err:"'댓글 표시'를 켜 주세요."};
 var t=d.v('iCtx');if(!t.trim())return{err:'댓글 내용을 적어 주세요.'};
 if(m==='late')return{sec:4.5,at:function(u){return{u:u,q:{late:true,pop:1.3}}}};
 var ks=KY.strokes(t),rate={slow:8,mid:12,fast:18}[d.spd()],te=TY+ks.length/rate,send=te+.6,q={t:t,ks:ks,rate:rate,te:te,send:send,down:send+.25,pop:send+.65};
 return{sec:q.pop+2,at:function(u){return{u:u,q:q}}}}
/* 입력칸·키보드. 좌표는 아래 끝 852 */
function typing(a){var q=a.q,u=a.u,k=ease((u-UP)/.35)*(1-ease((u-q.down)/.35)),text='',hits={},sh=0;
 if(u>=TY&&u<q.te){var r=KY.ty(u,TY,q.ks,q.rate);text=r.s;hits=r.h||{};sh=r.sh}else if(u>=q.te&&u<q.send)text=q.t;
 var cut=window.KEYSUG?KEYSUG.cut():0,kh=(KY.KH-cut)*k,foot=!/nofoot/.test(d.q('#story').className)&&vis('.foot');
 if(k>0){K.rr(0,44,393,808,0,'rgba(0,0,0,'+.4*k+')');if(window.KEYSUG)KEYSUG.fit=1;KY.kb(852-kh-cut,{hits:hits,sh:sh,tx:text,full:q.t})}
 if(foot||k>0){var y=785+(852-(KY.KH-cut)-56-785)*k,w=265+100*k;K.G({a:foot?1:k},function(){
  K.rr(14,y,w,46,23,k>0?'rgba(0,0,0,'+.55*k+')':null,'rgba(255,255,255,.45)',1.2);
  var s=text;while(s&&K.tw(s,15.5,400)>w-100)s=Array.from(s).slice(1).join('');
  if(text)K.txt(s,32,y+28.5,15.5,400,W);else K.txt(d.cut(d.t('#vPh'),225,15.5),32,y+28.5,15.5,400,k>.5?'rgba(255,255,255,.6)':W);
  if(k>.5&&u<q.send+.1&&(u*2|0)%2===0)K.rr(32+(text?K.tw(s,15.5,400)+1:0),y+13,1.6,20,0,W);
  if(k>0)K.G({a:k*(text?1:.4)},function(){d.right(u>=q.send&&u<q.send+.18?'':'보내기',14+w-18,y+28.5,15.5,700,W)})});
  if(foot&&k<1)K.G({a:1-k},function(){I.ib('heart',309,808,28,{c:W});I.ib('send',357,808,27,{c:W})})}
 d.hit(UP,147,808);d.hit(q.send,350,852-(KY.KH-cut)-33)}

VW.page({as:function(w){who=w},el:'#story',name:'instagram-story',cap:'#story',touch:'#frame',bg:null,video:plan,vbtn:'#cmtFilm',scroll:'타자 속도',css:'#story:not(.wide){height:auto!important;aspect-ratio:393/808!important;position:relative}#story:not(.wide) #bars{position:absolute!important;left:2.545%!important;right:2.545%!important;top:20px!important;width:auto!important;height:2.5px!important}#story:not(.wide) #bars>*{height:2.5px!important}#story:not(.wide) #frame{height:auto!important}',
 off:function(){return/\bwide\b/.test(d.q('#story').className)},draw:function(){var e=d.q('#story'),c=e.className,fr=d.q('#frame'),k=393/(fr.offsetWidth||390),im=d.q('#photo'),bare=fr.style.background==='none';
 var Y=44,H=712+10,gr=/green/.test(c),a=d.anim&&d.anim.q?d.anim:null,has=d.shown('#photo')&&im.src;if(!bare||vis('.foot')){K.rr(0,Y+H-14,393,200,0,'#000');if(!bare)K.rr(0,Y,14,14,0,'#000'),K.rr(379,Y,14,14,0,'#000')}/* 사진이 없으면 투명(원래와 같음) */
 K.clip(0,Y,393,H,14,function(){K.c().clearRect(0,Y,393,H);if(a&&bare)K.rr(0,Y,393,H,0,'#000')});
 K.clip(0,Y,393,H,14,function(){if(!bare&&gr)K.rr(0,Y,393,H,0,'#4cf044');
  if(d.u('#vPbg')&&getComputedStyle(d.q('#vPbg')).display!=='none')d.img(d.u('#vPbg'),0,Y,393,H);
  if(d.shown('#photo')&&vis('#photo')&&im.src){var p=d.pic(im.src);if(p){var B=fr.getBoundingClientRect(),r=im.getBoundingClientRect(),cx=(r.left+r.width/2-B.left)*k,cy=(r.top+r.height/2-B.top)*k*H/((fr.offsetHeight||H/k)*k),f=H/(fr.offsetHeight*k||H),w=im.offsetWidth*k*f,h=im.offsetHeight*k*f,m=new DOMMatrix(getComputedStyle(im).transform),g=K.c();g.save();g.translate(cx,Y+cy);g.transform(m.a,m.b,m.c,m.d,0,0);g.drawImage(p,-w/2,-h/2,w,h);g.restore()}}
  if(vis('.head')&&!bare&&has)K.rr(0,Y,393,120,0,K.grad(0,Y,0,Y+120,['rgba(0,0,0,.34)','rgba(0,0,0,0)']));
  if(/post-on/.test(c)){d.img(d.u('#vPost'),51,Y+165,291,364,9,{bg:'#e3e3e3'});if(d.shown('#vPmi'))I.q('img',322,Y+186,20,W);K.txt(d.t('#vPid'),51,Y+547,12,600,W)}
  if(/mus-on/.test(c)){K.rr(47,Y+162,295,392,9,W);d.img(d.u('#vMart'),58,Y+173,273,273,7,{bg:'#e3e3e3'});K.txt(d.cut(d.t('#vMti'),270,15,700),58,Y+474,15,700,'#000');K.txt(d.cut(d.t('#vMar'),270,14),58,Y+495,14,400,'#000');I.q('mus',65,Y+521,14,'#000',{w:2.4});K.txt(d.t('#vMlb'),76,Y+526,13,700,'#000');d.mid(d.t('#vMsub'),196.5,Y+580,13,500,W)}
  if(/cmt-on/.test(c)&&(!a||a.u>=a.q.pop)){var e=a?a.u-a.q.pop:1,z=.55+.45*back(e/.45),g=K.c();K.G({a:Math.min(1,e/.16)},function(){g.save();g.translate(14,Y+H-13+16*(1-back(e/.45)));g.scale(z,z);g.translate(-14,-(Y+H-13));d.av(d.u('#vCav'),30,Y+H-30,16);var s=d.cut(d.t('#vCtx'),270,14.5,500),bw=K.tw(s,14.5,500)+30;K.rr(54,Y+H-47,bw,34,17,'rgba(244,244,240,.95)');K.txt(s,69,Y+H-25,14.5,500,'#111');g.restore()})}});
 if(vis('#bars')){var l=d.all('#bars > *'),n=l.length,bw2=(373-(n-1)*4)/n;l.forEach(function(b,j){var i=b.firstElementChild,x=10+j*(bw2+4),f=i?(parseFloat(i.style.width)||0)/100:0;K.rr(x,64,bw2,2.5,1.3,'rgba(255,255,255,.38)');if(f>0)K.rr(x,64,Math.max(2.5,bw2*Math.min(1,f)),2.5,1.3,W)})}
 if(vis('.head')){d.av(who?who.img:d.u('#vAv'),30,92,16);var nm=who?who.n:d.t('#vNm'),x=54+K.tw(nm,14.5,600);K.txt(nm,54,97,14.5,600,W);if(d.shown('#vBadge')){I.vb(x+12,92,14,W);x+=18}K.txt(d.t('#vTm'),x+8,97,14.5,400,'rgba(255,255,255,.75)');I.ib('more',335,92,22,{c:W});I.ib('x',367,92,22,{c:W,w:2.2})}
 if(a&&!a.q.late)typing(a);else if(!/nofoot/.test(c)&&vis('.foot')){K.rr(14,785,265,46,23,null,'rgba(255,255,255,.45)',1.2);K.txt(d.cut(d.t('#vPh'),225,15.5),32,813.5,15.5,400,W);I.ib('heart',309,808,28,{c:W});I.ib('send',357,808,27,{c:W})}return 852}})})();
