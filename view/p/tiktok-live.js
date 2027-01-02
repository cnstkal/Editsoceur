/* 틱톡 LIVE. 영상(9:16): 채팅이 하나씩 올라오고(한 번에 4개까지, 그보다 오래된 것은 흐려지며 사라짐) 하트 수·시청자 수가 늘어남 */
(function(){var d=VW.d,T=TO,K=d.K,V=TTV,W='#fff',G='rgba(30,30,32,.42)',VH=(VW.d.VH||393*16/9),MAX=4,PHOTO=1;
function clamp(k){return Math.max(0,Math.min(1,k))}
function out(k){return 1-Math.pow(1-clamp(k),3)}
/* '3.7만', '1,204', '2K' → 숫자 */
function num(s){var m=String(s).replace(/,/g,'').trim().match(/^(\d+(?:\.\d+)?)\s*(만|천|k|m)?$/i);return m?+m[1]*({'만':1e4,'천':1e3,k:1e3,m:1e6}[(m[2]||'').toLowerCase()]||1):null}
function fmt(n){return n>=1e4?(Math.floor(n/1e3)/10).toFixed(1).replace(/\.0$/,'')+'만':Math.round(n).toLocaleString('en-US')}
function grow(a,b,p){var x=num(a),y=num(b);if(x==null||y==null||p<=0)return a;return p>=1?b:fmt(x+(y-x)*p)}
function face(src,x,y,r){if(!src||!V.circle(d.pic(src),x,y,r)){d.av('',x,y,r)}}
function pic(k){var m=TTIMG[k];return m&&m.k==='img'?m.src:''}
function at(v,u){var L=isFinite(v.duration)&&v.duration>0?v.duration:PHOTO;return u%L}
/* u 는 영상 안의 초(멈춘 미리보기는 null), off 는 아래쪽을 올려 붙이는 만큼 */
function scene(u,q,off){
 K.rr(0,0,393,860,0,d.v('iColor')||'#2f3033');var bg=TTIMG.fBg;if(bg)V.cover(V.media(bg),0,u==null?44:0,393,u==null?808:VH);
 K.rr(0,852+off-330,393,330+Math.max(0,-off),0,K.grad(0,852+off-330,0,852+off,['rgba(0,0,0,0)','rgba(0,0,0,.35)']));
 var p=u==null?0:clamp((u-.3)/(q.sec-1.3)),likes=grow(d.v('iLikes'),u==null?'':d.v('iLikesTo'),p),view=grow(d.v('iView'),u==null?'':d.v('iViewTo'),p);
 var n=d.cut(d.v('iName'),110,14,700),fo=d.c('tFollow'),f=d.v('iFollow'),nw=Math.max(K.tw(n,14,700),K.tw(likes,11.5)+14,K.tw(d.v('iLikesTo'),11.5)+14),fw=fo?K.tw(f,13,700)+30:0,w=46+nw+12+(fo?fw+6:0);
 K.rr(12,62,w,42,21,G);face(pic('fAv'),34,83,17);K.cir(34,83,19,null,T.PK,2);K.txt(n,58,81,14,700,W);T.q('heart',63,91,10,W,{f:W});K.txt(likes,71,95.5,11.5,500,W);if(fo){K.rr(58+nw+10,69,fw,28,14,T.PK);T.q('plus',58+nw+23,83,11,W,{w:3.4});K.txt(f,58+nw+32,87.7,13,700,W)}
 T.q('x',368,83,21,W,{w:2.2});var vw=K.tw(view,12.5,600)+18,x=346-vw;K.rr(x,70,vw,26,13,G);d.mid(view,x+vw/2,87.5,12.5,600,W);face(pic('fV2'),x-18,83,14);face(pic('fV1'),x-44,83,14);
 var y=772+off,j=d.v('iJoin');if(j){K.rr(14,y-28,K.tw(j,13.5,500)+42,28,14,G);T.q('users',30,y-14,15,W,{w:2});T.q('user',30,y-14,15,W,{f:W,w:1});K.txt(j,44,y-9.2,13.5,500,W);y-=40}
 /* 채팅: 아래(새것)부터 쌓음. rank = 더 새 것이 몇 개 올라왔는지 */
 var l=q.chats,base=y,below=0,rank=0;
 K.clip(0,110,393,base-108,0,function(){for(var i=l.length-1;i>=0&&rank<MAX;i--){var c=l[i],k=u==null?1:out((u-q.first-i*q.gap)/.35);if(k<=0)continue;
   var h=d.lines(c.t,280,14.5)*19+26,top=base-below-h*k,a=Math.min(clamp(k*1.6),clamp(MAX-rank));
   K.G({a:a},function(){face(c.img,30,top+17,16);K.txt(d.cut(c.n,280,13.5,600),54,top+13,13.5,600,'rgba(255,255,255,.72)');d.para(c.t,54,top+32,280,14.5,19,W)});
   below+=h*k;rank+=k}});
 var by=811+off;
 K.rr(14,by-20,222,40,20,G);K.txt(d.cut(d.v('iType'),165,15),30,by+5.5,15,400,'rgba(255,255,255,.85)');T.q('smile',214,by,21,W);
 [['mus','#ff9f1c',258],['','#fe2c55',306],['share',G,356]].forEach(function(e){K.cir(e[2],by,19,e[1]);if(e[0])T.q(e[0],e[2],by,20,W,{f:e[0]==='share'?W:null});else d.path('M4 9h16v3H4zM5.500 12h13v8.500h-13zM12 9v11.500M12 9C9 9 7 7.500 7.500 5.500S11 4.500 12 9c1-4.500 4-5.500 4.500-3.500S15 9 12 9z',306,by-1,21,{c:W,w:1.8})})}
function plan(u){var l=TTCHAT(),gap={slow:2,mid:1.3,fast:.7}[u?d.spd():'mid'],first=.6;return{chats:l,gap:gap,first:first,sec:Math.max(6,first+Math.max(0,l.length-1)*gap+2.2)}}
function video(){var q=plan(true),m=TTIMG.fBg,v=V.isv(m)?V.media(m):null;
 return{sec:q.sec,at:function(u){return{u:u,q:q}},
  prep:async function(u){V.stop();if(!v)return;await V.ready(v);await V.seek(v,at(v,u))},
  live:function(u){V.play(v?[[v,at(v,u)]]:[])}}}
VW.page({el:'#snap',name:'tiktok-live',scroll:'채팅 속도',vw:1080,vh:VH,video:video,draw:function(){var a=d.anim;
 if(a&&a.q){scene(a.u,a.q,VH-845);return 852}scene(null,plan(false),0);return 852}})})();
