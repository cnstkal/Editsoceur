/* 디스코드 음성·영상 통화 */
(function(){var d=VW.d,K=d.K,T=K.txt,V=VW.dcx,D=V.D,c=V.c,X=V.X,W=V.W,H=V.H;
var TC=['#5b5426','#4d3a63','#355b52','#5a3a3a'],CW=W-X;
function tile(p,i,x,y,w,h){if(p.cam)d.img(p.cam,x,y,w,h,8);else{K.rr(x,y,w,h,8,TC[i%4]);var s=Math.min(84,h*.5,w*.5);V.av(p.n,p.av,x+w/2-s/2,y+h/2-s/2,s)}if(p.sp==='1')K.rr(x+1,y+1,w-2,h-2,8,null,D.GN,3);
 var m=p.mt==='1',n=d.cut(p.n,w-70,14,600),a=K.tw(n,14,600);K.rr(x+8,y+h-34,a+18+(m?20:0),26,6,'rgba(0,0,0,.65)');if(m)D.q('micoff',x+22,y+h-21,15,'#fff');T(n,x+17+(m?20:0),y+h-16,14,600,'#fff');if(p.live==='1'){K.rr(x+w-54,y+10,44,20,6,D.RD);d.mid('LIVE',x+w-32,y+24.5,12,700,'#fff')}}
/* 참가자 칸 자리 */
function grid(n,x,y,w,h){if(!n)return[];var cl=Math.ceil(Math.sqrt(n)),rw=Math.ceil(n/cl),tw=(w-(cl-1)*8)/cl,th=Math.min((h-(rw-1)*8)/rw,tw*.6);tw=Math.min(tw,th*1.75);var y0=y+(h-(rw*th+(rw-1)*8))/2,R=[],i;
 for(i=0;i<n;i++){var row=i/cl|0,inRow=Math.min(cl,n-row*cl),x0=x+(w-(inRow*tw+(inRow-1)*8))/2;R.push([x0+(i%cl)*(tw+8),y0+row*(th+8),tw,th])}return R}
function strip(n){var m=Math.min(n,5),tw=Math.min(160,(CW-24-(m-1)*8)/(m||1)),x0=X+(CW-(m*tw+(m-1)*8))/2,R=[],i;for(i=0;i<m;i++)R.push([x0+i*(tw+8),572,tw,96]);return R}
/* 영상: 순서 번호대로 한 사람씩 들어오고 나감. 번호를 비우면 들어오는 사람 먼저, 그다음 나가는 사람(목록 순서) */
function plan(){var ev=[],f={slow:1.35,mid:1,fast:.75}[d.spd()];
 V.li('mem').forEach(function(p,i){var j=p.jn==='1'?parseFloat(p.jo)||i+1:null;if(j!=null)ev.push({k:j,i:i,in:1});if(p.lv==='1'){var l=parseFloat(p.lo)||1000+i;if(j!=null&&l<=j)l=j+.5;ev.push({k:l,i:i,in:0})}});
 ev.sort(function(a,b){return a.k-b.k||b.in-a.in||a.i-b.i});ev.forEach(function(e,n){e.t=1+n*1.2*f});return{ev:ev,sec:ev.length?ev[ev.length-1].t+2:0}}
/* 지금(u)과 바로 앞의 참가자 상태, 넘어가는 정도 k */
function state(P){var A=d.anim,on=P.map(function(p){return !(A&&p.jn==='1')}),was=on.slice(),k=1;
 if(A&&A.q)A.q.ev.forEach(function(e){if(A.u>=e.t){was=on.slice();on[e.i]=!!e.in;k=d.ease((A.u-e.t)/.45)}});return{on:on,was:was,k:k}}
/* 앞 배치에서 지금 배치로 부드럽게 옮겨 가며 그림 */
function tiles(P,S,lay){function place(set){var L=[];P.forEach(function(p,i){if(set[i])L.push(i)});var R=lay(L.length),m={};L.forEach(function(i,n){if(R[n])m[i]=R[n]});return m}
 var a=place(S.was),b=place(S.on);P.forEach(function(p,i){var f=a[i],t=b[i];if(!f&&!t)return;var r=f&&t?f.map(function(v,j){return v+(t[j]-v)*S.k}):t||f,al=f&&t?1:t?S.k:1-S.k;if(al>0)K.G({a:al,s:f&&t?1:.85+.15*al,x:r[0]+r[2]/2,y:r[1]+r[3]/2},function(){tile(p,i,r[0],r[1],r[2],r[3])})})}
V.page('voice',function(){var g=V.g,srv=g('srv'),vc=g('vc'),share=g('share'),F=V.faces(),P=V.li('mem').map(function(p){return Object.assign({},p,{av:p.av||F[p.n]})}),me=g('me'),S=state(P),mine=P.filter(function(p){return p.n===me})[0]||{};
 V.shell(srv,function(){V.rail(srv);var Y=D.chan({sn:d.cut(srv,170,16,600),ch:3,cl:[['ct','채팅 채널'],['hash',g('ch')],['ct','음성 채널'],['vol',vc]]});
  /* 음성 채널 아래 들어와 있는 사람 */
  var top=((Y&&Y[3])||190)+18;
  K.clip(72,top,240,H-170-top,0,function(){var y=top+2;P.forEach(function(p,i){var a=S.on[i]?(S.was[i]?1:S.k):(S.was[i]?1-S.k:0);if(a<=0)return;K.G({a:a},function(){V.av(p.n,p.av,106,y+4,24);T(d.cut(p.n,150,14),138,y+21,14,500,c('mu'));if(p.mt==='1')D.q('micoff',292,y+16,15,c('mu'))});y+=32*a})});
  V.foot({me:me,av:F[me],vo:vc+' / '+srv,mt:mine.mt==='1'});
  K.rr(X,33,CW,H-33,0,'#000');K.rr(X,33,CW,47,0,c('b1'));D.q('vol',X+28,56,24);T(d.cut(vc,400,16,600),X+48,62,16,600,c('hd'));D.q('chat',W-28,56,20);
  var shr=share==='1',img=g('simg');
  if(shr){var sc=(V.li('scr')[0]||{}).img;K.rr(X+12,92,CW-24,470,8,'#1e1f22');if(sc)d.img(sc,X+12,92,CW-24,470,8);else d.mid('화면 공유 사진을 넣어 주세요',X+CW/2,330,16,500,'#94959c');var sn=d.cut(g('sname'),320,13,600),sw=sn?K.tw(sn,13,600)+40:32;K.rr(X+20,528,sw,26,6,'rgba(0,0,0,.65)');D.q('scr',X+36,541,16,'#fff');T(sn,X+50,546,13,600,'#fff');K.rr(W-70,102,48,22,6,D.RD);d.mid('LIVE',W-46,117.5,12.5,700,'#fff');tiles(P,S,strip)}
  else tiles(P,S,function(n){return grid(n,X+12,92,CW-24,H-92-90)});
  var mt=mine.mt==='1',x=X+CW/2-186;['mic','vid','hp','scr','snd'].forEach(function(k){var on=k==='scr'&&shr||k==='vid'&&!!mine.cam;K.rr(x,H-70,56,48,12,on?'#fff':k==='mic'&&mt?'rgba(216,58,66,.35)':'#28282d');D.q(k==='mic'?(mt?'micoff':'mic'):k==='vid'?(on?'vid':'vidoff'):k,x+28,H-46,24,on?'#000':k==='mic'&&mt?'#ff7a80':'#fff');x+=64});K.rr(x,H-70,64,48,12,D.RD);D.q('hang',x+32,H-46,26,'#fff')})},false,
 {scroll:'들어오고 나가는 속도',video:function(){var q=plan();return q.ev.length?{sec:q.sec,at:function(u){return{u:u,q:q}}}:{err:'참가자 탭에서 들어오거나 나갈 사람을 켜 주세요.'}}})})();
