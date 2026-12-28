/* 스토리 목록: Edit_video 'ig-story-make' 의 '스토리에 추가' 화면(카메라·텍스트·음악 + 최근 항목 3칸 격자) */
(function(){
var d=VW.d,K=d.K;
VW.page({el:'#snap',name:'instagram-story-list',png:'#save',draw:function(){
  var cells=d.all('#grid .c'),w=(393-4)/3,h=176,B=Math.max(852,252+Math.ceil(cells.length/3)*(h+2)+10);
  K.rr(-2,-2,397,B+4,0,'#fff');
  IG.q('x',30,84,26);d.mid('스토리에 추가',196.5,90,17,700,'#111');
  [['cam','카메라'],['aa','텍스트'],['mus','음악']].forEach(function(e,i){K.rr(12+i*124,118,120,84,14,IG.fil());IG.q(e[0],72+i*124,150,26);d.mid(e[1],72+i*124,187,13,600,'#111')});
  K.txt('최근 항목',14,236,16,600,'#111');
  cells.forEach(function(c,i){var x=(i%3)*(w+2),y=252+Math.floor(i/3)*(h+2),bd=c.querySelector('.bd');
    d.img(d.src(c,'img'),x,y,w,h,0);
    if(bd){K.rr(x+7,y+7,34,38,8,'#10142a');d.mid(d.g(bd,'b'),x+24,y+27,16,700,'#fff');d.mid(d.g(bd,'small'),x+24,y+39,8,400,'#fff')}});
  return B}});
})();
