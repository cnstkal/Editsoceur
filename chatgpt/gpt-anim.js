/* GPT 화면 애니메이션: 대화는 아래쪽부터 쌓여 올라감. 내 말풍선은 슥 올라오고, 답변은 뭉텅이로 딱 나타남.
   입력창 타이핑 효과는 옵션(기본 꺼짐). screen-anim.js의 window.saCustom 훅을 씀. */
(function(){
  var ease=function(x){x=Math.max(0,Math.min(1,x));return 1-Math.pow(1-x,3)};
  var clamp=function(x){return Math.max(0,Math.min(1,x))};
  var TYPE_STEP=0.08, USER_RISE=0.4, PADB=24;   // 글자당 초, 말풍선 올라오는 시간, 아래 여백(CSS px)
  window.saCustom=function(el,shot){
    return document.fonts.ready.then(function(){
      var chat=el.querySelector('.chat,.col'),fade=el.querySelector('.fade'),ph=el.querySelector('.ph');
      var prevTf=el.style.transform,prevMinH=el.style.minHeight;el.style.transform='none';   // 화면 맞춤 확대를 풀고 원래 크기로 찍음
      // 대화가 길면 화면 세로를 늘려서 전부 들어가게 함 (가로는 고정, 입력창은 아래에 그대로)
      (function(){var inE=el.querySelector('.inp'),hdE2=el.querySelector('.hd,.ht'),hdB=hdE2?hdE2.offsetTop+hdE2.offsetHeight:0,need=0;
        [].forEach.call(chat.children,function(m){var cs=getComputedStyle(m);need+=m.offsetHeight+(parseFloat(cs.marginBottom)||0)+(parseFloat(cs.marginTop)||0)});
        var below=inE?el.offsetHeight-inE.offsetTop:0,want=hdB+need+PADB*2+below+60;
        if(want>el.offsetHeight)el.style.minHeight=Math.ceil(want)+'px';})();
      var typingOn=el.dataset.typing==='1',msgs=[].slice.call(chat.children);
      var er=el.getBoundingClientRect(),k0=er.width/el.offsetWidth,sc=Math.min(6,3840/el.offsetWidth),s=sc;
      var rel=function(r){return {x:(r.left-er.left)/k0*s,y:(r.top-er.top)/k0*s,w:r.width/k0*s,h:r.height/k0*s}};
      // 1) 빈 화면: 대화와 아래 페이드, 입력창 글자는 숨기고 찍음
      var hid=[chat,fade].filter(Boolean),prevVis=hid.map(function(n){return n.style.visibility}),prevPh=ph?ph.style.color:'';
      hid.forEach(function(n){n.style.visibility='hidden'});if(ph)ph.style.color='transparent';
      var restore=function(){hid.forEach(function(n,i){n.style.visibility=prevVis[i]});if(ph)ph.style.color=prevPh};
      var restoreAll=function(){restore();el.style.transform=prevTf;el.style.minHeight=prevMinH};
      return shot(el,false,sc,false).then(function(base){
        restore();
        // 2) 말풍선 각각을 투명 배경으로 찍음 (페이드도 따로)
        return Promise.all([Promise.all(msgs.map(function(m){return html2canvas(m,{scale:sc,backgroundColor:null,useCORS:true})})),
          fade?html2canvas(fade,{scale:sc,backgroundColor:null,useCORS:true}):null]).then(function(res){
          var mc=res[0],fc=res[1];
          var fr=fade?rel(fade.getBoundingClientRect()):{x:0,y:0,w:0,h:0};var ch=rel(chat.getBoundingClientRect()),mr=msgs.map(function(m){return rel(m.getBoundingClientRect())});
          var gaps=mr.slice(1).map(function(r,i){return r.y-(mr[i].y+mr[i].h)});
          var inp=el.querySelector('.inp'),hdE=el.querySelector('.hd,.ht');
          var absIn=inp&&getComputedStyle(inp).position==='absolute';
          var B=absIn?rel(inp.getBoundingClientRect()).y-PADB*2*s:ch.y+ch.h-PADB*s;
          var topY=hdE?(function(r){return r.y+r.h})(rel(hdE.getBoundingClientRect())):ch.y;
          // n개가 보일 때 각 말풍선의 위치: 맨 아래 말풍선이 B에 붙고 위로 차곡차곡 쌓임
          var layout=function(n){var Y=[],b=B;for(var j=n-1;j>=0;j--){var top=b-mr[j].h;Y[j]=top;b=top-(j>0?gaps[j-1]:0)}return Y};
          // 3) 타임라인
          var ev=[],t=0.6;
          msgs.forEach(function(m,i){
            var isU=m.classList.contains('u');
            if(isU){
              var text=m.textContent.replace(/\s+/g,' ').trim(),st=t;
              if(typingOn){t+=[].concat(Array.from(text)).length*TYPE_STEP+0.3}
              ev.push({i:i,at:t,user:true,ts:typingOn?st:null,text:text});t+=0.6;
            }else{
              t+=0.7;ev.push({i:i,at:t,user:false});t+=0.5;
            }
          });
          var total=t+2;
          var phr=ph?rel(ph.getBoundingClientRect()):null,pcs=ph?getComputedStyle(ph):null;
          restoreAll();
          var phText=ph?ph.textContent:'',cv=document.createElement('canvas');
          cv.width=base.width&~1;cv.height=base.height&~1;var g=cv.getContext('2d');
          var draw=function(tm){
            g.drawImage(base,0,0,cv.width,cv.height);
            var n=0;while(n<ev.length&&ev[n].at<=tm)n++;
            g.save();g.beginPath();g.rect(0,topY,cv.width,cv.height-topY);g.clip();
            if(n>0){
              var cur=layout(n),prev=n>1?layout(n-1):[],last=ev[n-1];
              var q=last.user?ease((tm-last.at)/USER_RISE):1;   // 답변은 제자리에서 바로 바뀜, 내 말풍선은 부드럽게 밀어올림
              for(var j=0;j<n;j++){
                var y,a=1,idx=ev[j].i;
                if(j===n-1){
                  var p=last.user?ease((tm-last.at)/USER_RISE):1;
                  y=cur[j]+(last.user?(1-p)*40*s:0);a=last.user?p:1;
                }else{
                  var from=prev[j];y=from+(cur[j]-from)*q;
                }
                g.globalAlpha=a;g.drawImage(mc[idx],mr[idx].x,y);
              }
              g.globalAlpha=1;
            }
            if(fc)g.drawImage(fc,fr.x,fr.y,fr.w,fr.h);
            g.restore();
            // 입력창 글자: 타이핑 중이면 쓰는 글자, 아니면 원래 안내 문구
            if(phr){
              g.font=pcs.fontWeight+' '+(parseFloat(pcs.fontSize)/k0*s)+'px '+pcs.fontFamily;g.textBaseline='middle';
              var typing=ev.filter(function(e){return e.ts!==null&&tm>=e.ts&&tm<e.at})[0];
              if(typing){
                var shown=Array.from(typing.text).slice(0,Math.floor((tm-typing.ts)/TYPE_STEP)).join('');
                g.fillStyle='#0d0d0d';g.fillText(shown,phr.x,phr.y+phr.h/2);
                if(Math.floor(tm*2)%2===0){var w=g.measureText(shown).width;g.fillRect(phr.x+w+2*s,phr.y+phr.h*0.2,2*s,phr.h*0.6)}
              }else{
                g.fillStyle=pcs.color;g.fillText(phText,phr.x,phr.y+phr.h/2);
              }
            }
          };
          return {cv:cv,total:total,draw:draw,br:20000000};
        });
      },function(e){restoreAll();throw e});
    });
  };
})();
