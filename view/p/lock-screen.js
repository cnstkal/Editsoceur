/* 잠금 화면(iOS 15·16): Edit_video home/base.js 의 날짜·시계·손전등·카메라 자리 + 아이폰 배경. iOS 1·7 은 원래 그림 */
(function(){
var d=VW.d,K=d.K,W='#fff';
function mid(s,x,y,z,w,c,max){var t=K.tw(s,z,w);if(max&&t>max)z*=max/t;d.mid(s,x,y,z,w,c)}
VW.page({el:'#cv',name:'iphone-lockscreen',png:'#savePng',top:0,min:852,off:function(){var v=d.v('iVer');return v==='1'||v==='7'},draw:function(){
  var s=393/1080,v16=d.v('iVer')==='16',ink=d.v('iInk')||W,u=d.file('iBg'),col=d.v('iCol'),top=+d.v('iTop')*s;
  if(u)d.img(u,0,0,393,852,0,{z:d.v('iZoom')/100,x:d.v('iX')/100,y:d.v('iY')/100});else if(col&&col.toLowerCase()!=='#8d9aa6')K.rr(0,0,393,852,0,col);else IPMO.wall();
  if(+d.v('iDim'))K.rr(0,0,393,852,0,'rgba(0,0,0,'+d.v('iDim')/100+')');
  if(v16){var a=Math.min(1,d.v('iAlpha')/100+d.v('iBlur')*.0018);mid(d.v('iDate'),196.5,112+top,21,600,ink,360);K.G({a:a},function(){mid(d.v('iTime'),196.5,212+top,108,600,ink,373)})}
  else{mid(d.v('iTime'),196.5,200+top,96,300,ink,373);mid(d.v('iDate'),196.5,240+top,21,400,ink,360)}
  /* 상단바(PH.bar 와 같은 부품) */
  var I=CC.I,c=v16?W:ink,p=+d.v('iBat'),chg=d.c('iChg');K.G({dx:+d.v('iSbX')*s,dy:+d.v('iSbY')*s},function(){
    I.cell(297,32,20,c,{n:+d.v('iSig')});if(+d.v('iWifi'))I.wifi(322,32,18,c,{n:+d.v('iWifi')});
    K.rr(337,26,25,12.5,4.2,null,c,1);K.rr(363,30,1.7,4.5,1,c);if(p>0)K.rr(338.5,27.5,Math.max(3,22*p/100),9.5,3,chg?'#34c759':p<=20?'#ff3b30':c);
    if(chg)d.path('M13 2 4 14h6l-1 8 9-12h-6z',349.5,32,14,{f:W,c:'rgba(0,0,0,.45)',w:2})});
  if(d.c('iBtn'))HM.lockui({d:0,c:0,w:0,b:1});
  if(!v16&&d.v('iSwipe'))mid(d.v('iSwipe'),196.5,815,13,600,ink,230);
  if(d.c('iHome'))K.rr(126,836,141,5,2.5,W);
  return 852}});
})();
