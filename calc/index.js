(function(){
  var $ = function(s){ return document.querySelector(s) };
  function fit(){ var f=$(".ps-frame"), s=$("#screen"), k=Math.min(1,f.clientWidth/390);
    s.style.transform = k<1 ? "scale("+k+")" : ""; f.style.height = k<1 ? (844*k)+"px" : ""; }
  window.addEventListener("resize", fit);

  var SYM={"+":"+","-":"−","−":"−","*":"×","×":"×","/":"÷","÷":"÷"};
  var cur="0", expr="", acc=null, op=null, fresh=false;
  var cEx=$("#cExpr"), cRes=$("#cRes");

  function show(){ cRes.textContent=cur; cEx.textContent=expr; }
  function calc(a,o,b){
    a=parseFloat(a); b=parseFloat(b);
    var r = o==="+" ? a+b : o==="−" ? a-b : o==="×" ? a*b : o==="÷" ? (b===0?0:a/b) : b;
    r = Math.round(r*1e10)/1e10;
    return String(r);
  }
  function digit(d){
    if(fresh){ cur="0"; fresh=false; }
    if(cur==="0" && d!==".") cur=d; else if(cur.replace("-","").length<12) cur+=d;
  }
  function dot(){ if(fresh){ cur="0"; fresh=false; } if(cur.indexOf(".")<0) cur+="."; }
  function operate(s){
    if(op && !fresh){ acc=calc(acc,op,cur); cur=acc; }
    else if(acc===null) acc=cur;
    op=s; expr=(acc)+" "+s+" "; fresh=true; show();
  }
  function equals(){
    if(op===null) return;
    var a=acc, b=cur;
    cur=calc(a,op,b); expr=a+" "+op+" "+b; acc=null; op=null; fresh=true; show();
  }
  function press(k){
    if(/^[0-9]$/.test(k)) digit(k);
    else if(k==="dot") dot();
    else if(k==="AC"){ cur="0"; expr=""; acc=null; op=null; fresh=false; }
    else if(k==="del"){ if(!fresh) cur = cur.length>1 ? cur.slice(0,-1) : "0"; }
    else if(k==="pct"){ cur=String(parseFloat(cur)/100); fresh=false; }
    else if(k==="neg"){ if(cur!=="0") cur = cur.charAt(0)==="-" ? cur.slice(1) : "-"+cur; }
    else if(k==="="){ equals(); return; }
    else operate(SYM[k]);
    show();
  }
  function setExpr(str){
    press("AC");
    var toks=(str||"").replace(/\s+/g,"").match(/[0-9.]+|[+\-−×÷*\/]/g)||[];
    toks.forEach(function(t){
      if(/^[0-9.]/.test(t)){ cur=t; fresh=false; show(); }
      else { operate(SYM[t]||"+"); }
    });
    equals();
  }

  document.querySelectorAll(".calc-grid button").forEach(function(b){
    b.addEventListener("click",function(){
      var k=b.getAttribute("data-k");
      press(k);
      if(k==="÷"||k==="×"||k==="−"||k==="+"){ document.querySelectorAll(".calc-grid .o").forEach(function(x){x.classList.remove("on")}); b.classList.add("on"); }
      else document.querySelectorAll(".calc-grid .o").forEach(function(x){x.classList.remove("on")});
    });
  });

  var inp=$("#inExpr");
  inp.addEventListener("input",function(){ setExpr(inp.value) });
  $("#reset").addEventListener("click",function(){ inp.value="163-46"; setExpr(inp.value) });
  setExpr(inp.value);
  fit();
})();
