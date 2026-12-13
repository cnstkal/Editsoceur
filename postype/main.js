(function(){
  var $ = function(s){ return document.querySelector(s) };
  function fit(){ var f=$(".ps-frame"), s=$("#screen"), k=Math.min(1,f.clientWidth/390);
    s.style.transform = k<1 ? "scale("+k+")" : ""; f.style.height = k<1 ? (844*k)+"px" : ""; }
  window.addEventListener("resize", fit);
  function bind(i,e){ var a=$("#"+i), b=$("#"+e); a.addEventListener("input",function(){ b.textContent=a.value }); }
  function para(i,e){ var a=$("#"+i), b=$("#"+e);
    function f(){ b.innerHTML=""; a.value.split("\n").forEach(function(l){ if(l.trim()){ var p=document.createElement("p"); p.textContent=l; b.appendChild(p) } }) }
    a.addEventListener("input",f); f(); }
  bind("inA1","fA1"); bind("inC1","fC1"); bind("inT1","fT1"); bind("inB1","fB1");
  bind("inA2","fA2"); bind("inC2","fC2"); bind("inT2","fT2");
  var tg=$("#inTags"), tb=$("#fTags");
  function tags(){ tb.innerHTML=""; tg.value.split(",").map(function(x){return x.trim()}).filter(Boolean).forEach(function(t){ var s=document.createElement("span"); s.textContent=t; tb.appendChild(s) }) }
  tg.addEventListener("input",tags); tags();
  fit();
})();
