(function(){
  var $ = function(s){ return document.querySelector(s) };
  function fit(){ var f=$(".ps-frame"), s=$("#screen"), k=Math.min(1,f.clientWidth/390);
    s.style.transform = k<1 ? "scale("+k+")" : ""; f.style.height = k<1 ? (844*k)+"px" : ""; }
  window.addEventListener("resize", fit);
  function bind(i,e){ var a=$("#"+i), b=$("#"+e); a.addEventListener("input",function(){ b.textContent=a.value }); }
  bind("inFName","fName"); bind("inFSub","fSub"); bind("inHTitle","hTitle"); bind("inHSub","hSub");
  bind("inA1t","a1-t"); bind("inA1s","a1-s"); bind("inA2t","a2-t"); bind("inA2s","a2-s");
  bind("inM1t","m1-t"); bind("inM1s","m1-s"); bind("inM2t","m2-t"); bind("inM2s","m2-s");
  bind("inM3t","m3-t"); bind("inM3s","m3-s"); bind("inMe","meAv");
  fit();
})();
