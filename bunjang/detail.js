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
  var ph=document.getElementById("iPhoto");
  if(ph) ph.addEventListener("change",function(){var f=ph.files&&ph.files[0]; if(!f) return;
    var r=new FileReader(); r.onload=function(){var d=document.getElementById("dtPhoto"); d.style.backgroundImage="url("+r.result+")"; d.style.backgroundSize="cover"; d.style.backgroundPosition="center"}; r.readAsDataURL(f)});
})();
