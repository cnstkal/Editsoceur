/* 공용 애니메이션: 긴 화면은 스크롤, 그 외에는 타이핑. 미리보기 후 MP4 저장 */
(function(){
  var side=document.querySelector('.ps-side'),frame=document.querySelector('.ps-stage .ps-frame')||document.querySelector('.ps-stage');
  if(!side||!frame)return;
  var FPS=30,CDN='https://cdn.jsdelivr.net/npm/';
  function load(src){return new Promise(function(ok,no){var s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=function(){s.remove();no(new Error('load'))};document.head.appendChild(s)})}
  function target(){var e=frame;while(e.children.length===1&&e.firstElementChild.offsetHeight)e=e.firstElementChild;return e}
  function chars(root){
    var A=root.getBoundingClientRect(),out=[],w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n,r=document.createRange();
    while((n=w.nextNode())){
      var p=n.parentElement,cs=getComputedStyle(p);
      if(cs.visibility==='hidden'||p.closest('script,style,svg,select,[hidden]'))continue;
      for(var i=0;i<n.length;){
        var len=n.data.codePointAt(i)>0xffff?2:1;r.setStart(n,i);r.setEnd(n,Math.min(n.length,i+len));i+=len;
        var b=r.getBoundingClientRect();
        if(b.width&&b.height&&b.bottom>A.top&&b.top<A.bottom)out.push([b.left-A.left,b.top-A.top,b.width,b.height]);
      }
    }
    return {list:out,w:A.width,h:A.height};
  }
  function shot(el,hide){
    var st;
    if(hide){el.setAttribute('data-anim-hide','');st=document.createElement('style');st.textContent='[data-anim-hide],[data-anim-hide] *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important;transition:none!important}';document.head.appendChild(st)}
    var done=function(){if(st){st.remove();el.removeAttribute('data-anim-hide')}};
    return html2canvas(el,{scale:Math.min(4,1080/el.offsetWidth),useCORS:true,backgroundColor:'#fff'}).then(function(c){done();return c},function(e){done();throw e});
  }
  // 하단 티커 전용: 나머지 화면은 그대로 두고, data-anim="ticker" 안의 글자만 왼쪽으로 끊김 없이 흘러감(한 바퀴가 이어지게)
  // 화면 맞춤용 transform(확대·이동)이 걸려 있으면 캡처가 어긋나서 글자가 겹쳐 보임 → 찍는 동안만 풀어줌
  function flatten(el){
    var list=[];
    for(var e=el;e&&e!==document.body;e=e.parentElement){var t=e.style.transform;if(t&&t!=='none'){list.push([e,t]);e.style.transform='none'}}
    return function(){list.forEach(function(p){p[0].style.transform=p[1]})};
  }
  function tickerPrep(el,tk,full,restore){
    var dv=tk.firstElementChild,prev=dv.style.color,W=full.width&~1,H=full.height&~1,s=full.width/el.offsetWidth;
    dv.style.color='transparent';
    return shot(el).then(function(base){
      dv.style.color=prev;
      var er=el.getBoundingClientRect(),k0=er.width/el.offsetWidth;
      var rel=function(r){return {x:(r.left-er.left)/k0*s,y:(r.top-er.top)/k0*s,w:r.width/k0*s,h:r.height/k0*s}};
      var box=rel(dv.getBoundingClientRect()),cs=getComputedStyle(dv),fs=parseFloat(cs.fontSize)/k0*s;
      var font=cs.fontWeight+' '+fs+'px '+cs.fontFamily,text=dv.textContent.replace(/\s+/g,' ').trim();
      var m=document.createElement('canvas').getContext('2d');m.font=font;
      var L=m.measureText(text).width+fs*3,speed=W*0.2,total=L/speed;   // 한 바퀴 = 영상 길이 → 반복 지점이 이어짐
      var cv=document.createElement('canvas');cv.width=W;cv.height=H;var x=cv.getContext('2d');
      restore();
      return {cv:cv,total:total,draw:function(t){
        x.drawImage(base,0,0,W,H);
        x.save();x.beginPath();x.rect(box.x,box.y,box.w,box.h);x.clip();
        x.font=font;x.fillStyle=cs.color;x.textBaseline='middle';
        var off=(t*speed)%L,y=box.y+box.h/2;
        for(var k=-1;k<=1;k++)x.fillText(text,box.x-off+k*L,y);
        x.restore();
      }};
    },function(e){dv.style.color=prev;restore();throw e});
  }
  function prepare(){
    var el=target(),tk=el.querySelector('[data-anim="ticker"]');if(tk&&!tk.offsetParent)tk=null;var rs=tk?flatten(el):null;
    return (window.html2canvas?Promise.resolve():load(CDN+'html2canvas@1.4.1/dist/html2canvas.min.js'))
    .then(function(){return document.fonts.ready}).then(function(){return shot(el)}).then(null,function(e){if(rs)rs();throw e}).then(function(full){
      if(tk)return tickerPrep(el,tk,full,rs);
      var cv=document.createElement('canvas'),x=cv.getContext('2d'),W=full.width&~1,view=Math.round(W*19.5/9)&~1;
      if(full.height>view*1.15){
        var max=full.height-view,total=Math.max(4,max/(W*0.45))+2;cv.width=W;cv.height=view;
        return {cv:cv,total:total,draw:function(t){var k=Math.min(1,Math.max(0,(t-1)/(total-2)));k=k*k*(3-2*k);x.drawImage(full,0,max*k,W,view,0,0,W,view)}};
      }
      var c=chars(el),s=full.width/c.w;
      return shot(el,true).then(function(base){
        var n=c.list.length,speed=Math.max(14,n/9),total=n/speed+2;cv.width=W;cv.height=full.height&~1;
        return {cv:cv,total:total,draw:function(t){
          x.drawImage(base,0,0);
          var m=Math.max(0,Math.min(n,Math.floor((t-0.5)*speed)));
          for(var i=0;i<m;i++){var b=c.list[i],l=Math.floor(b[0]*s),u=Math.floor(b[1]*s),w=Math.ceil(b[2]*s)+1,h=Math.ceil(b[3]*s)+1;x.drawImage(full,l,u,w,h,l,u,w,h)}
          if(t>total-1)x.drawImage(full,0,0);
        }};
      });
    });
  }
  function save(a,info){
    if(!window.VideoEncoder)return Promise.reject(new Error('unsupported'));
    return (window.Mp4Muxer?Promise.resolve():load(CDN+'mp4-muxer@5.1.5/build/mp4-muxer.min.js')).then(function(){
      var W=a.cv.width,H=a.cv.height,mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H},fastStart:'in-memory'}),err;
      var enc=new VideoEncoder({output:function(c,m){mux.addVideoChunk(c,m)},error:function(e){err=e}});
      enc.configure({codec:'avc1.640033',width:W,height:H,bitrate:10000000,framerate:FPS});
      var n=Math.ceil(a.total*FPS),i=0;
      return new Promise(function(ok,no){(function step(){try{
        if(err)throw err;
        while(i<n&&enc.encodeQueueSize<8){a.draw(i/FPS);var f=new VideoFrame(a.cv,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});enc.encode(f,{keyFrame:i%60===0});f.close();i++}
        info(Math.round(i/n*100)+'%');
        if(i<n)return setTimeout(step,0);
        enc.flush().then(function(){enc.close();mux.finalize();ok(new Blob([mux.target.buffer],{type:'video/mp4'}))}).catch(no);
      }catch(e){no(e)}})()});
    });
  }
  function open(a){
    var box=document.createElement('div');box.style.cssText='position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.86);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px';
    box.innerHTML='<div style="color:#fff;font-size:13px;min-height:18px" aria-live="polite"></div><div style="display:flex;gap:8px"></div>';
    var info=box.firstChild,bar=box.lastChild,raf,t0,busy=false;
    a.cv.style.cssText='max-width:100%;max-height:calc(100vh - 140px);border-radius:12px';box.insertBefore(a.cv,info);
    function play(){cancelAnimationFrame(raf);t0=null;raf=requestAnimationFrame(function f(now){if(t0===null)t0=now;var t=(now-t0)/1000;a.draw(Math.min(t,a.total));if(t<a.total)raf=requestAnimationFrame(f)})}
    function btn(label,bg,fn){var b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='height:44px;padding:0 20px;border:0;border-radius:12px;font:700 14px Pretendard,sans-serif;cursor:pointer;color:'+(bg==='#fff'?'#222':'#fff')+';background:'+bg;b.onclick=fn;bar.appendChild(b)}
    btn('닫기','#fff',function(){cancelAnimationFrame(raf);box.remove()});
    btn('다시 보기','#fff',function(){if(!busy)play()});
    btn('MP4 저장','#e8457a',function(){
      if(busy)return;busy=true;cancelAnimationFrame(raf);
      save(a,function(p){info.textContent='저장 중 '+p}).then(function(blob){var l=document.createElement('a');l.href=URL.createObjectURL(blob);l.download='animation.mp4';l.click();info.textContent='저장했어요'},
        function(){info.textContent='이 브라우저에서는 영상 저장을 지원하지 않아요'}).then(function(){busy=false});
    });
    document.body.appendChild(box);play();
  }
  var b=document.createElement('button');b.type='button';b.id='anim';b.textContent='애니메이션 모드';
  b.style.cssText='display:block;width:100%;height:46px;flex:none;margin:12px 0 0;border:0;border-radius:14px;font-size:15px;font-weight:700;cursor:pointer';
  b.onclick=function(){b.disabled=true;b.textContent='준비 중…';prepare().then(open,function(){alert('애니메이션을 만들지 못했어요')}).then(function(){b.disabled=false;b.textContent='애니메이션 모드'})};
  var acts=side.querySelector('.ps-acts,.actions');
  if(acts)acts.parentNode.insertBefore(b,acts);else side.appendChild(b);
})();
