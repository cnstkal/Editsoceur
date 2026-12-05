/* 공통: 기본 비율(가로 고정, 기본 높이)은 그대로 두고,
   항목을 추가해 안의 내용이 아래로 내려가면 프레임 세로만 늘린다.
   기본값(처음 높이)은 건드리지 않는다. */
(function(){
  var TARGETS=['.bu','#mf'];
  function grow(){
    TARGETS.forEach(function(sel){
      var el=document.querySelector(sel);
      if(!el)return;
      if(!el.dataset.baseH)el.dataset.baseH=String(el.offsetHeight);
      var bottom=0;
      [].forEach.call(el.querySelectorAll('*'),function(c){
        var b=c.offsetTop+c.offsetHeight;
        if(b>bottom)bottom=b;
      });
      var base=+el.dataset.baseH;
      el.style.height=Math.max(base,bottom+24)+'px';
    });
  }
  var t;
  function sched(){clearTimeout(t);t=setTimeout(grow,30)}
  new MutationObserver(sched).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','style']});
  addEventListener('resize',sched);
  grow();
})();
