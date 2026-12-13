(function(){
  var $ = function(s){ return document.querySelector(s) };
  function fit(){ var f=$(".ps-frame"), s=$("#screen"), k=Math.min(1,f.clientWidth/390);
    s.style.transform = k<1 ? "scale("+k+")" : ""; f.style.height = k<1 ? (844*k)+"px" : ""; }
  window.addEventListener("resize", fit);
  function bind(i,e){ var a=$("#"+i), b=$("#"+e); a.addEventListener("input",function(){ b.textContent=a.value }); }
  function para(i,e){ var a=$("#"+i), b=$("#"+e);
    function f(){ b.innerHTML=""; a.value.split("\n").forEach(function(l){ if(l.trim()){ var p=document.createElement("p"); p.textContent=l; b.appendChild(p) } }) }
    a.addEventListener("input",f); f(); }
  bind("inQ","sQ"); bind("inA","sA"); bind("inC","sC"); bind("inT","sT"); bind("inSub","sSub"); bind("inB","sB"); bind("inCm","sCm");
  fit();
})();
