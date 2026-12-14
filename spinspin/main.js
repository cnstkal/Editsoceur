(function(){
  var $ = function(s){ return document.querySelector(s) };
  function fit(){ var f=$(".ps-frame"), s=$("#screen"), k=Math.min(1,f.clientWidth/390);
    s.style.transform = k<1 ? "scale("+k+")" : ""; f.style.height = k<1 ? (844*k)+"px" : ""; }
  window.addEventListener("resize", fit);
  function bind(i,e){ var a=$("#"+i), b=$("#"+e); a.addEventListener("input",function(){ b.textContent=a.value }); }
  var n=$("#inName"), i2=$("#inId"); n.addEventListener("input",function(){ $("#pName").textContent=n.value });
  bind("inId","pId"); bind("inBio","pBio"); bind("inBadge","pBadge"); bind("inBanner","pBanner");
  bind("inQ1","q1"); bind("inA1","a1"); bind("inT1","t1");
  bind("inQ2","q2"); bind("inA2","a2"); bind("inT2","t2");
  fit();
})();
