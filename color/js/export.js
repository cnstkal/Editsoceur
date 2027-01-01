/* 원본 크기 그대로 저장. 원본 파일을 다시 읽어 조각(타일)마다 한 번만 보정한다 → 몇 번을 고쳐도 화질이 쌓여 나빠지지 않는다. */
(function(){
var CM=window.CM,TS=1536,PAD=2;
var rest=function(){return new Promise(function(r){setTimeout(r)})};
function tiles(bmp,k,bm,fn,prog){
  var W=bmp.width,H=bmp.height,g=null,cv,same=!k.fx.length&&!k.hasWb&&!k.hasTone&&!k.color&&!k.hasC&&!k.sharp&&!k.bloom||!k.strength;
  if(!same)try{cv=document.createElement('canvas');g=new CM.GPU(cv);g.recipe(k,bm)}catch(e){g=null}
  var src=document.createElement('canvas'),sx=src.getContext('2d',{willReadFrequently:true}),y=0,x=0,n=0,all=Math.ceil(W/TS)*Math.ceil(H/TS);
  function one(){
    var w=Math.min(TS,W-x),h=Math.min(TS,H-y),x0=Math.max(0,x-PAD),y0=Math.max(0,y-PAD),x1=Math.min(W,x+w+PAD),y1=Math.min(H,y+h+PAD),sw=x1-x0,sh=y1-y0,out;
    src.width=sw;src.height=sh;sx.drawImage(bmp,x0,y0,sw,sh,0,0,sw,sh);var d=sx.getImageData(0,0,sw,sh);
    if(same)out=d;
    else if(g){var gl=g.gl;cv.width=sw;cv.height=sh;g.image(d);g.draw({w:sw,h:sh,x:0,y:0,s:1,out:1,reg:{x:x0,y:y0,W:W,H:H}});
      var b=new Uint8Array(sw*sh*4),o=new ImageData(sw,sh);gl.readPixels(0,0,sw,sh,gl.RGBA,gl.UNSIGNED_BYTE,b);if(gl.isContextLost())throw new Error('GPU 가 멈췄습니다. 다시 눌러 주세요');
      for(var r=0;r<sh;r++)o.data.set(b.subarray((sh-1-r)*sw*4,(sh-r)*sw*4),r*sw*4);out=o}
    else out=CM.processData(d,k,bm,{x:x0,y:y0,W:W,H:H});
    return fn(out,x-x0,y-y0,x,y,w,h);
  }
  function next(){return Promise.resolve(one()).then(function(){prog(++n/all);x+=TS;if(x>=W){x=0;y+=TS}return y<H?rest().then(next):null})}
  return next().then(function(){if(g){var e=g.gl.getExtension('WEBGL_lose_context');if(e)e.loseContext()}});
}
/* 캔버스로 못 만드는 큰 사진은 PNG 를 직접 만든다(줄 단위 압축) */
var CRC=[];for(var i=0;i<256;i++){var c=i;for(var j=0;j<8;j++)c=c&1?0xEDB88320^c>>>1:c>>>1;CRC[i]=c>>>0}
function chunk(t,d){var b=new Uint8Array(12+d.length),v=new DataView(b.buffer),c=0xFFFFFFFF;v.setUint32(0,d.length);for(var i=0;i<4;i++)b[4+i]=t.charCodeAt(i);b.set(d,8);for(i=4;i<8+d.length;i++)c=CRC[(c^b[i])&255]^c>>>8;v.setUint32(8+d.length,(c^0xFFFFFFFF)>>>0);return b}
function bigPng(bmp,k,bm,prog){
  if(!window.CompressionStream)return Promise.reject(new Error('이 브라우저에서는 이렇게 큰 사진을 저장할 수 없습니다'));
  var W=bmp.width,H=bmp.height,z=new CompressionStream('deflate'),w=z.writable.getWriter(),res=new Response(z.readable).arrayBuffer(),band=null,bh=0;
  return tiles(bmp,k,bm,function(d,ox,oy,x,y,tw,th){
    if(!x){band=new Uint8Array((W*4+1)*th);bh=th}
    for(var r=0;r<th;r++)band.set(d.data.subarray(((oy+r)*d.width+ox)*4,((oy+r)*d.width+ox+tw)*4),r*(W*4+1)+1+x*4);
    if(x+tw>=W){/* 줄마다 위 줄과의 차이로 적어 용량을 줄임(Up) */var L=W*4+1;for(r=bh-1;r>0;r--){band[r*L]=2;for(var i=1;i<L;i++)band[r*L+i]-=band[(r-1)*L+i]}return w.write(band)}
  },prog).then(function(){return w.close()}).then(function(){return res}).then(function(a){
    var h=new Uint8Array(13),v=new DataView(h.buffer);v.setUint32(0,W);v.setUint32(4,H);h[8]=8;h[9]=6;
    return new Blob([new Uint8Array([137,80,78,71,13,10,26,10]),chunk('IHDR',h),chunk('sRGB',new Uint8Array(1)),chunk('IDAT',new Uint8Array(a)),chunk('IEND',new Uint8Array(0))],{type:'image/png'})});
}
function fits(W,H){try{var c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d');g.fillStyle='#f00';g.fillRect(W-1,H-1,1,1);return g.getImageData(W-1,H-1,1,1).data[0]===255?c:null}catch(e){return null}}
CM.exportImage=function(file,type,k,small,prog){
  return createImageBitmap(file).then(function(bmp){
    var bm=CM.bloomMap(small,k),c=CM._forceBig?null:fits(bmp.width,bmp.height),p;
    if(!c){if(type==='png')p=bigPng(bmp,k,bm,prog);else p=Promise.reject(new Error('이 기기에서는 이 크기를 JPG 로 만들 수 없습니다. PNG 로 저장해 주세요'))}
    else{var g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);
      p=tiles(bmp,k,bm,function(d,ox,oy,x,y,w,h){g.putImageData(d,x-ox,y-oy,ox,oy,w,h)},prog).then(function(){
        if(type==='jpg'){g.globalCompositeOperation='destination-over';g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height)}
        return new Promise(function(ok,no){c.toBlob(function(b){c.width=c.height=1;b?ok(b):no(new Error('이미지를 만들지 못했습니다'))},type==='jpg'?'image/jpeg':'image/png',1)})})}
    return p.finally(function(){bmp.close&&bmp.close()});
  });
};
})();
