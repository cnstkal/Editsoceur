(function(){
  var $=function(i){return document.getElementById(i)},STORE='kakao_profile_v2';
  var DEF={name:'사노민지로',bg:'#79828d',bgImg:'',pa:'',dOn:false,dDate:'',dName:'',ddX:68,ddY:19,ddScale:1,g:[]};
  var S;
  function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function render(){
    var f=$('kp');f.style.background=S.bgImg?'url('+S.bgImg+') center/cover':S.bg;$('kOv').style.display=S.bgImg?'block':'none';
    $('kPn').textContent=S.name;
    $('kPa').outerHTML='<i class="av c3 kpa" id="kPa"'+(S.pa?' style="background-image:url('+S.pa+')"':'')+'></i>';
    var h='';S.g.forEach(function(u){h+='<i style="background-image:url('+u+')"></i>'});
    $('kGrid').innerHTML=h}
  function list(){
    $('elG').innerHTML=S.g.map(function(x,i){return '<div style="display:flex;align-items:center;gap:10px;margin:0 0 10px;padding:8px;border:1px solid #e5e5e5;border-radius:12px"><img src="'+x+'" alt="" style="width:48px;height:48px;object-fit:cover;border-radius:8px"><span style="flex:1;font-size:13px">사진 '+(i+1)+'</span><button type="button" class="ghost" data-i="'+i+'" style="width:auto;margin:0;padding:0 12px">삭제</button></div>'}).join('')}
  function load(reset){
    if(reset){try{localStorage.removeItem(STORE)}catch(e){}S=JSON.parse(JSON.stringify(DEF))}
    else{try{var v=localStorage.getItem(STORE);S=v?JSON.parse(v):JSON.parse(JSON.stringify(DEF));if(!S||!Array.isArray(S.g))throw 0}catch(e){S=JSON.parse(JSON.stringify(DEF))}}
    $('iName').value=S.name;list();render()}
  function rd(f,cb){var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsDataURL(f)}
  $('iName').addEventListener('input',function(){S.name=this.value;persist();render()});
  $('iBgImg').addEventListener('change',function(){if(this.files[0])rd(this.files[0],function(d){S.bgImg=d;persist();render()})});
if($('iBgImg_del'))$('iBgImg_del').onclick=function(){S.bgImg=''; $('iBgImg').value=''; render();};
  $('iPa').addEventListener('change',function(){if(this.files[0])rd(this.files[0],function(d){S.pa=d;persist();render()})});
$('iPa_del').onclick=function(){S.pa=''; $('iPa').value=''; render();};
  $('iG').addEventListener('change',function(){var fs=[].slice.call(this.files),n=0;fs.forEach(function(f){rd(f,function(d){S.g.push(d);if(++n===fs.length){persist();list();render()}})})});
  $('elG').addEventListener('click',function(e){var i=e.target.dataset.i;if(i==null)return;S.g.splice(+i,1);persist();list();render()});
  $('reset').onclick=function(){load(true)};
  $('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
    (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){
      return html2canvas($('kp'),{scale:4,useCORS:true,backgroundColor:null,logging:false})}).then(function(c){
      c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='kakao-profile.png';
        document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t},'image/png')
    }).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장에 실패했습니다.')})};
  document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
  load(false);
})();
