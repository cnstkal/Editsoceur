(function(){
  var $=function(i){return document.getElementById(i)},ME=/who=me/.test(location.search),STORE=ME?'kakao_myprofile_v1':'kakao_profile_v2';
  var DEF={name:ME?'하루':'사노민지로',bg:'#79828d',bgImg:'',pa:'',dOn:false,dDate:'',dName:'',ddX:68,ddY:19,ddScale:1,g:[]};
  var S;
  function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function paint(){var u=ME?0:1;KV.img('kpb0',S.bgImg);KV.img('kav'+u,S.pa);
    KK.prof(u,{n:S.name,st:'',nog:1});
    K.rr(0,752,393,126,26,'rgba(255,255,255,.24)','rgba(255,255,255,.35)',.8);K.rr(179,764,35,4,2,'rgba(255,255,255,.75)');
    S.g.slice(0,3).forEach(function(d,i){var im=KV.pic(d),X=16+i*121;if(im)K.clip(X,780,119,159,10,function(){K.cover(im,X,780,119,159)})})}
  function render(){paint.on?KV.redraw():KV.draw(paint,1);paint.on=1}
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
  $('savePng').onclick=function(){KV.png(ME?'kakao-myprofile':'kakao-profile',this)};
  document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
  load(false);
})();
