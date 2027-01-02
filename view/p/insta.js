/* 인스타 아래 유리 막대(사용자 캡처를 잰 것). 홈·릴스·DM 목록·검색이 같이 씀. 이어붙인 영상에서는 막대가 제자리에 있고 회색 표시만 미끄러짐(pagefilm.js) */
(function(){var d=VW.d,K=d.K,INK='#0c1014',RED='#eb3238';
var PT={home:'M3.5 10.200 10.600 3.700a2 2 0 0 1 2.800 0l7.100 6.500V19a1.800 1.800 0 0 1-1.800 1.800H15.300v-4.600a3.300 3.300 0 0 0-6.600 0v4.600H5.300A1.800 1.800 0 0 1 3.500 19z',
 reel:'M8.500 2.800h7a4.700 4.700 0 0 1 4.700 4.700v9a4.700 4.700 0 0 1-4.700 4.700h-7a4.700 4.700 0 0 1-4.700-4.700v-9a4.700 4.700 0 0 1 4.700-4.700zM10 9.200v5.600l4.800-2.800z',
 send:'M4.600 3.500h14.800a2 2 0 0 1 1.700 3l-7.600 13a2 2 0 0 1-3.600-.500L8.300 12.600 3.200 6.800a2 2 0 0 1 1.400-3.300zM8.300 12.600l6-3.500',
 find:'M18 10.800a7.200 7.200 0 1 1-14.400 0 7.200 7.200 0 0 1 14.400 0zM20.500 20.500l-4.600-4.600',
 heart:'M12 20.800C6.500 17 2.800 13.700 2.800 9.300A5.200 5.200 0 0 1 8 4c1.800 0 3.200.9 4 2.300C12.800 4.900 14.200 4 16 4a5.200 5.200 0 0 1 5.200 5.300c0 4.400-3.700 7.700-9.200 11.500z',
 cmt:'M20.300 20.600l-4.400-.9a9 9 0 1 1 3.800-3.700z',
 rep:'M4.300 11V8a3 3 0 0 1 3-3h9.200M13.500 1.800 16.700 5l-3.200 3.200M19.700 13v3a3 3 0 0 1-3 3H7.500M10.500 22.200 7.300 19l3.200-3.200',
 save:'M7 2.800h10a2 2 0 0 1 2 2v16.400l-7-6.600-7 6.600V4.800a2 2 0 0 1 2-2z',
 pen:'M11.500 3.500H7.200a4 4 0 0 0-4 4v9.300a4 4 0 0 0 4 4h9.300a4 4 0 0 0 4-4v-4.300M8.600 15.400v-3l8.800-8.800a1.900 1.900 0 0 1 2.700 0l.3.300a1.900 1.900 0 0 1 0 2.700l-8.800 8.800zM15.300 5.800l3 3'};
function ic(n,x,y,s,o){o=o||{};d.path(PT[n],x,y,s,{c:o.c||INK,w:o.w||1.9,f:o.f})}
function face(u,x,y,r){d.av(u,x,y,r);var g=K.c();g.save();g.beginPath();g.arc(x,y,r-.25,0,7);g.lineWidth=.5;g.strokeStyle='rgba(0,0,0,.14)';g.stroke();g.restore()}
var tmp=document.createElement('canvas');
function lp(a,b,k){return a+(b-a)*k}
function col(a,b,k,al){return 'rgba('+a.map(function(v,i){return Math.round(lp(v,b[i],k))}).join(',')+','+al+')'}
function glass(x,y,w,h,dk){var g=K.c(),m=g.getTransform(),sx=m.a*x+m.e,sy=m.d*y+m.f,sw=m.a*w,sh=m.d*h;
  try{tmp.width=28;tmp.height=6;var t=tmp.getContext('2d');t.imageSmoothingQuality='high';t.drawImage(g.canvas,sx,sy,sw,sh,0,0,28,6);K.rr(x,y,w,h,h/2,col([198,199,201],[60,60,64],dk,1));K.clip(x,y,w,h,h/2,function(){g.imageSmoothingEnabled=true;g.drawImage(tmp,.5,.5,27,5,x,y,w,h)})}catch(e){K.rr(x,y,w,h,h/2,col([198,199,201],[60,60,64],dk,1))}
  K.rr(x,y,w,h,h/2,col([150,151,154],[34,34,38],dk,lp(.52,.62,dk)))}
/* at 고른 탭(소수면 옮겨 가는 중), k 스크롤하면 작아진 정도, by 화면 맨 아래, dk 어두움(릴스 1), pr [누르는 탭, 정도] */
function nav(S,at,k,by,dk,pr){dk=Math.max(0,Math.min(1,dk||0));k=Math.max(0,Math.min(1,k));var L=function(a,b){return lp(a,b,k)},w=L(349.6,293.8),h=L(59,49),x=196.5-w/2,y=by-L(81.4,77),p=L(5.3,4),sw=L(75.6,63.5),z=L(1,.9),st=(w-2*p-sw)/4,g=K.c(),C=col([12,16,20],[255,255,255],dk,1),mv=Math.min(1,Math.abs(at-Math.round(at))*2);
  if(dk<.98){/* 그림자는 막대 바깥에만 */g.save();g.globalAlpha*=1-dk;g.shadowColor='rgba(0,0,0,.14)';g.shadowBlur=18*(g.getTransform().a||1);g.shadowOffsetY=4;g.beginPath();g.rect(-10,y-60,420,h+120);g.roundRect?g.roundRect(x,y,w,h,h/2):g.rect(x,y,w,h);g.clip('evenodd');K.rr(x,y,w,h,h/2,'#fff');g.restore()}
  glass(x,y,w,h,dk);
  /* 옮겨 가는 동안 표시가 살짝 길어짐 */
  var PW=sw+6*mv,PX=Math.max(x+2,Math.min(x+w-2-PW,x+p+at*st-3*mv));K.rr(PX,y+p,PW,h-2*p,(h-2*p)/2,col([40,41,44],[255,255,255],dk,lp(.17,.18,dk)));
  K.rr(x+.9,y+.9,w-1.8,h-1.8,h/2-.9,null,'rgba(255,255,255,'+lp(.75,.2,dk)+')',1);K.rr(x,y,w,h,h/2,null,'rgba(0,0,0,.45)',.5);
  /* 아이콘은 표시가 거의 다 갔을 때 채워짐(사용자가 준 영상의 대표 장면) */
  var to=pr?pr[0]:at,fr=pr?pr[2]:-1,ch=pr?Math.max(0,Math.min(1,((at-fr)/(to-fr)-.75)/.2)):1;
  for(var i=0;i<5;i++)(function(i){var X=x+p+sw/2+i*st,Y=y+h/2,on=i===to?ch:i===fr?1-ch:0,s=pr&&pr[0]===i?1-.16*pr[1]:1;
    K.G({s:s,x:X,y:Y},function(){
    if(i===4){face(S.me,X,Y,12*z);if(on>0)K.G({a:on},function(){K.cir(X,Y,14.300*z,null,C,1.500)});return}
    if(i===3){ic('find',X,Y,29*z,{c:C,w:lp(1.9,2.7,on)});return}
    var n=['home','reel','send'][i],yy=i===0?Y-.5:i===2?Y+1:Y,q=[31,28.500,27][i]*z;ic(n,X,yy,q,{c:C});
    if(on>0)K.G({a:on},function(){if(i===1){d.path(PT.reel.split('M10')[0],X,yy,q,{c:C,f:C,w:1.9});d.path('M10 9.200v5.600l4.800-2.800z',X,yy,q,{f:dk>.5?'#111':'#fff'})}else ic(n,X,yy,q,{c:C,f:C});if(i===2)d.path('M8.300 12.600l6-3.500',X,yy,q,{c:dk>.5?'#333':'#c0c0c2',w:2})});
    if(i===2&&+S.bd>0&&on<1)K.G({a:1-on},function(){var t=String(S.bd),bw=Math.max(17.5,K.tw(t,12,600)+10)*z;K.rr(X+10*z-bw/2,Y-.7*z,bw,17.5*z,8.75*z,RED);d.mid(t,X+10*z,Y+12.3*z,12*z,600,'#fff')})})})(i)}
window.IGN={ic:ic,face:face,nav:nav,
 /* 화면이 막대를 그리는 곳. 이어붙이는 중(VW.bare)이면 안 그리고 상태만 알려 줌 */
 put:function(S,at,k,by,dk){VW.navk=Math.max(0,Math.min(1,k));if(!VW.bare)nav(S,at,k,by,dk)},
 mix:function(S){var m=VW.mix,h=VW.d.VH||808;K.c().drawImage(m.src,0,44,393,h);nav(S,m.at,m.k,44+h,m.dk,m.pr);return 852}}})();
