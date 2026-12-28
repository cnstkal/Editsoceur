(function(){
  var $ = function(s){ return document.querySelector(s) };
  function fit(){ var f=$(".ps-frame"), s=$("#screen"), k=Math.min(1,f.clientWidth/390);
    s.style.transform = k<1 ? "scale("+k+")" : ""; f.style.height = k<1 ? (844*k)+"px" : ""; }
  window.addEventListener("resize", fit);
  var esc=function(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")};

  /* 알림 하나하나가 항목: 제목 · 내용 · 시간 · 안읽음(켜면 빨간 배경) */
  var items=[
    {t:"요청이 도착했어요.",x:"이번 주에 그린 그림 올려봤어요, 봐주세요!",tm:"2일 전",u:false},
    {t:"요청이 도착했어요.",x:"이번 주에 그린 그림 올려봤어요, 봐주세요!",tm:"6일 전",u:false},
    {t:"요청이 도착했어요.",x:"이번 주에 그린 그림 올려봤어요, 봐주세요!",tm:"12일 전",u:false},
    {t:"요청이 도착했어요.",x:"이번 주에 그린 그림 올려봤어요, 봐주세요!",tm:"한 달 전",u:true},
    {t:"요청이 도착했어요.",x:"이번 주에 그린 그림 올려봤어요, 봐주세요!",tm:"한 달 전",u:false}
  ];
  var box=$("#nList"), ed=$("#items"), t=$("#inTitle");
  t.addEventListener("input",function(){ $("#nTitle").textContent=t.value });

  function renderList(){
    box.innerHTML="";
    items.forEach(function(it){
      var d=document.createElement("div");
      d.className="n-item"+(it.u?" hl":"");
      d.innerHTML='<span class="n-av">'+SPLOGO()+'</span><div class="n-tx"><b>'+esc(it.t)+'</b><p>'+esc(it.x)+'</p><small>'+esc(it.tm)+'</small></div>';
      box.appendChild(d);
    });
  }
  function card(it,i){
    var d=document.createElement("div"); d.className="pe"; d.dataset.i=i;
    d.innerHTML='<b>알림 '+(i+1)+'</b>'
      +'<label>제목<input data-k="t" value="'+esc(it.t)+'"></label>'
      +'<label>내용<textarea rows="3" data-k="x">'+esc(it.x)+'</textarea></label>'
      +'<label>시간<input data-k="tm" value="'+esc(it.tm)+'"></label>'
      +'<label class="chk">안읽음<input type="checkbox" data-k="u"'+(it.u?' checked':'')+'></label>'
      +'<div class="row"><button type="button" class="xb" data-del="1">삭제</button></div>';
    return d;
  }
  function buildEditor(){
    ed.innerHTML=""; items.forEach(function(it,i){ ed.appendChild(card(it,i)) });
  }
  ed.addEventListener("input",function(e){
    var x=e.target, i=+x.closest(".pe").dataset.i, k=x.dataset.k;
    if(!k) return; items[i][k]=x.value; renderList();
  });
  ed.addEventListener("change",function(e){
    var x=e.target; if(x.dataset.k!=="u") return;
    items[+x.closest(".pe").dataset.i].u=x.checked; renderList();
  });
  ed.addEventListener("click",function(e){
    var x=e.target; if(x.dataset.del==null) return;
    items.splice(+x.closest(".pe").dataset.i,1); buildEditor(); renderList();
  });
  $("#addItem").addEventListener("click",function(){
    items.push({t:"새 알림",x:"알림 내용을 입력하세요.",tm:"방금 전",u:true}); buildEditor(); renderList();
  });

  /* 초기화: 처음 알림 목록과 제목으로 되돌림 */
  var DEF=JSON.parse(JSON.stringify(items)), DEFT="받은 알림";
  $("#reset").addEventListener("click",function(){
    items=JSON.parse(JSON.stringify(DEF)); t.value=DEFT; $("#nTitle").textContent=DEFT;
    buildEditor(); renderList();
  });

  /* PNG 저장: 축소 없이 원래 크기로 찍는다 */
  $("#savePng").addEventListener("click",function(){
    var bt=this, tx=bt.textContent, s=$("#screen");
    var tr=s.style.transform, to=s.style.transformOrigin;
    bt.disabled=true; bt.textContent="저장 중...";
    s.style.transform=""; s.style.transformOrigin="";
    html2canvas(s,{scale:3,useCORS:true,backgroundColor:"#fff",logging:false}).then(function(c){
      c.toBlob(function(bl){ var a=document.createElement("a"); a.href=URL.createObjectURL(bl); a.download="spinspin-notify.png"; document.body.appendChild(a); a.click(); a.remove(); });
    }).catch(function(){ alert("PNG 저장에 실패했습니다.") })
      .then(function(){ s.style.transform=tr; s.style.transformOrigin=to; bt.disabled=false; bt.textContent=tx });
  });

  buildEditor(); renderList(); fit();
})();
