/* GPU 엔진(WebGL2). 화면 미리보기와 원본 크기 저장이 같은 셰이더를 쓴다. 식은 engine.js 와 같다. */
(function(){
var CM=window.CM,N=CM.N;
var VS='#version 300 es\nin vec2 p;out vec2 q;void main(){q=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
var FS=`#version 300 es
precision highp float;precision highp int;
in vec2 q;out vec4 O;
uniform sampler2D I,T,B;uniform vec2 sz,view,org;uniform vec4 reg;uniform float scl,split,sharp,bloom,sat,strength;
uniform int flags,nfx;uniform ivec4 ft[16];uniform vec3 fv[16];uniform vec4 fc[16];uniform vec3 band[8];uniform vec3 bg;uniform int nearest;
const float C0[9]=float[9](0.,30.,60.,120.,180.,240.,280.,320.,360.);
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
vec4 look(int y,float x){x=clamp(x,0.,1.)*${N-1}.;int i=min(${N-2},int(x));return mix(texelFetch(T,ivec2(i,y),0),texelFetch(T,ivec2(i+1,y),0),x-float(i));}
vec3 dec(vec3 x){return mix(x/12.92,pow((max(x,0.)+.055)/1.055,vec3(2.4)),step(.04045,x));}
vec3 enc(vec3 x){return mix(x*12.92,1.055*pow(max(x,1e-9),vec3(1./2.4))-.055,step(.0031308,x));}
float cb(float x){return sign(x)*pow(abs(x),1./3.);}
vec3 toLab(vec3 c){c=dec(c);float l=cb(dot(c,vec3(.4122214708,.5363325363,.0514459929))),m=cb(dot(c,vec3(.2119034982,.6806995451,.1073969566))),s=cb(dot(c,vec3(.0883024619,.2817188376,.6299787005)));
 return vec3(.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s);}
vec3 fromLab(vec3 x){float l=x.x+.3963377774*x.y+.2158037573*x.z,m=x.x-.1055613458*x.y-.0638541728*x.z,s=x.x-.0894841775*x.y-1.291485548*x.z;l=l*l*l;m=m*m*m;s=s*s*s;
 vec3 c=vec3(4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s);
 float y=clamp(x.x*x.x*x.x,0.,1.),hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b)),t=1.;
 if(hi>1.)t=min(t,(1.-y)/max(hi-y,1e-6));if(lo<0.)t=min(t,y/max(y-lo,1e-6));return enc(clamp(y+(c-y)*t,0.,1.));}
float hue(vec3 c){float x=max(c.r,max(c.g,c.b)),d=x-min(c.r,min(c.g,c.b));if(d<1e-6)return 0.;
 float h=x==c.r?(c.g-c.b)/d:x==c.g?(c.b-c.r)/d+2.:(c.r-c.g)/d+4.;return mod(h+6.,6.)*60.;}
vec3 hsl(float h,float s,float l){float c=(1.-abs(2.*l-1.))*s,x=h/60.;return (clamp(vec3(abs(x-3.)-1.,2.-abs(x-2.),2.-abs(x-4.)),0.,1.)-.5)*c+l;}
float hard(float b,float s){return s<=.5?2.*b*s:1.-2.*(1.-b)*(1.-s);}
float ch(int m,float b,float s){
 if(m==1)return b*s;if(m==2)return b+s-b*s;if(m==3)return hard(s,b);
 if(m==4)return s<=.5?b-(1.-2.*s)*b*(1.-b):b+(2.*s-1.)*((b<=.25?((16.*b-12.)*b+4.)*b:sqrt(b))-b);
 if(m==5)return hard(b,s);if(m==6)return b<=0.?0.:min(1.,b/max(1.-s,1e-6));if(m==7)return b>=1.?1.:1.-min(1.,(1.-b)/max(s,1e-6));
 if(m==8)return min(1.,b+s);if(m==9)return max(b,s);if(m==10)return min(b,s);if(m==13)return s<=.5?min(b,2.*s):max(b,2.*s-1.);if(m==15)return abs(b-s);return s;}
vec3 blend(int m,vec3 b,vec4 c){vec3 s=c.rgb;float lb=lum(b);
 if(m==11||m==12){if((m==11)==(lb>=lum(s)))s=b;}
 else if(m==14||m>15){
  if(m==18){lb=lum(s);s=b;}
  else if(m>15){vec3 A=m==16?s:b,D=m==16?b:s;float mn=min(A.r,min(A.g,A.b)),sp=max(A.r,max(A.g,A.b))-mn,sd=max(D.r,max(D.g,D.b))-min(D.r,min(D.g,D.b));s=(A-mn)*(sp<1e-6?0.:sd/sp);}
  s+=lb-lum(s);float n=min(s.r,min(s.g,s.b)),h=max(s.r,max(s.g,s.b)),t=1.;if(n<0.)t=min(t,lb/max(lb-n,1e-6));if(h>1.)t=min(t,(1.-lb)/max(h-lb,1e-6));s=lb+(s-lb)*t;}
 else s=vec3(ch(m,b.r,s.r),ch(m,b.g,s.g),ch(m,b.b,s.b));
 return mix(b,s,c.a);}
float rnd(ivec2 p,int s){uint h=uint(p.x)*374761393u+uint(p.y)*668265263u+uint(s)*1442695041u;h=(h^(h>>13))*1274126177u;h^=h>>16;return float(h&65535u)/65535.;}
vec3 grade(vec3 c,vec2 pos){
 float gs=max(1.,floor(max(reg.z,reg.w)/1800.+.5));ivec2 np=ivec2((reg.xy+pos)/gs);float na=clamp(max(reg.z,reg.w)/1600.,.25,1.)*min(1.,gs*scl);
 vec3 c0=c;
 for(int i=0;i<nfx;i++){int t=ft[i].x;vec3 v=fv[i];
  if(t==0)c=clamp(c*v,0.,1.);
  else if(t==1)c=clamp((mix(vec3(0.),pow(max(c,1e-9),vec3(v.x)),step(1e-9,c))-.5)*v.y+.5,0.,1.);
  else if(t==2){float X=max(c.r,max(c.g,c.b)),M=min(c.r,min(c.g,c.b)),l=(X+M)/2.,s=X-M<1e-6?0.:(X-M)/max(1e-6,1.-abs(2.*l-1.)),h=mod(hue(c)+v.x+720.,360.);
   s=clamp(s*v.y,0.,1.);l=v.z>0.?l+(1.-l)*v.z:l*(1.+v.z);c=hsl(h,s,l);}
  else if(t==3)c=blend(ft[i].y,c,fc[i]);
  else if(t==5){if(rnd(np,i*8+7)<v.y){vec3 n=v.z>0.?vec3(rnd(np,i*8),rnd(np,i*8+1),rnd(np,i*8+2)):vec3(rnd(np,i*8));c=clamp(c+(n*2.-1.)*v.x*na,0.,1.);}}
  else c=mix(c,vec3(lum(c0)),fc[i].a);}
 if((flags&1)!=0)c=vec3(look(0,c.r).r,look(0,c.g).g,look(0,c.b).b);
 if((flags&2)!=0){float h=max(c.r,max(c.g,c.b)),l=min(c.r,min(c.g,c.b)),H=look(0,h).a,W=look(0,l).a;c=W+(c-l)*(h-l<1e-5?0.:(H-W)/(h-l));}
 if((flags&4)!=0){float hu=hue(c);int i=0;for(int j=1;j<8;j++)if(hu>=C0[j])i=j;float t=(hu-C0[i])/(C0[i+1]-C0[i]);t=t*t*(3.-2.*t);
  vec3 x=toLab(c);float C=length(x.yz);vec3 d=mix(band[i],band[(i+1)%8],t)*smoothstep(.008,.05,C);
  float sc=max(0.,1.+d.y)*(sat<0.?1.+sat:1.+sat*(1.-.5*min(1.,C/.25))),a=d.x*.6108652,cs=cos(a)*sc,sn=sin(a)*sc;
  c=fromLab(vec3(clamp(x.x*(1.+.35*d.z),0.,1.),x.y*cs-x.z*sn,x.y*sn+x.z*cs));}
 if((flags&8)!=0)c=vec3(look(1,c.r).r,look(1,c.g).g,look(1,c.b).b);
 return c;}
void main(){
 vec2 f=vec2(gl_FragCoord.x,view.y-gl_FragCoord.y)-org,p=f/scl; /* 사진 위의 자리(픽셀) */
 if(p.x<0.||p.y<0.||p.x>=sz.x||p.y>=sz.y){O=vec4(bg,1.);return;}
 vec2 u=p/sz,ts=vec2(textureSize(I,0));
 vec4 s=nearest==1?texelFetch(I,ivec2(p/sz*ts),0):texture(I,u);
 vec3 c=s.rgb;
 if(split<0.||f.x+org.x>=split){
  if((flags&16)==0){
   c=grade(s.rgb,p);
   if(sharp>0.){vec2 e=max(vec2(1.),1./vec2(scl))/sz;float d=lum(s.rgb)-(lum(texture(I,u+vec2(e.x,0.)).rgb)+lum(texture(I,u-vec2(e.x,0.)).rgb)+lum(texture(I,u+vec2(0.,e.y)).rgb)+lum(texture(I,u-vec2(0.,e.y)).rgb))/4.;c=clamp(c+clamp(d*sharp*1.6,-.1,.1),0.,1.);}
   if(bloom>0.)c=1.-(1.-c)*(1.-texture(B,(reg.xy+p)/reg.zw).rgb*bloom);
   c=mix(s.rgb,c,strength);}}
 O=(flags&32)!=0?vec4(c,s.a):vec4(mix(bg,c,s.a),1.);}
`;
function GPU(cv){
  var gl=this.gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:false,antialias:false,preserveDrawingBuffer:true});
  if(!gl)throw new Error('WebGL2 없음');
  this.cv=cv;
  function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x}
  var p=this.p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
  gl.useProgram(p);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  this.u={};var n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var nm=gl.getActiveUniform(p,i).name.replace('[0]','');this.u[nm]=gl.getUniformLocation(p,nm)}
  this.t=[0,1,2].map(function(){return gl.createTexture()});
  gl.uniform1i(this.u.I,0);gl.uniform1i(this.u.T,1);gl.uniform1i(this.u.B,2);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  this.max=gl.getParameter(gl.MAX_TEXTURE_SIZE);this.bloomOn=false;
}
function par(gl,mi,ma){gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mi);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,ma);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
GPU.prototype.image=function(src,mip){var gl=this.gl;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.t[0]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,src);if(mip)gl.generateMipmap(gl.TEXTURE_2D);par(gl,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR,gl.LINEAR);if(gl.getError())throw new Error('사진이 너무 커서 GPU 에 올리지 못했습니다')};
GPU.prototype.recipe=function(k,bm,id){
  var gl=this.gl,u=this.u,t=new Float32Array(N*8);t.set(k.A);t.set(k.C,N*4);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,this.t[1]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,N,2,0,gl.RGBA,gl.FLOAT,t);par(gl,gl.NEAREST,gl.NEAREST);
  gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,this.t[2]);
  if(bm)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,bm.w,bm.h,0,gl.RGBA,gl.FLOAT,bm.d);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));par(gl,gl.LINEAR,gl.LINEAR);
  this.flags=(k.hasWb?1:0)|(k.hasTone?2:0)|(k.color?4:0)|(k.hasC?8:0)|(id?16:0);
  gl.uniform1i(u.nfx,k.fx.length);
  k.fx.forEach(function(f,i){gl.uniform4i(gl.getUniformLocation(this.p,'ft['+i+']'),f.t,f.t===3?f.v[0]:0,0,0);gl.uniform3fv(gl.getUniformLocation(this.p,'fv['+i+']'),f.v);gl.uniform4fv(gl.getUniformLocation(this.p,'fc['+i+']'),f.c)},this);
  gl.uniform3fv(u.band,k.bands);gl.uniform1f(u.sat,k.sat);gl.uniform1f(u.sharp,k.sharp);gl.uniform1f(u.bloom,bm?k.bloom:0);gl.uniform1f(u.strength,k.strength);
};
/* o: {w,h 사진 크기, x,y,s 화면 자리·배율, split, clip:[x,y,w,h], orig, bg, reg, out} */
GPU.prototype.draw=function(o){
  var gl=this.gl,u=this.u,c=o.clip||[0,0,this.cv.width,this.cv.height];
  gl.viewport(0,0,this.cv.width,this.cv.height);gl.enable(gl.SCISSOR_TEST);gl.scissor(c[0],this.cv.height-c[1]-c[3],c[2],c[3]);
  gl.uniform2f(u.sz,o.w,o.h);gl.uniform2f(u.view,this.cv.width,this.cv.height);gl.uniform2f(u.org,o.x,o.y);gl.uniform1f(u.scl,o.s);gl.uniform1f(u.split,o.split==null?-1:o.split);
  var r=o.reg||{x:0,y:0,W:o.w,H:o.h};gl.uniform4f(u.reg,r.x,r.y,r.W,r.H);
  gl.uniform1i(u.flags,(o.orig?16:this.flags)|(o.out?32:0));gl.uniform1i(u.nearest,o.out||o.s>=4?1:0);gl.uniform3fv(u.bg,o.bg||[.9,.9,.9]);
  gl.drawArrays(gl.TRIANGLES,0,3);
};
CM.GPU=GPU;
})();
