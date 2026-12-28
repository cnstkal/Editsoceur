/* 틱톡 메인 화면: Edit_video 틱톡(tiktok/base.js 의 scene·head·nav)과 같은 배치에 편집칸 값을 넣어 그림 */
(function(){var d=VW.d,T=TO,K=d.K,W='#fff',RX=T.RX,RY=T.RY,H=T.NH;
function v(i){return document.getElementById(i).value}
function pic(k){return window.TTIMG&&TTIMG[k]?d.pic(TTIMG[k]):null}
function cover(im,x,y,w,h){var k=Math.max(w/im.naturalWidth,h/im.naturalHeight),a=im.naturalWidth*k,b=im.naturalHeight*k;K.c().drawImage(im,x+(w-a)/2,y+(h-b)/2,a,b)}
VW.page({el:'#snap',name:'tiktok',bg:'#000',draw:function(){
 K.rr(0,0,393,860,0,'#000');var m=pic('fVid');K.clip(0,0,393,H,0,function(){if(m)cover(m,0,0,393,H);else YA.draw(0,0,0,393,H,0)});
 K.rr(0,0,393,130,0,K.grad(0,0,0,130,['rgba(0,0,0,.3)','rgba(0,0,0,0)']));K.rr(0,480,393,H-480,0,K.grad(0,480,0,H,['rgba(0,0,0,0)','rgba(0,0,0,.5)']));
 /* 오른쪽 줄 */
 var a=pic('fAv');K.cir(RX,RY[0],25,W);if(a)K.clip(RX-23.5,RY[0]-23.5,47,47,23.5,function(){cover(a,RX-23.5,RY[0]-23.5,47,47)});else IG.face(0,RX,RY[0],23.5);
 K.cir(RX,RY[0]+25,11.5,T.PK);T.q('plus',RX,RY[0]+25,14,W,{w:3.4});
 T.q('heart',RX,RY[1],36,W);d.mid(v('iL'),RX,RY[1]+31,12.5,600,W);
 T.ib('cmt',RX,RY[2],35,{});d.mid(v('iC'),RX,RY[2]+30,12.5,600,W);
 T.q('save',RX,RY[3],34,W);d.mid(v('iB'),RX,RY[3]+30,12.5,600,W);
 T.ib('share',RX,RY[4],35,{});d.mid(v('iS'),RX,RY[4]+30,12.5,600,W);
 T.disc(RX,RY[5],24,0,0,0,{});var di=pic('fD');if(di)K.clip(RX-15,RY[5]-15,30,30,15,function(){cover(di,RX-15,RY[5]-15,30,30)});
 /* 글 */
 var ls=K.wrap(v('iCp'),286,14.5,400).slice(0,2),y0=H-24;
 K.txt(d.cut(v('iN'),286,16,700),12,y0-ls.length*20-10,16,700,W);
 ls.forEach(function(l,j){var x=12;l.split(/(\s)/).forEach(function(w){var h=w.charAt(0)==='#';K.txt(w,x,y0-(ls.length-j)*20+12,14.5,h?700:400,W);x+=K.tw(w,14.5,h?700:400)})});
 T.q('note',18,y0+9,12,W);K.txt(d.cut(v('iM'),260,14,500),30,y0+14,14,500,W);
 K.rr(0,H-2,393,2,0,'rgba(255,255,255,.28)');K.rr(0,H-2,393*.3,2,0,'rgba(255,255,255,.75)');
 T.head(1);var bd=v('iIb');T.nav(0,{bd:bd||0});return 852}})})();
