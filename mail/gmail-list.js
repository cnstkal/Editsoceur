(function(){
var $=function(i){return document.getElementById(i)};
var mk=function(u,un){return{n:"Title",t:"text here\ntext here",d:"11 Sep",av:"",un:!!un,st:false}};
var DEF={theme:"light",sr:"Telusuri dalam email",cat:"Utama",fab:"Tulis",badge:"9",me:"",
mails:[mk(),mk(),mk(),mk(1),mk(1),mk(),mk(),mk(),mk(),mk(1),mk(),mk()]};
var D=JSON.parse(JSON.stringify(DEF));
var STAR='<svg viewBox="0 0 24 24" stroke-width="2" class="CLS"><path d="m12 3 2.700 5.600 6.100.8-4.500 4.200 1.100 6-5.400-3-5.400 3 1.100-6L3.200 9.400l6.100-.8z"/></svg>';

/* ---- 메일 목록 세로 스크롤 (목록 안쪽만 translateY, 나머지 UI 는 고정) ---- */
var off=0,raf=0,running=false;
function applyOff(){var n=$("vList").firstChild;if(n)n.style.transform="translateY("+(-off)+"px)"}
function maxOff(){var ls=$("vList"),n=ls.firstChild;if(!n||!n.firstChild)return 0;
  var rh=parseFloat(getComputedStyle(n.firstChild).height)||63,vh=parseFloat(getComputedStyle(ls).height)||520;
  return Math.max(0,rh*n.children.length-vh)}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
/* 미리보기와 영상 저장이 같은 타임라인을 쓴다: 맨 위 → 아래 → 잠깐 멈춤 → 위 */
function timeline(max){
  var dur=Math.min(4200,Math.max(1400,max*5));
  var segs=[[0,0,500],[0,max,dur],[max,max,700],[max,0,dur*.9]],tot=0;
  segs.forEach(function(s){tot+=s[2]});
  return{total:tot,at:function(t){
    for(var i=0;i<segs.length;i++){var s=segs[i];
      if(t<=s[2]||i===segs.length-1){var p=Math.min(1,t/s[2]);return s[0]===s[1]?s[0]:s[0]+(s[1]-s[0])*ease(p)}
      t-=s[2]}}};
}
function scBtn(){$("scPlay").textContent=running?"정지":"스크롤 미리보기"}
function stopSc(reset){cancelAnimationFrame(raf);running=false;if(reset){off=0;applyOff()}scBtn()}
function startSc(){
  stopSc(true);var max=maxOff();$("scMsg").hidden=max>0;if(!max)return;
  running=true;scBtn();
  var tl=timeline(max),t0=performance.now();
  (function tick(now){
    var t=now-t0;
    if(t>=tl.total){off=tl.at(tl.total);applyOff();running=false;scBtn();return}
    off=tl.at(t);applyOff();raf=requestAnimationFrame(tick);
  })(performance.now());
}
$("scPlay").onclick=function(){running?stopSc(true):startSc()};
$("scReplay").onclick=startSc;

function rd(f,cb){if(!f)return;var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsDataURL(f)}
function bg(el,img){el.style.backgroundImage=img?"url("+img+")":"";el.classList[img?"remove":"add"]("ph")}

function render(){
  $("vSr").textContent=D.sr;$("vCat").textContent=D.cat;$("vFab").textContent=D.fab;
  $("vBadge").textContent=D.badge;$("vBadge").style.display=D.badge?"":"none";
  $("card").classList.toggle("dark",D.theme==="dark");
  bg($("vMe"),D.me);
  var ls=$("vList");ls.innerHTML="";var inner=document.createElement("div");inner.className="lsi";ls.appendChild(inner);
  D.mails.forEach(function(m){
    var r=document.createElement("div");r.className="rw"+(m.un?" un":"");
    var a=document.createElement("i");a.className="av";bg(a,m.av);
    var t=document.createElement("div");t.className="tx";
    var b=document.createElement("b");b.textContent=m.n;
    var p=document.createElement("p");p.textContent=m.t;
    t.appendChild(b);t.appendChild(p);
    var rt=document.createElement("div");rt.className="rt";
    var d=document.createElement("span");d.textContent=m.d;
    rt.appendChild(d);rt.insertAdjacentHTML("beforeend",STAR.replace("CLS",m.st?"on":""));
    r.appendChild(a);r.appendChild(t);r.appendChild(rt);inner.appendChild(r);
  });
  off=Math.min(off,maxOff());applyOff();
}

[["iSr","sr"],["iCat","cat"],["iFab","fab"],["iBadge","badge"]].forEach(function(a){
  $(a[0]).oninput=function(){D[a[1]]=this.value;render()}});
$("iTheme").onchange=function(){D.theme=this.value;render()};
$("iMe").onchange=function(){rd(this.files[0],function(d){D.me=d;render()})};
$('iMe_del').onclick=function(){D.me=''; $('iMe').value=''; render();};

function mails(){
  var box=$("mList");box.innerHTML="";
  D.mails.forEach(function(m,i){
    var c=document.createElement("div");c.className="sc";
    c.innerHTML='<h3>메일 '+(i+1)+'<button type="button">삭제</button></h3><label>보낸 사람<input></label><label class="tx">내용 (2줄)<textarea rows="2"></textarea></label><label>날짜<input></label><label>프로필<input type="file" accept="image/*"></label><div class="chk"><label><input type="checkbox">안 읽음</label><label><input type="checkbox">별표</label></div>';
    var n=c.querySelectorAll("input,textarea");
    n[0].value=m.n;n[1].value=m.t;n[2].value=m.d;n[4].checked=m.un;n[5].checked=m.st;
    n[0].oninput=function(){m.n=this.value;render()};
    n[1].oninput=function(){m.t=this.value;render()};
    n[2].oninput=function(){m.d=this.value;render()};
    n[3].onchange=function(){rd(this.files[0],function(d){m.av=d;render()})};
    n[4].onchange=function(){m.un=this.checked;render()};
    n[5].onchange=function(){m.st=this.checked;render()};
    c.querySelector("button").onclick=function(){D.mails.splice(i,1);mails();render()};
    box.appendChild(c);
  });
}
$("addM").onclick=function(){if(D.mails.length>=20)return;D.mails.push(mk());mails();render()};

function fill(){
  $("iTheme").value=D.theme;$("iSr").value=D.sr;$("iCat").value=D.cat;$("iFab").value=D.fab;$("iBadge").value=D.badge;$("iMe").value="";
  mails();render();
}
$("reset").onclick=function(){D=JSON.parse(JSON.stringify(DEF));fill()};

var tabs=document.querySelectorAll("#seg button"),pns=document.querySelectorAll(".pn");
tabs.forEach(function(b,i){b.onclick=function(){tabs.forEach(function(x,j){x.classList.toggle("on",i===j)});pns.forEach(function(p,j){p.hidden=i!==j})}});

$("pvBtn").onclick=function(){var on=document.body.classList.toggle("pvmode");this.textContent=on?"편집 모드":"미리보기 모드";fit()};
function fit(){var st=$("stage"),w=st.clientWidth,h=st.clientHeight;if(!w||!h)return;var z=Math.min((h-32)/640,(w-32)/360,3);$("fit").style.zoom=Math.max(z,.2)}
window.addEventListener("resize",fit);
if(window.ResizeObserver)new ResizeObserver(fit).observe($("stage"));

$("savePng").onclick=function(){
  var f=$("fit"),z=f.style.zoom;f.style.zoom=1;
  html2canvas($("cap"),{backgroundColor:null,scale:4,useCORS:true}).then(function(c){
    f.style.zoom=z;
    var a=document.createElement("a");a.download="gmail-list.png";a.href=c.toDataURL("image/png");a.click();
  }).catch(function(){f.style.zoom=z});
};

/* ---- 스크롤 영상 저장 ----
   고정 레이어(A: 상단·카테고리·내비), 긴 메일 목록(B), 작성 버튼 레이어(C)를 한 번씩만 캡처한 뒤
   프레임마다 B 를 translateY 만큼 밀어 합성해서 녹화한다. 미리보기와 같은 타임라인이라 움직임이 그대로 저장된다. */
$("saveVid").onclick=function(){
  if(typeof MediaRecorder==="undefined"||!HTMLCanvasElement.prototype.captureStream){alert("이 브라우저는 영상 저장을 지원하지 않아요. 최신 Chrome 또는 Safari에서 열어주세요.");return}
  var max=maxOff();if(!max){$("scMsg").hidden=false;return}
  stopSc(true);
  var btn=$("saveVid"),f=$("fit"),z=f.style.zoom,S=2,FPS=30;
  btn.disabled=true;btn.textContent="영상 준비 중…";f.style.zoom=1;
  var ls=$("vList"),cr=$("cap").getBoundingClientRect(),lr=ls.getBoundingClientRect();
  var lt=lr.top-cr.top,lh=lr.height,total=max+lh;
  var base={backgroundColor:null,scale:S,useCORS:true};
  function hide(d,sels){sels.forEach(function(q){var e=d.querySelector(q);if(e)e.style.visibility="hidden"})}
  function cap(el,onclone){var o={};for(var k in base)o[k]=base[k];o.onclone=onclone;return html2canvas(el,o)}
  var L={};
  cap($("cap"),function(d){hide(d,[".lsi",".fab"])}).then(function(c){L.A=c;
    return cap($("cap"),function(d){hide(d,[".tp",".cat",".lsi",".nv"]);d.getElementById("card").style.background="transparent";d.getElementById("vList").style.background="transparent"})
  }).then(function(c){L.C=c;
    return cap(ls,function(d){d.getElementById("card").style.overflow="visible";var l=d.getElementById("vList");l.style.height=total+"px";l.style.overflow="visible";l.firstChild.style.transform="none"})
  }).then(function(c){L.B=c;f.style.zoom=z;return record(L)})
  .then(function(blob){
    var a=document.createElement("a");a.download="gmail-list-scroll."+(/mp4/.test(blob.type)?"mp4":"webm");
    a.href=URL.createObjectURL(blob);document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href)},4000);
  }).catch(function(e){f.style.zoom=z;alert("영상 저장에 실패했어요: "+(e&&e.message||e))})
  .then(function(){f.style.zoom=z;btn.disabled=false;btn.textContent="스크롤 영상 저장";fit()});

  function record(L){
    var W=360*S,H=640*S,cv=document.createElement("canvas");cv.width=W;cv.height=H;
    var cx=cv.getContext("2d"),tl=timeline(max);
    var types=["video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"];
    var mt=types.filter(function(t){return MediaRecorder.isTypeSupported(t)})[0]||"";
    function draw(o){cx.clearRect(0,0,W,H);cx.drawImage(L.A,0,0,W,H);
      cx.save();cx.beginPath();cx.rect(0,lt*S,W,lh*S);cx.clip();cx.drawImage(L.B,0,(lt-o)*S,W,total*S);cx.restore();
      cx.drawImage(L.C,0,0,W,H)}
    draw(0);
    var rec=new MediaRecorder(cv.captureStream(FPS),mt?{mimeType:mt,videoBitsPerSecond:8000000}:{}),chunks=[];
    return new Promise(function(res,rej){
      rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
      rec.onerror=function(e){rej(e.error||new Error("녹화 오류"))};
      rec.onstop=function(){res(new Blob(chunks,{type:rec.mimeType||mt||"video/webm"}))};
      rec.start();btn.textContent="영상 만드는 중…";
      var t0=performance.now();
      (function tick(){var t=performance.now()-t0;
        if(t>=tl.total){draw(tl.at(tl.total));setTimeout(function(){rec.stop()},150);return}
        draw(tl.at(t));requestAnimationFrame(tick)})();
    });
  }
};

fill();fit();
})();
