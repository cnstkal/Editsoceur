(function(){
  var $ = function(s){ return document.querySelector(s) };
  function fit(){ var f=$(".ps-frame"), s=$("#screen"), k=Math.min(1,f.clientWidth/390);
    s.style.transform = k<1 ? "scale("+k+")" : ""; f.style.height = k<1 ? (844*k)+"px" : ""; }
  window.addEventListener("resize", fit);
  function bind(i,e){ var a=$("#"+i), b=$("#"+e); a.addEventListener("input",function(){ b.textContent=a.value }); }
  var sc=$("#scroll"), bar=$("#bar");
  sc.addEventListener("scroll",function(){ bar.classList.toggle("solid", sc.scrollTop>200) });
  bind("inHCap","hCap"); bind("inNotice","nTxt"); bind("inC1","c1"); bind("inC2","c2");
  bind("inW1","w1"); bind("inW2","w2"); bind("inR1","r1"); bind("inR2","r2"); bind("inR3","r3"); bind("inR4","r4");
  bind("inP1","lp1"); bind("inP2","lp2"); bind("inP3","lp3");
  bind("inCh1","ch1"); bind("inPg1","pg1"); bind("inCh2","ch2"); bind("inPg2","pg2");
  fit();
})();
