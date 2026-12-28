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
  // CSS zoom(예: 이름표 크기 %)은 html2canvas가 글자 크기만 안 줄여서 글자가 뭉개짐 → 복제본에서 zoom을 풀고 크기값에 직접 곱해줌
  function fixZoom(orig,clone){
    var o=[orig].concat([].slice.call(orig.querySelectorAll('*'))),c=[clone].concat([].slice.call(clone.querySelectorAll('*')));
    var P=['fontSize','paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginRight','marginBottom','marginLeft','columnGap','rowGap','borderTopLeftRadius','borderTopRightRadius','borderBottomLeftRadius','borderBottomRightRadius','lineHeight','letterSpacing'];
    o.forEach(function(e,i){
      var z=parseFloat(getComputedStyle(e).zoom);if(!z||isNaN(z)||z===1)return;
      c[i].style.zoom='1';
      o.forEach(function(d,j){
        if(!e.contains(d))return;var cs=getComputedStyle(d);
        P.forEach(function(k){var v=cs[k];if(/px$/.test(v)){var n=parseFloat(v);if(n)c[j].style[k]=(n*z)+'px'}});
      });
    });
  }
  function shot(el,hide,sc,fz){
    var st;
    if(hide){el.setAttribute('data-anim-hide','');st=document.createElement('style');st.textContent='[data-anim-hide],[data-anim-hide] *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important;transition:none!important}';document.head.appendChild(st)}
    var done=function(){if(st){st.remove();el.removeAttribute('data-anim-hide')}};
    if(fz)el.setAttribute('data-sa-root','');
    var fin=function(){if(fz)el.removeAttribute('data-sa-root');done()};
    return html2canvas(el,{scale:sc||Math.min(4,1080/el.offsetWidth),useCORS:true,backgroundColor:'#fff',onclone:fz?function(d){var r=d.querySelector('[data-sa-root]');if(r)fixZoom(el,r)}:undefined}).then(function(c){fin();return c},function(e){fin();throw e});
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
    return shot(el,false,full.width/el.offsetWidth,true).then(function(base){
      dv.style.color=prev;
      var er=el.getBoundingClientRect(),k0=er.width/el.offsetWidth;
      var rel=function(r){return {x:(r.left-er.left)/k0*s,y:(r.top-er.top)/k0*s,w:r.width/k0*s,h:r.height/k0*s}};
      var box=rel(dv.getBoundingClientRect()),cs=getComputedStyle(dv),fs=parseFloat(cs.fontSize)/k0*s;
      var font=cs.fontWeight+' '+fs+'px '+cs.fontFamily,text=dv.textContent.replace(/\s+/g,' ').trim();
      var m=document.createElement('canvas').getContext('2d');m.font=font;
      var L=m.measureText(text).width+fs*3,speed=W*0.2,total=L/speed;   // 한 바퀴 = 영상 길이 → 반복 지점이 이어짐
      var cv=document.createElement('canvas');cv.width=W;cv.height=H;var x=cv.getContext('2d');
      restore();
      return {cv:cv,total:total,br:40000000,draw:function(t){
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
    if(window.saCustom)return Promise.resolve().then(function(){return window.saCustom(target(),shot)});
    var el=target(),tk=el.querySelector('[data-anim="ticker"]');if(tk&&!tk.offsetParent)tk=null;var rs=tk?flatten(el):null;
    return (window.html2canvas?Promise.resolve():load(CDN+'html2canvas@1.4.1/dist/html2canvas.min.js'))
    .then(function(){return document.fonts.ready}).then(function(){return shot(el,false,tk?Math.min(4,2160/el.offsetWidth):(window.SA_MODE==='scroll'?Math.min(6,1920/el.offsetWidth):0),!!tk)}).then(null,function(e){if(rs)rs();throw e}).then(function(full){
      if(tk)return tickerPrep(el,tk,full,rs);
      var cv=document.createElement('canvas'),x=cv.getContext('2d'),W=full.width&~1,view=Math.round(W*19.5/9)&~1;
      if(full.height>view*1.15){
        var max=full.height-view,total=Math.max(4,max/(W*0.45))+2;cv.width=W;cv.height=view;
        return {cv:cv,total:total,br:window.SA_MODE==='scroll'?30000000:0,draw:function(t){var k=Math.min(1,Math.max(0,(t-1)/(total-2)));k=k*k*(3-2*k);x.drawImage(full,0,max*k,W,view,0,0,W,view)}};
      }
      if(window.SA_MODE==='scroll'){   // 유튜브 등: 글자 타이핑 대신 화면 전체가 아래에서 스크롤되어 올라옴
        cv.width=W;cv.height=view;var fh=full.height;
        return {cv:cv,total:2.6,br:30000000,draw:function(t){x.fillStyle='#fff';x.fillRect(0,0,W,view);var k=Math.min(1,Math.max(0,t/1.6));k=1-Math.pow(1-k,3);x.drawImage(full,0,(1-k)*view,W,fh)}};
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
      enc.configure({codec:'avc1.640033',width:W,height:H,bitrate:a.br||10000000,framerate:FPS,latencyMode:'quality'});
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
    // 알림 애니메이션 미리보기와 같은 모양: 어두운 배경 위 흰 카드, 체크무늬 캔버스, 회색 버튼 + 검정 저장 버튼
    if(!document.getElementById('sa-css')){var st=document.createElement('style');st.id='sa-css';st.textContent=
      '.sa{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.6)}'
     +'.sa-box{width:min(1100px,96vw);max-height:100%;overflow:auto;padding:16px;border-radius:18px;background:#fff}'
     +'.sa canvas{display:block;width:100%;height:auto;max-height:82vh;object-fit:contain;margin:0 auto 12px;background:repeating-conic-gradient(#d4d4d8 0 25%,#f4f4f5 0 50%) 0 0/20px 20px}'
     +'.sa-acts{display:flex;gap:8px;margin-top:8px}'
     +'.sa-acts button{flex:1;min-width:0;height:40px;border:0;border-radius:10px;background:#e4e4e7;color:#222;font:inherit;font-size:14px;cursor:pointer}'
     +'.sa-acts .sa-save{background:#222;color:#fff}.sa-acts button:disabled{opacity:.5;cursor:default}'
     +'.sa-info{margin-top:10px;text-align:center;font-size:13px;color:#555}';document.head.appendChild(st)}
    var box=document.createElement('div');box.className='sa';
    box.innerHTML='<div class="sa-box" role="dialog" aria-modal="true" aria-label="애니메이션 미리보기"><div class="sa-info" aria-live="polite"></div><div class="sa-acts"><button type="button" class="sa-close">닫기</button><button type="button" class="sa-replay">다시 보기</button><button type="button" class="sa-save">영상 저장</button></div></div>';
    var inner=box.firstChild,info=inner.querySelector('.sa-info'),raf,t0,busy=false;
    inner.insertBefore(a.cv,info);a.cv.style.cssText='';
    var label=a.total.toFixed(1)+'초 · '+a.cv.width+'×'+a.cv.height+' · MP4';info.textContent=label;
    function play(){cancelAnimationFrame(raf);t0=null;raf=requestAnimationFrame(function f(now){if(t0===null)t0=now;var t=(now-t0)/1000;a.draw(Math.min(t,a.total));if(t<a.total)raf=requestAnimationFrame(f)})}
    function lock(on){busy=on;[].forEach.call(inner.querySelectorAll('.sa-acts button:not(.sa-close)'),function(x){x.disabled=on})}
    function close(){cancelAnimationFrame(raf);document.removeEventListener('keydown',key);box.remove()}
    function key(e){if(e.key==='Escape')close()}
    document.addEventListener('keydown',key);
    inner.querySelector('.sa-close').onclick=close;
    inner.querySelector('.sa-replay').onclick=function(){if(!busy)play()};
    inner.querySelector('.sa-save').onclick=function(){
      if(busy)return;lock(true);cancelAnimationFrame(raf);
      save(a,function(p){info.textContent='영상 만드는 중... '+p+' (창을 닫지 마세요)'}).then(function(blob){
        var l=document.createElement('a'),d=new Date(),z=function(n){return String(n).padStart(2,'0')};
        l.href=URL.createObjectURL(blob);l.download='animation-'+d.getFullYear()+z(d.getMonth()+1)+z(d.getDate())+'-'+z(d.getHours())+z(d.getMinutes())+z(d.getSeconds())+'.mp4';
        document.body.appendChild(l);l.spvDone=1;l.click();l.remove();setTimeout(function(){URL.revokeObjectURL(l.href)},60000);info.textContent='저장 완료!'},
        function(){info.textContent='이 브라우저에서는 영상 저장을 지원하지 않아요'}).then(function(){lock(false)});
    };
    document.body.appendChild(box);play();
  }
  var b=document.createElement('button');b.type='button';b.id='anim';b.textContent='애니메이션 모드';
  b.style.cssText='display:block;width:100%;height:46px;flex:none;margin:12px 0 0;border:0;border-radius:14px;font-size:15px;font-weight:700;cursor:pointer';
  b.onclick=function(){b.disabled=true;b.textContent='준비 중…';prepare().then(open,function(){alert('애니메이션을 만들지 못했어요')}).then(function(){b.disabled=false;b.textContent='애니메이션 모드'})};
  var acts=side.querySelector('.ps-acts,.actions');
  if(acts)acts.parentNode.insertBefore(b,acts);else side.appendChild(b);
})();
