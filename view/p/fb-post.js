/* 페이스북 게시물 */
(function(){var d=VW.d,F=FB,K=d.K,q=F.q;
function bg(y,h){K.rr(0,y,393,h,0,O_()?'#111':'#c9ccd1')}function O_(){return K.O.dark}
/* 영상(9:16): 머리와 아래 댓글 입력칸은 그대로 두고 그 사이를 스크롤(방향·속도는 미리보기 창에서) */
var VH=(VW.d.VH||393*16/9),end=0;
VW.page({el:'#shot',name:'facebook-post',scroll:true,dir:true,vw:1080,vh:VH,
 video:function(){var dist=Math.max(0,end-(d.shown('#commentBar')?44+VH-62:44+VH)),c=d.scroll(dist);return d.dir()==='up'?{sec:c.sec,at:function(u){return{off:dist-c.at(u).off}}}:c},
 draw:function(){var an=d.anim,ik=F.ik(),sb=F.sb();K.rr(0,0,393,20000,0,F.bgc());F.ib('back',26,82,25);d.mid(d.cut(d.t('#vTitle'),270,17,700),196.5,88,17,700,ik);F.ib('find',365,82,24);K.rr(0,110,393,.8,0,F.LN());var y=111;
 if(an){K.clip(0,111,393,(d.shown('#commentBar')?44+VH-62:44+VH)-111,0,function(){K.G({dy:-an.off},body)})}else{body();end=y+16}
 function body(){
 d.av(d.u('#vAv'),36,y+34,21);var n=d.t('#vName');K.txt(n,66,y+31,16,700,ik);var X=66+K.tw(n,16,700);if(d.t('#vFol')){K.txt('·',X+6,y+31,16,700,sb);K.txt(d.t('#vFol'),X+14,y+31,16,600,d.t('#vFol')==='팔로잉'?sb:F.blu())}
 X=66;var tm=d.t('#vTime');K.txt(tm,X,y+50,13.5,400,sb);X+=K.tw(tm,13.5)+5;if(d.shown('#muWrap')){K.txt('·',X,y+50,13.5,400,sb);X+=8;F.q('mus',X+5,y+45.5,12,F.blu(),{w:2.4});var mu=d.cut(d.t('#vMusic'),190,13.5,500);K.txt(mu,X+14,y+50,13.5,500,F.blu());X+=18+K.tw(mu,13.5,500)}K.txt('·',X,y+50,13.5,400,sb);q('globe',X+15,y+45.500,13,sb,{w:2.2});F.ib('more',363,y+32,22,{c:sb});
 y+=70;if(d.t('#vText'))y=d.para(d.tags(d.q('#vText').textContent,F.blu()),16,y+16,361,16,22,ik)-6;
 if(d.shown('#vPhoto')){var u=d.u('#vPhoto'),im=d.pic(u),h=im?Math.min(520,Math.max(180,393*im.naturalHeight/im.naturalWidth)):300;d.img(u,0,y+4,393,h);y+=h+10}
 var b0=d.c('iMuOn');F.rx?0:0;K.G({},function(){F.rx(0,27,y+16,9.5)});K.txt(d.t('#vLike'),42,y+21,14.5,400,sb);y+=34;K.rr(16,y,361,.8,0,F.LN());
 [['thumb','#vL2'],['cmt','#vCmt'],['shr','#vShr']].forEach(function(e,i){var s=d.t(e[1]),w=K.tw(s,15,600)+28,x=16+361/3*(i+.5)-w/2;q(e[0],x+9,y+21,21,sb);K.txt(s,x+26,y+26.300,15,600,sb)});y+=42;
 if(d.shown('#cms')){K.rr(0,y,393,.8,0,F.LN());y+=1;K.txt('관련성 높은 댓글',16,y+28,15,600,ik);q('down',26+K.tw('관련성 높은 댓글',15,600),y+23,13,ik,{w:2.6});y+=40;
  d.all('#cmv .cm').forEach(function(c){y=d.it(y,function(){var rp=/\brp\b/.test(c.className),x=rp?56:14,r=rp?14:18,bx=x+r*2+8;d.av(d.src(c,'.av'),x+r,y+r+2,r);var cn=d.g(c,'.cn'),ct=c.querySelector('.ct'),s=ct?ct.textContent.trim():'',mx=377-bx-24,l=d.flow([[s]],mx,15),bd=d.g(c,'.bd'),w=Math.max(K.tw(cn,14,700)+(c.querySelector('.cn svg')?18:0),bd?K.tw(bd,12,600)+18:0,l.reduce(function(a,b){return Math.max(a,b.reduce(function(p,e){return p+K.tw(e.t,15)},0))},0))+24,h=32+(bd?18:0)+l.length*20;
   K.rr(bx,y,w,h,18,F.f2());if(bd){q('star',bx+18,y+15.5,12,F.blu(),{f:F.blu()});K.txt(bd,bx+28,y+20,12,600,F.blu());y+=18}K.txt(cn,bx+12,y+20,14,700,ik);if(c.querySelector('.cn svg'))IG.vb(bx+12+K.tw(cn,14,700)+10,y+15,13,'#0866ff');d.para(d.tags(s,F.blu()),bx+12,y+39,mx+1,15,20,ik);y+=h-(bd?18:0);
   var mt=[].map.call(c.querySelectorAll('.mt > span:not(.n)'),function(e){return e.textContent.trim()}).filter(Boolean),X=bx+2;mt.forEach(function(e,i){K.txt(e,X,y+18,13,i?600:400,sb);X+=K.tw(e,13,i?600:400)+15});var N=d.g(c,'.mt .n');if(N){/* 좋아요 표시는 말풍선 오른쪽 아래에 걸침 */var pw=K.tw(N,12.5)+33,px=Math.min(377-pw,Math.max(bx+40,bx+w-pw+14)),py=y-5;K.rr(px,py-11,pw,22,11,F.bgc(),F.LN(),1);F.rx(0,px+12,py,8);K.txt(N,px+23,py+4.5,12.5,400,sb)}y+=34;return y})})}}
 var B=an?44+VH-58:Math.max(852,y+66)-58;if(d.shown('#commentBar')){K.rr(0,B-4,393,80,0,F.bgc());K.rr(0,B-4,393,.8,0,F.LN());q('img',28,B+22,24,sb);K.rr(52,B+3,327,38,19,F.f2());K.txt(d.cut(d.t('#vPh'),200,15.5),66,B+27.500,15.5,400,sb);q('gif',306,B+22,22,sb);q('smile',332,B+22,21,sb);K.txt('@',350,B+28,18,400,sb)}return an?44+VH:B+58}})})();
