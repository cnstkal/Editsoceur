/* 인스타 프로필 */
(function(){var d=VW.d,I=IG,K=d.K;
/* 영상(9:16): 위 머리는 그대로, 아래로 스크롤. 사진 탭은 머리 아래에 붙음 */
var VH=(VW.d.VH||393*16/9),end=0,tabY=0;
VW.page({el:'#prof',name:'instagram-profile',scroll:true,vw:1080,vh:VH,video:function(){return d.scroll(end-(44+VH))},draw:function(){I.bg();var ink=PH.ink(),u=d.t('#vUn'),an=d.anim,off=an?an.off:0;
 function tabs(y){['grid','reel','rep','tag'].forEach(function(e,i){I.q(e,49+i*98.25,y+22,24,i?I.sb():ink)});K.rr(16,y+43,66,2,1,ink)}
 function head(){I.ib('back',28,82,26);K.txt(u,54,89,20,700,ink);if(d.shown('#vBadge'))I.vb(54+K.tw(u,20,700)+16,82.5,17);I.ib('bell',319,82,26);I.ib('more',363,82,26)}
 function body(){
 d.av(d.u('#vAv'),62,168,42);K.txt(d.t('#vNm'),124,146,15.5,600,ink);[['#vPo','게시물'],['#vFr','팔로워'],['#vFg','팔로잉']].forEach(function(e,i){K.txt(d.t(e[0]),124+i*88,177,16.5,700,ink);K.txt(e[1],124+i*88,195,13.5,400,ink)});
 var y=236,bio=d.q('#vBio').textContent;if(bio.trim())y=d.para(d.tags(bio,'#00376b'),20,y,353,14.5,19,ink);
 if(d.shown('#vMutBox')){var n=d.all('#vMav > *').length||3,j;for(j=n-1;j>=0;j--){K.cir(32+j*16,y+11,14.5,'#fff');d.av(d.u('#vMav > :nth-child('+(j+1)+')'),32+j*16,y+11,12.5)}var x=32+(n-1)*16+24,L=[].map.call(d.q('#vMut').childNodes,function(c){return[c.textContent,{w:c.nodeType===3?400:600}]}),ln=d.lines(L,373-x,13);d.para(L,x,y+(ln>1?8:16),373-x,13,18,ink);y+=Math.max(34,ln*18+12)}
 y-=2;if(d.shown('#btns')){var f=d.t('#vF1'),on=f!=='팔로잉';I.btn(16,y,152,36,f,on?{bg:'#4a5df9',c:'#fff'}:{});if(!on)I.q('down',92+K.tw(f,15,600)/2+11,y+18,11,ink,{w:3});I.btn(176,y,152,36,'메시지',{});I.btn(336,y,41,36,'',{ic:'uadd',iz:19});y+=46}
 tabY=y;tabs(y);y+=47;
 var c=d.all('#grid > *'),w=(393-4)/3,r=c[0]&&c[0].offsetWidth?c[0].offsetHeight/c[0].offsetWidth:4/3,h=w*r;c.forEach(function(e,i){var X=(i%3)*(w+2),Y=y+Math.floor(i/3)*(h+2);d.img(d.u(e),X,Y,w,h);var s=e.querySelectorAll('svg');if(s.length)I.q(/reel|vid/.test(e.className+e.innerHTML)?'reel':'pin',X+w-15,Y+15,16,'#fff',{w:2.3})});
 return y+Math.ceil(c.length/3)*(h+2)}
 var bottom;if(off){K.G({dy:-off},function(){bottom=body()});K.rr(0,44,393,68,0,I.bgc());if(tabY-off<112){K.rr(0,112,393,47,0,I.bgc());tabs(112)}}else bottom=body();head();if(!an)end=bottom;return an?44+VH:bottom}})})();
