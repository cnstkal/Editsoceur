(function(){
  var $ = function(s){ return document.querySelector(s) };
  function fit(){ var f=$(".ps-frame"), s=$("#screen"), k=Math.min(1,f.clientWidth/390);
    s.style.transform = k<1 ? "scale("+k+")" : ""; f.style.height = k<1 ? (844*k)+"px" : ""; }
  window.addEventListener("resize", fit);
  function bind(i,e){ var a=$("#"+i), b=$("#"+e); a.addEventListener("input",function(){ b.textContent=a.value }); }
  var box=$("#nList"), src=$("#inItems"), t=$("#inTitle");
  t.addEventListener("input",function(){ $("#nTitle").textContent=t.value });
  function render(){
    box.innerHTML="";
    src.value.split("\n").filter(function(l){return l.trim()}).forEach(function(l){
      var p=l.split("|"), d=document.createElement("div");
      d.className="n-item"+((p[3]||"").trim()==="1"?" hl":"");
      d.innerHTML='<span class="n-av">'+"<svg class=\"sp-logo\" viewBox=\"0 0 40 40\"><circle cx=\"20\" cy=\"20\" r=\"20\" fill=\"#e8384f\"/><path d=\"M14 27c-2-3 2-5 4-8s2-6-1-8\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></svg>"+'</span><div class="n-tx"><b></b><p></p><small></small></div>';
      d.querySelector("b").textContent=p[0]||""; d.querySelector("p").textContent=p[1]||""; d.querySelector("small").textContent=p[2]||"";
      box.appendChild(d);
    });
  }
  src.addEventListener("input",render); render();
  fit();
})();
