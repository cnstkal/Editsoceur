/* 디스코드 음성·영상 통화 */
(function(){var d=VW.d,K=d.K,T=K.txt,V=VW.dcx,D=V.D,c=V.c,X=V.X,W=V.W,H=V.H;
var TC=['#5b5426','#4d3a63','#355b52','#5a3a3a'],CW=W-X;
function tile(p,i,x,y,w,h){if(p.cam)d.img(p.cam,x,y,w,h,8);else{K.rr(x,y,w,h,8,TC[i%4]);var s=Math.min(84,h*.5,w*.5);V.av(p.n,p.av,x+w/2-s/2,y+h/2-s/2,s)}if(p.sp==='1')K.rr(x+1,y+1,w-2,h-2,8,null,D.GN,3);
 var m=p.mt==='1',n=d.cut(p.n,w-70,14,600),a=K.tw(n,14,600);K.rr(x+8,y+h-34,a+18+(m?20:0),26,6,'rgba(0,0,0,.65)');if(m)D.q('micoff',x+22,y+h-21,15,'#fff');T(n,x+17+(m?20:0),y+h-16,14,600,'#fff');if(p.live==='1'){K.rr(x+w-54,y+10,44,20,6,D.RD);d.mid('LIVE',x+w-32,y+24.5,12,700,'#fff')}}
function grid(L,x,y,w,h){var n=L.length;if(!n)return;var cl=Math.ceil(Math.sqrt(n)),rw=Math.ceil(n/cl),tw=(w-(cl-1)*8)/cl,th=Math.min((h-(rw-1)*8)/rw,tw*.6);tw=Math.min(tw,th*1.75);var y0=y+(h-(rw*th+(rw-1)*8))/2;
 L.forEach(function(p,i){var row=i/cl|0,inRow=Math.min(cl,n-row*cl),x0=x+(w-(inRow*tw+(inRow-1)*8))/2;tile(p,i,x0+(i%cl)*(tw+8),y0+row*(th+8),tw,th)})}
V.page('voice',function(){var g=V.g,srv=g('srv'),vc=g('vc'),share=g('share'),F=V.faces(),P=V.li('mem').map(function(p){return Object.assign({},p,{av:p.av||F[p.n]})}),me=g('me'),mine=P.filter(function(p){return p.n===me})[0]||{};
 V.shell(srv,function(){V.rail(srv);D.chan({sn:d.cut(srv,170,16,600),ch:3,cl:[['ct','채팅 채널'],['hash',g('ch')],['ct','음성 채널'],['vol',vc]]});
  /* 음성 채널 아래 들어와 있는 사람 */
  K.clip(72,200,240,H-370,0,function(){P.forEach(function(p,i){var y=204+i*32;V.av(p.n,p.av,106,y+4,24);T(d.cut(p.n,150,14),138,y+21,14,500,c('mu'));if(p.mt==='1')D.q('micoff',292,y+16,15,c('mu'))})});
  V.foot({me:me,av:F[me],vo:vc+' / '+srv,mt:mine.mt==='1'});
  K.rr(X,33,CW,H-33,0,'#000');K.rr(X,33,CW,47,0,c('b1'));D.q('vol',X+28,56,24);T(d.cut(vc,400,16,600),X+48,62,16,600,c('hd'));D.q('chat',W-28,56,20);
  var shr=share==='1',img=g('simg');
  if(shr){var sc=(V.li('scr')[0]||{}).img;K.rr(X+12,92,CW-24,470,8,'#1e1f22');if(sc)d.img(sc,X+12,92,CW-24,470,8);else d.mid('화면 공유 사진을 넣어 주세요',X+CW/2,330,16,500,'#94959c');K.rr(X+20,528,190,26,6,'rgba(0,0,0,.65)');D.q('scr',X+36,541,16,'#fff');T(d.cut(g('sname'),150,13,600),X+50,546,13,600,'#fff');K.rr(W-70,102,48,22,6,D.RD);d.mid('LIVE',W-46,117.5,12.5,700,'#fff');var n=Math.max(1,Math.min(P.length,5)),tw=Math.min(160,(CW-24-(n-1)*8)/n),x0=X+(CW-(n*tw+(n-1)*8))/2;P.slice(0,5).forEach(function(p,i){tile(p,i,x0+i*(tw+8),572,tw,96)})}
  else grid(P,X+12,92,CW-24,H-92-90);
  var mt=mine.mt==='1',x=X+CW/2-186;['mic','vid','hp','scr','snd'].forEach(function(k){var on=k==='scr'&&shr||k==='vid'&&!!mine.cam;K.rr(x,H-70,56,48,12,on?'#fff':k==='mic'&&mt?'rgba(216,58,66,.35)':'#28282d');D.q(k==='mic'?(mt?'micoff':'mic'):k==='vid'?(on?'vid':'vidoff'):k,x+28,H-46,24,on?'#000':k==='mic'&&mt?'#ff7a80':'#fff');x+=64});K.rr(x,H-70,64,48,12,D.RD);D.q('hang',x+32,H-46,26,'#fff')})},false)})();
