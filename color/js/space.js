/* 색 공간 변환: sRGB ↔ 선형 RGB ↔ OKLab, HSV 색상각, HSL. 값은 모두 0~1 */
(function(){
var CM=window.CM=window.CM||{};
CM.clamp=function(x,a,b){return x<a?a:x>b?b:x};
var dec=CM.dec=function(x){return x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)};
var enc=CM.enc=function(x){return x<=.0031308?x*12.92:1.055*Math.pow(x,1/2.4)-.055};
CM.luma=function(r,g,b){return .3*r+.59*g+.11*b};
CM.toLab=function(r,g,b,o){
  r=dec(r);g=dec(g);b=dec(b);
  var l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
  o[0]=.2104542553*l+.793617785*m-.0040720468*s;o[1]=1.9779984951*l-2.428592205*m+.4505937099*s;o[2]=.0259040371*l+.7827717662*m-.808675766*s;return o;
};
/* 색 영역을 벗어난 값은 색을 밀어 깎지 않고 같은 밝기의 회색 쪽으로 당김 */
CM.fromLab=function(L,a,b,o){
  var l=L+.3963377774*a+.2158037573*b,m=L-.1055613458*a-.0638541728*b,s=L-.0894841775*a-1.291485548*b;l=l*l*l;m=m*m*m;s=s*s*s;
  var R=4.0767416621*l-3.3077115913*m+.2309699292*s,G=-1.2684380046*l+2.6097574011*m-.3413193965*s,B=-.0041960863*l-.7034186147*m+1.707614701*s,
    y=CM.clamp(L*L*L,0,1),hi=Math.max(R,G,B),lo=Math.min(R,G,B),t=1;
  if(hi>1)t=Math.min(t,(1-y)/Math.max(hi-y,1e-6));if(lo<0)t=Math.min(t,y/Math.max(y-lo,1e-6));
  o[0]=enc(CM.clamp(y+(R-y)*t,0,1));o[1]=enc(CM.clamp(y+(G-y)*t,0,1));o[2]=enc(CM.clamp(y+(B-y)*t,0,1));return o;
};
CM.hue=function(r,g,b){
  var x=Math.max(r,g,b),d=x-Math.min(r,g,b);if(d<1e-6)return 0;
  var h=x===r?(g-b)/d:x===g?(b-r)/d+2:(r-g)/d+4;return ((h+6)%6)*60;
};
CM.hsl2rgb=function(h,s,l,o){
  var c=(1-Math.abs(2*l-1))*s,x=h/60;
  o[0]=(CM.clamp(Math.abs(x-3)-1,0,1)-.5)*c+l;o[1]=(CM.clamp(2-Math.abs(x-2),0,1)-.5)*c+l;o[2]=(CM.clamp(2-Math.abs(x-4),0,1)-.5)*c+l;return o;
};
CM.hex=function(r,g,b){return '#'+[r,g,b].map(function(v){return ('0'+Math.round(CM.clamp(v,0,1)*255).toString(16)).slice(-2)}).join('')};
CM.unhex=function(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)/255})};
})();
