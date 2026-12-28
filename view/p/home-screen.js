/* 홈 화면: Edit_video 아이폰(iphone/m.js) 배경·아이콘 자리·Dock·검색 알약 */
(function(){
var d=VW.d,K=d.K,W='#fff';
function light(c){var m=/(\d+),\s*(\d+),\s*(\d+)/.exec(c);return m&&(m[1]*299+m[2]*587+m[3]*114)/1000>150}
function tile(e,x,y,s){if(!e)return;var img=e.querySelector('img');
  if(img)d.img(img.src,x-s/2,y-s/2,s,s,s*.24);
  else{var bg=e.style.background||'#999';K.rr(x-s/2,y-s/2,s,s,s*.24,e.style.backgroundColor||bg);d.mid(e.textContent,x,y+s*.17,s*.46,600,light(e.style.backgroundColor)?'#222':W)}}
function cell(c,x,y){var f=c.querySelector('.fd'),b=c.querySelector('.bd'),s=62.5;
  if(f){K.rr(x-s/2,y-s/2,s,s,s*.24,'rgba(255,255,255,.28)');[].slice.call(f.children,0,9).forEach(function(k,i){tile(k,x+(i%3-1)*17,y+(Math.floor(i/3)-1)*17,14)})}
  else tile(c.querySelector('.ico .ic'),x,y,s);
  if(b){var t=b.textContent,w=Math.max(23,K.tw(t,14,600)+12);K.rr(x+s/2+8-w,y-s/2-8,w,23,11.5,'#ff3b30');d.mid(t,x+s/2+8-w/2,y-s/2+8.5,14,600,W)}}
VW.page({el:'#phone',name:'homescreen',png:'#savePng',draw:function(){
  var wall=d.q('#phone').style.backgroundImage,m=/url\(["']?(.*?)["']?\)/.exec(wall||''),apps=d.all('#grid .cell'),dock=d.all('#dock .cell');
  if(m)d.img(m[1],0,0,393,852,0);else IPMO.wall();
  apps.forEach(function(c,i){var x=60+(i%4)*91,y=116+(i>>2)*98.6;cell(c,x,y);var l=c.querySelector('.lb');if(l)d.mid(d.cut(l.textContent,86,12.5,500),x,y+48,12.5,500,W)});
  K.rr(168,684,57,30,15,'rgba(255,255,255,.17)');IPMO.gl('search',182,699,11,W,2.6);d.mid('검색',203,703.5,12.5,600,W);
  K.rr(16,734,361,102,43,'rgba(255,255,255,.15)','rgba(255,255,255,.36)',1);
  dock.forEach(function(c,i){cell(c,196.5+(i-(dock.length-1)/2)*86.5,785)});
  return 852}});
})();
