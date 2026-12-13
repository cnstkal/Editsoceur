/* Gmail 애니메이션 편집기: 내용 편집 + 설정 → 카드를 한 번 캡처(html2canvas) → anim.js 로 미리보기/저장 */
(function(){
var $=function(i){return document.getElementById(i)};
var A=window.GmailAnim;
/* anim.js(GmailAnim)와 편집기 컨트롤이 모두 있을 때만 동작. 없으면 조용히 종료해서 페이지의 다른 기능은 그대로 둔다 */
if(!A||!$("pv")||!$("saveMov")||!$("iShadow"))return;
var DEF={theme:"light",sub:"Subject subject subject subject subject",from:"sender's name",to:"to me",time:"now",av:"",body:"add text here",
  dir:"grow",origin:"tl",bg:"transparent",size:0,speed:1,shadow:true};
var D=JSON.parse(JSON.stringify(DEF));
var cardImg=null,sp=null,frame=null,z=1,exporting=false,preparing=false,alive=true,seq=0,timer=0;
window.addEventListener("pagehide",function(){alive=false});

function originIdx(id){for(var i=0;i<A.ORIGINS.length;i++)if(A.ORIGINS[i].id===id)return i;return 0}
function opts(){return{dir:D.dir,dur:A.SPEEDS[D.speed][1],origin:originIdx(D.origin),bg:D.bg}}
function setInfo(t){$("info").textContent=t}

/* ---------- 카드 내용 ---------- */
function rd(f,cb){if(!f)return;var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsDataURL(f)}
function renderCard(){
  var m={vSub:"sub",vFrom:"from",vTime:"time",vBody:"body"};
  for(var k in m)$(k).textContent=D[m[k]];
  $("vTo").textContent=D.to+" ⌄";
  $("card").classList.toggle("dark",D.theme==="dark");
  var a=$("vAv");a.style.backgroundImage=D.av?"url("+D.av+")":"";a.classList.toggle("ph",!D.av);
}
[["iSub","sub"],["iFrom","from"],["iTo","to"],["iTime","time"],["iBody","body"]].forEach(function(a){
  $(a[0]).oninput=function(){D[a[1]]=this.value;renderCard();later()}});
$("iTheme").onchange=function(){D.theme=this.value;renderCard();later()};
$("iAv").onchange=function(){rd(this.files[0],function(d){D.av=d;renderCard();later()})};
$("iAv_del").onclick=function(){D.av="";$("iAv").value="";renderCard();later()};

/* ---------- 애니메이션 설정 컨트롤 ---------- */
var NUM={size:1,speed:1};
function group(id,items,key){
  var el=$(id);
  items.forEach(function(it){
    var b=document.createElement("button");b.type="button";b.dataset.v=it.v;
    if(key==="origin")b.innerHTML="<i></i>"+it.label;else b.textContent=it.label;
    el.appendChild(b);
  });
  el.addEventListener("click",function(e){
    var b=e.target.closest("button");if(!b||!el.contains(b))return;
    D[key]=NUM[key]?+b.dataset.v:b.dataset.v;
    sync();onSetting(key);
  });
}
group("gDir",A.DIRS.map(function(d){return{v:d.id,label:d.name}}),"dir");
group("gOrigin",A.ORIGINS.map(function(o){return{v:o.id,label:o.name}}),"origin");
group("gBg",[{v:"green",label:"그린스크린"},{v:"transparent",label:"투명"}],"bg");
group("gSize",A.SIZES.map(function(s,i){return{v:i,label:s.name}}),"size");
group("gSpeed",A.SPEEDS.map(function(s,i){return{v:i,label:s[0]}}),"speed");
$("iShadow").onchange=function(){D.shadow=this.checked;onSetting("shadow")};

function sync(){
  [["gDir","dir"],["gOrigin","origin"],["gBg","bg"],["gSize","size"],["gSpeed","speed"]].forEach(function(p){
    [].forEach.call($(p[0]).children,function(b){b.classList.toggle("on",b.dataset.v===String(D[p[1]]))});
  });
  var g=D.bg==="green";
  $("pvwrap").classList.toggle("tr",!g);
  $("saveMov").textContent="영상 저장 ("+(g?"그린스크린":"투명")+")";
  $("bgHint").textContent=g
    ?"배경이 크로마키 그린(#00FF00) 단색으로 채워져요. 키잉이 깨지지 않게 그림자는 자동으로 꺼져요."
    :"배경이 진짜 투명한 MOV(PNG 코덱, 알파 채널 포함)로 저장돼요. 화면의 체크무늬는 미리보기용이에요.";
  $("iShadow").checked=D.shadow;$("iShadow").disabled=g;
}

/* 설정이 바뀌면 필요한 만큼만 다시 계산하고 미리보기를 처음부터 재생 */
function onSetting(key){
  if(key==="size")rebuildCard();                 // 출력 크기가 바뀌면 카드를 그 크기로 다시 캡처
  else if(key==="bg"||key==="shadow")buildSprite(); // 그림자/배경은 캡처된 카드로 바로 다시 조합
  else player.restart();                          // 방향·기준 모서리·속도
}

/* ---------- 카드 캡처 → sprite → 미리보기 ---------- */
function later(){clearTimeout(timer);timer=setTimeout(rebuildCard,250)}
function fixClone(d){
  var c=d.getElementById("card");c.style.boxShadow="none";                 // 그림자는 sprite 에서 따로 그림
  var box=d.getElementById("capbox");box.style.position="static";box.style.left="0";
  // html2canvas 는 SVG 를 따로 그려서 currentColor 가 검정이 되므로 실제 색으로 바꿔 줌
  [].forEach.call(c.querySelectorAll("svg"),function(s){
    var col=d.defaultView.getComputedStyle(s).color;
    [s].concat([].slice.call(s.querySelectorAll("*"))).forEach(function(n){
      ["stroke","fill"].forEach(function(at){if(n.getAttribute(at)==="currentColor")n.setAttribute(at,col)});
    });
  });
}
function snap(sizeIdx){
  var el=$("card"),cw=el.offsetWidth,ch=el.offsetHeight;
  var px=A.cardPx(A.SIZES[sizeIdx],cw/ch),scale=px.w/cw;
  var radius=parseFloat(getComputedStyle(el).borderTopLeftRadius)||0;
  var ready=document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve();
  return ready.then(function(){
    return html2canvas(el,{scale:scale,useCORS:true,backgroundColor:null,logging:false,onclone:fixClone});
  }).then(function(c){return{img:c,radius:radius*scale}});
}
function rebuildCard(){
  clearTimeout(timer);
  var tok=++seq;preparing=true;setInfo("준비 중...");lock();
  snap(D.size).then(function(card){
    if(tok!==seq||!alive)return;
    cardImg=card;preparing=false;buildSprite();
  }).catch(function(e){console.error(e);if(tok===seq){preparing=false;setInfo("카드를 준비하지 못했어요.");lock()}});
}
function buildSprite(){
  if(!cardImg)return;
  sp=A.sprite(cardImg,D.shadow&&D.bg==="transparent");   // 그린스크린은 그림자가 초록과 섞여 키잉이 깨지므로 끔
  frame=A.frameSize(A.SIZES[D.size],sp.w,sp.h);
  z=Math.min(1,960/Math.max(frame.W,frame.H));           // 미리보기는 가볍게 축소해서 그림 (저장은 원본 크기)
  var cv=$("pv");cv.width=Math.round(frame.W*z);cv.height=Math.round(frame.H*z);
  var o=opts();
  setInfo(frame.W+"×"+frame.H+" · "+A.length(o).toFixed(1)+"초 · "+(D.bg==="green"?"그린스크린":"투명")+" MOV");
  lock();player.restart();
}
function lock(){$("saveMov").disabled=!sp||exporting||preparing;$("replay").disabled=!sp||exporting}

var player=A.player($("pv"),function(){return sp?{frame:frame,sp:sp,o:opts(),z:z}:null});
A.preview=player;
$("replay").onclick=function(){player.restart()};

/* ---------- 저장 ---------- */
$("saveMov").onclick=function(){
  if(!sp||exporting)return;
  var f=frame,s=sp,o=opts(),tag=D.bg==="green"?"green":"alpha";
  exporting=true;player.stop();lock();$("replay").disabled=true;
  A.encode(document.createElement("canvas"),f,s,o,function(p){setInfo("영상 만드는 중... "+Math.floor(p*100)+"% (창을 닫지 마세요)")},function(){return alive})
    .then(function(bl){if(!alive)return;A.download(bl,tag);setInfo("저장 완료!")})
    .catch(function(e){if(alive){console.error(e);setInfo("영상 저장에 실패했어요.")}})
    .then(function(){exporting=false;if(!alive)return;lock();player.restart()});
};

/* ---------- 초기화 / 탭 ---------- */
function fill(){
  $("iTheme").value=D.theme;$("iSub").value=D.sub;$("iFrom").value=D.from;$("iTo").value=D.to;$("iTime").value=D.time;$("iBody").value=D.body;
  $("iAv").value="";
  renderCard();sync();
}
$("reset").onclick=function(){D=JSON.parse(JSON.stringify(DEF));fill();rebuildCard()};

var tabs=document.querySelectorAll("#seg button"),pns=document.querySelectorAll(".editor>.ps-pn");
tabs.forEach(function(b,i){b.onclick=function(){tabs.forEach(function(x,j){x.classList.toggle("on",i===j)});pns.forEach(function(p,j){p.hidden=i!==j})}});

fill();rebuildCard();
})();
