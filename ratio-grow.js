/* 공통: 기본 비율(가로 고정, 기본 높이)은 그대로 두고,
   항목을 추가해 안의 내용이 아래로 내려가면 프레임 세로만 늘린다.
   기본 높이보다 내용이 작으면 손대지 않는다. */
(function(){
  var TARGETS=['.bu','#mf'];
  var busy=false;
  function grow(){
    if(busy)return;busy=true;
    try{
      TARGETS.forEach(function(sel){
        var el=document.querySelector(sel);
        if(!el)return;
        if(!el.dataset.baseH)el.dataset.baseH=String(el.offsetHeight);
        var base=+el.dataset.baseH,bottom=0;
        [].forEach.call(el.querySelectorAll('*'),function(c){
          var b=c.offsetTop+c.offsetHeight;
          if(b>bottom)bottom=b;
        });
        var want=bottom+24>base?Math.round(bottom+24)+'px':'';
        if(el.style.height!==want)el.style.height=want;
      });
    }finally{busy=false}
  }
  var t;
  function sched(){clearTimeout(t);t=setTimeout(grow,50)}
  new MutationObserver(function(){if(!busy)sched()}).observe(document.body,{childList:true,subtree:true,characterData:true});
  addEventListener('resize',sched);
  grow();
})();
