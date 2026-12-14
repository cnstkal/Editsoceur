(function(){
  var $=function(s){return document.querySelector(s)};
  function fit(){var f=$(".ps-frame"),s=$("#screen"),k=Math.min(1,f.clientWidth/390);
    s.style.transform=k<1?"scale("+k+")":"";f.style.height=k<1?(844*k)+"px":"";}
  window.addEventListener("resize",fit);
  document.querySelectorAll("[data-to]").forEach(function(inp){
    var t=document.getElementById(inp.dataset.to);
    inp.addEventListener("input",function(){t.textContent=inp.value});
  });
  fit();
})();
(function(){var $=function(s){return document.querySelector(s)};})();
