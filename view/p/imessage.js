/* 아이메시지: Edit_video 말풍선, 아래 입력창은 사용자가 준 실제 화면(1179 폭)을 잰 것. 가로·세로가 같은 디자인이고 너비만 다름(가로 500, 세로 393) */
(function(){
var d=VW.d,K=d.K,W=500,GR='#34c759',Z=.76;/* Z: 가로 화면의 상단바·말풍선 크기. 세로는 1(실제 아이폰 크기) */
function tall(){var e=d.q('#cap');return !!e&&e.dataset.ratio==='phone'}
function cls(n){var e=d.q('#cap');return !!e&&e.classList.contains(n)}
function zoom(){return tall()?1:Z}
function items(){W=(tall()?393:500)/zoom();var green=cls('green'),out=[];
  d.all('#chat > *').forEach(function(e){var c=e.classList,me=c.contains('me');
    if(c.contains('date')){var b=d.g(e,'b'),t=e.textContent.replace(b,'').trim();out.push({h:26,g:8,draw:function(y){var w=K.tw(b,11.5,700)+(b?4:0)+K.tw(t,11.5,500),x=W/2-w/2;if(b){K.txt(b,x,y+17,11.5,700,'#8e8e93');x+=K.tw(b,11.5,700)+4}K.txt(t,x,y+17,11.5,500,'#8e8e93')}});return}
    if(c.contains('read')){out.push({h:14,g:4,me:1,draw:function(y){if(me)d.right(e.textContent,W-22,y+11,11.5,600,'#8e8e93');else K.txt(e.textContent,22,y+11,11.5,600,'#8e8e93')}});return}
    var g=c.contains('first')?10:3,tail=c.contains('tail'),bb=e.querySelector('.b'),img=bb&&bb.querySelector('img');
    if(c.contains('typ')){out.push({h:36,g:g,me:me,draw:function(y){var x=me?W-86:16;K.msg('',me?1:0,me?W-12:12,y,{w:62,h:36,tail:1,f:me?(green?GR:null):null,notext:1});for(var i=0;i<3;i++)K.cir(x+18+i*13,y+18,4,me?'rgba(255,255,255,.8)':'rgba(60,60,67,'+(.3+i*.15)+')')}});return}
    if(img){var u=img.src,im=d.pic(u),w=tall()?200:220,h=Math.min(320,im&&im.naturalWidth?w*im.naturalHeight/im.naturalWidth:260);out.push({h:h,g:g,me:me,draw:function(y){d.img(u,me?W-16-w:16,y,w,h,18)}});return}
    if(!bb)return;var s=bb.textContent,mx=tall()?280:440,z=K.bub(s,mx);out.push({h:z.h,g:g,me:me,draw:function(y){K.msg(s,me?1:0,me?W-12:12,y,{max:mx,tail:tail?1:0,f:me&&green?GR:null})}})});
  return out}
function head(){var nm=d.t('#title .name'),n=d.t('#back b');
  K.rr(-2,-2,W+4,102,0,'#f9f9f9');K.line([[0,100],[W,100]],'rgba(60,60,67,.18)',1);
  K.line([[24,36],[16,44],[24,52]],'#007aff',2.4);if(n){var bw=Math.max(22,K.tw(n,12,700)+12);K.rr(34,34,bw,20,10,'#007aff');d.mid(n,34+bw/2,48.5,12,700,'#fff')}
  d.av(d.src('#title .av','img'),W/2,36,24,{no:function(){K.cir(W/2,36,24,K.grad(0,12,0,60,['#a5b1d8','#7b86b8']));d.mid(nm.charAt(0),W/2,44,22,600,'#fff')}});
  var tw=K.tw(nm,12,500)+12;d.mid(nm,W/2-5,82,12,500,'#000');K.ic('chev',W/2+tw/2-5,78,9,'#8e8e93',3);
  d.path('M3 6h11a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2zM16 10.5 22 7v10l-6-3.5',W-32,42,26,{c:'#007aff',w:1.8})}
/* 아래 입력창: 높이 BH. 상대가 아이폰이면 iMessage, 안드로이드면 문자 메시지 • SMS */
var BH=78;
function bar(y,bg){var x=K.c(),c=y+33.5,r=W-27.9,s=cls('green')?'문자 메시지 • SMS':'iMessage';
  if(bg)K.rr(-2,y+12,W+4,BH,0,'#fff');K.line([[0,y+12.1],[W,y+12.1]],'#e4e4e4',.34);
  [[27.6,y+13.3,40.8,40.8,20.4],[79.7,y+11.8,r-79.7,43.4,21.7]].forEach(function(p){x.save();x.shadowColor='rgba(0,0,0,.045)';x.shadowBlur=14*x.getTransform().a;x.shadowOffsetY=6*x.getTransform().a;K.rr(p[0],p[1],p[2],p[3],p[4],'#fff');x.restore();K.rr(p[0],p[1],p[2],p[3],p[4],null,'#bdbdbd',.36)});
  K.line([[41.2,c],[54.8,c]],'#000',1.7);K.line([[48,c-6.8],[48,c+6.8]],'#000',1.7);
  K.txt(s,96.2,c+6.6,19.3,400,'#c6c6c8');
  [4,8,16,8,4].forEach(function(h,i){K.rr(r-30.3+i*4,c-h/2,2,h,1,'#b8bbc0')})}
VW.page({el:'#capWrap',name:'imessage',get w(){return tall()?393:500},max:'none',top:0,min:220,cap:'#cap',vbtn:'#anim',scroll:'채팅 속도',get vw(){return tall()?1080:1000},get vh(){return tall()?699:640},
  get bg(){return cls('tp')?null:'#fff'},
  video:function(){var l=items();if(!l.length)return{err:'넣은 대화가 없어요.'};return d.steps(l.map(function(){return 14}))},
  draw:function(){var l=items(),g=K.c(),A=d.anim,n=A&&A.n!=null?A.n:l.length,tp=cls('tp'),y=108,i;
    var z=zoom();g.save();g.scale(z,z);var bh=cls('nobar')?0:BH,min=(tall()?699:220)/z,full=(tall()?699:640)/z;
    var T=108;l.forEach(function(e,i){T+=e.h+(i?e.g:0)});var B=Math.max(min,T+20+bh);var cv=document.getElementById('vwCv');if(cv){var m=tall()?'390px':'100%';if(cv.style.maxWidth!==m)cv.style.maxWidth=m}
    if(!tp)K.rr(-2,-2,W+4,B+4,0,'#fff');
    /* 영상: 아래에 붙어서 쌓이며 부드럽게 밀려 올라감 */
    if(A){B=full;y=B-20-bh-d.push(A,l.map(function(e,i){return e.h+(i?e.g:0)}))}
    if(!cls('bgonly'))for(i=0;i<n;i++){var e=l[i];if(i)y+=e.g;var a=A?d.fade(A,i):1;if(a>0)K.G({a:a},function(){e.draw(y)});y+=e.h}
    if(!tp){head();if(bh)bar(B-bh,1)}
    g.restore();return B*z}});
})();
