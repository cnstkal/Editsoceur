/* 디스코드 PC 창 공용: Edit_video discord/m 의 틀·채널·입력칸·색 위에, 글과 사람을 바꿀 수 있게 줄을 직접 그림 */
(function(){var d=VW.d,D=DM,K=d.K,T=K.txt,q=D.q,W=1200,H=750,X=D.X0,c=D.c;
var V=VW.dcx={W:W,H:H,X:X,D:D,c:c};
var PAL=['#5865f2','#43a25a','#ca9654','#d83a42','#8e63ce','#3b9dd2'];
V.g=function(k){return (document.getElementById('set')||{}).dataset?document.getElementById('set').dataset[k]||'':''};
V.li=function(n){return [].map.call(document.querySelectorAll('#d-'+n+' li'),function(e){return e.dataset})};
V.theme=function(){K.O.opt=K.O.opt||{};K.O.opt.th=V.g('th')};
V.col=function(n){var h=0;String(n).split('').forEach(function(ch){h=(h*31+ch.charCodeAt(0))|0});return PAL[Math.abs(h)%PAL.length]};
/* 이름마다 프로필 사진: 어느 줄에든 올린 것을 같은 이름에 같이 씀 */
V.faces=function(){var m={};[].forEach.call(document.querySelectorAll('#cap li'),function(e){var x=e.dataset;if(x.av&&x.n&&!m[x.n])m[x.n]=x.av});return m};
V.av=function(n,src,x,y,s,st,bg){if(src)d.av(src,x+s/2,y+s/2,s/2);else{K.cir(x+s/2,y+s/2,s/2,V.col(n));q('logo',x+s/2,y+s/2,s*.58,'#fff')}if(st){var a=x+s*.86,b=y+s*.86,r=s*.15,B=bg||c('b2');K.cir(a,b,r+3,B);K.cir(a,b,r,{on:D.GN,idle:D.YL,dnd:D.RD,off:'#82838b'}[st]);if(st==='idle')K.cir(a-r*.4,b-r*.4,r*.75,B);if(st==='dnd')K.rr(a-r*.6,b-r*.2,r*1.2,r*.4,r*.2,B);if(st==='off')K.cir(a,b,r*.5,B)}};
V.rail=function(name,dm){K.rr(16,40,40,40,12,dm?D.BR:c('b3'));q('logo',36,60,22,dm?'#fff':c('hd'));K.rr(20,87,32,1,0,c('ln'));K.rr(16,101,40,40,12,dm?c('b3'):D.BR);d.mid(String(name).slice(0,1),36,127,18,700,dm?c('hd'):'#fff');K.rr(-4,dm?40:101,8,40,4,c('hd'));['plusc','comp'].forEach(function(k,j){K.rr(16,150+j*48,40,40,12,c('b3'));q(k,36,170+j*48,22,c('hd'))})};
V.foot=function(o){var y=H-68,h=60;if(o.vo){y=H-160;h=152}K.rr(8,y,304,h,8,c('b3'),c('ln'),1);var u=H-68;if(o.vo){q('sig',24,y+20,18,D.GN);T('음성 연결됨',39,y+25,15,600,D.GN);T(d.cut(o.vo,230,12.5),20,y+43,12.5,400,c('mu'));q('hang',284,y+28,20);['vidoff','scr','snd'].forEach(function(k,i){K.rr(20+i*94,y+54,88,30,8,c('b4'));q(k,64+i*94,y+69,19,c('tx'))});K.rr(8,u,304,1,0,c('ln'))}
 V.av(o.me,o.av,20,u+13,34,'on',c('b3'));T(d.cut(o.me,110,14,600),61,u+28,14,600,c('hd'));T('온라인',61,u+45,12,400,c('mu'));['mic','hp','cog'].forEach(function(k,i){var off=k==='mic'&&o.mt;q(off?'micoff':k,211+i*34,u+30,19,off?D.RD:c('mu'))})};
/* 창 바탕: 아래 왼쪽 네 칸 */
V.shell=function(title,fn){D.frame({ti:d.cut(title,400,13,600),ii:0,ic:'logo'},function(){K.rr(72,32,W-72,H-32,0,c('b2'));K.rr(X,33,W-X,H-33,0,c('b1'));K.rr(72,32,W-72,1,0,c('ln'));K.rr(X,32,1,H,0,c('ln'));fn()})};
V.head=function(o){if(o.dm){V.av(o.dm,o.av,X+16,44,24,o.st,c('b1'));T(d.cut(o.dm,300,16,600),X+50,62,16,600,c('hd'))}else{q(o.ic||'hash',X+28,56,24);var n=d.cut(o.n,220,16,600);T(n,X+48,62,16,600,c('hd'));if(o.tp){var a=X+60+K.tw(n,16,600);K.rr(a,46,1,20,0,c('ln'));T(d.cut(o.tp,240,14),a+13,61,14,400,c('mu'))}}
 (o.dm?['phone','vid','pin','addf','mem1']:o.ic==='vol'?['chat']:['thr','bell','pin','mem']).forEach(function(k,i,L){q(k,W-264-(L.length-1-i)*40,56,22,c('mu'))});K.rr(W-240,41,228,30,8,c('fi'),c('ln'),1);T('검색하기',W-229,61,14,400,c('mu'));q('srch',W-26,56,17);K.rr(X,80,W-X,1,0,c('ln'))};
/* 메시지 목록. 언제나 입력칸 바로 위에서 시작 */
function reacts(s){return String(s||'').split(/[,，]/).map(function(p){var m=p.trim().match(/^(\S+)\s*(\d*)/);return m?[m[1],m[2]||'1']:null}).filter(Boolean)}
/* 첨부 사진: 한 장은 원래 비율, 여러 장은 네모 칸(2·4장은 두 칸, 나머지는 세 칸) */
function pics(m,w){var L=[];try{L=JSON.parse(m.imgs||'[]')}catch(e){}if(!L.length)return{h:0,list:[]};var max=Math.min(400,w-96);
 if(L.length===1){var im=d.pic(L[0]),h=im?Math.min(240,360*im.naturalHeight/im.naturalWidth):200,iw=im?h*im.naturalWidth/im.naturalHeight:300;if(iw>max){h*=max/iw;iw=max}return{h:h,list:[[L[0],0,0,iw,h]]}}
 var cl=L.length===2||L.length===4?2:3,s=Math.min(cl===2?196:130,(max-(cl-1)*4)/cl);return{h:Math.ceil(L.length/cl)*(s+4)-4,list:L.map(function(u,i){return[u,(i%cl)*(s+4),(i/cl|0)*(s+4),s,s]})}}
V.msgs=function(rows,r){var w=r-X,F=V.faces();return rows.map(function(m){if(m.ty==='join')return{sys:1,m:m,h:34};
 var ls=[];String(m.x||'').split('\n').forEach(function(s){if(s)ls=ls.concat(d.flow([[s]],w-96,16))});var P=pics(m,w),ih=P.h,rx=reacts(m.rx),rp=String(m.rp||'').trim();
 /* (수정됨)은 마지막 줄 뒤에, 자리가 없으면 다음 줄에 */
 var ex=0,ey=0;if(m.ed==='1'&&ls.length){ex=K.tw(ls[ls.length-1].map(function(e){return e.t}).join(''),16,400)+6;ey=ls.length-1;if(ex+K.tw('(수정됨)',11,400)>w-96){ex=0;ey=ls.length;ls=ls.concat([[]])}}
 return{m:m,ls:ls,ex:ex,ey:ey,ih:ih,pics:P.list,rx:rx,rp:rp,av:m.av||F[m.n],h:Math.max(42,(rp?22:0)+24+ls.length*22+(ih?ih+8:0)+(rx.length?32:0))+15}})};
V.log=function(rows,r,bottom){var A=d.anim,L=V.msgs(rows,r),n=A?A.n:L.length,adv=L.map(function(m){return m.h}),Th=A?d.push(A,adv):adv.reduce(function(a,b){return a+b},0),w=r-X;
 K.clip(X,81,w,bottom-81,0,function(){var y=bottom-14-Th;for(var i=0;i<n;i++){var o=L[i],m=o.m,a=A?d.fade(A,i):1;if(a>0&&y+o.h>0&&y<bottom+60)K.G({a:a},function(){
   if(o.sys){q('join',X+36,y+17,17,D.GN);var s=d.cut(m.n+'님이 서버에 참여했어요.',w-200,15);T(s,X+72,y+22,15,400,c('mu'));T(m.t||'',X+80+K.tw(s,15,400),y+22,12,400,c('mu'));return}
   var Y=y+15,at=m.at==='1';if(at){K.rr(X,Y-8,w,o.h-1,0,'rgba(202,150,84,.12)');K.rr(X,Y-8,2,o.h-1,0,D.YL)}
   if(o.rp){K.line([[X+36,Y+18],[X+36,Y+9],[X+66,Y+9]],c('b4'),2);K.cir(X+80,Y+9,8,V.col(o.rp.split(':')[0]));T(d.cut(o.rp,w-200,13.5),X+95,Y+14,13.5,400,c('mu'));Y+=22}
   V.av(m.n,o.av,X+16,Y,40);var nm=d.cut(m.n,260,16,600);T(nm,X+72,Y+15,16,600,c('hd'));T(m.t||'',X+80+K.tw(nm,16,600),Y+15,12,400,c('mu'));var yy=Y+38;
   if(o.ls.length){d.put(o.ls,X+72,yy,16,22,c('tx'));if(m.ed==='1')T('(수정됨)',X+72+o.ex,yy+o.ey*22,11,400,c('mu'));yy+=o.ls.length*22}
   var b=Y+24+o.ls.length*22;if(o.ih){o.pics.forEach(function(q){d.img(q[0],X+72+q[1],b+4+q[2],q[3],q[4],8)});b+=o.ih+8}
   var x=X+72;o.rx.forEach(function(p){var cw=K.tw(p[0],15,400)+K.tw(p[1],13,600)+26;K.rr(x,b+4,cw,26,8,c('b3'),c('ln'),1);T(p[0],x+9,b+22,15,400,c('tx'));T(p[1],x+17+K.tw(p[0],15,400),b+22,13,600,c('tx'));x+=cw+6})});y+=o.h}})};
V.comp=function(r,ph,typing){D.comp({r:r,ph:d.cut(ph,r-X-200,16)});if(typing)T(d.cut(typing+'님이 입력하고 있어요…',r-X-60,12.5),X+16,H-1.5,12.5,400,c('mu'))};
/* 쓰는 쪽 */
/* 맨 위 창 제목 줄(32)은 잘라 냄(사용자 요청) */
V.page=function(name,draw,msgs){var p={el:'#cap',name:'discord-'+name,css:'#fit{aspect-ratio:auto!important;height:auto!important}',w:W,vw:1920,vh:H-32,top:32,min:H-32,draw:function(){var cv=document.getElementById('vwCv');if(cv)cv.style.maxWidth='100%';V.theme();draw();return H}};
 if(arguments[3])Object.assign(p,arguments[3]);if(msgs){p.scroll='채팅 속도';p.video=function(){return d.steps(V.li('msg').map(function(m){return (m.x||'').length||8}))}}VW.page(p)};
})();
