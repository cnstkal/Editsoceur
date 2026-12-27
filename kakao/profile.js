(function(){
  /* 상대 프로필·내 프로필은 저장 칸과 입력칸이 따로이고, '누구 프로필'로 골라 고치고 그림 */
  var $=function(i){return document.getElementById(i)},WHO='kakao_profile_who',ME=false,P=[];
  function def(me){return{name:me?'하루':'사노민지로',bg:'#79828d',bgImg:'',pa:'',dOn:false,dDate:'',dName:'',ddX:68,ddY:19,ddScale:1,g:[]}}
  var S;
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function paint(){var u=ME?0:1;KV.img('kpb0',S.bgImg);KV.img('kav'+u,S.pa);
    KK.prof(u,{n:S.name,st:'',nog:1});
    /* 게시물 칸: 끄면 통째로 사라지고, 사진이 없는 자리는 회색 모양만 */
    if(S.post===false)return;
    K.rr(0,752,393,126,26,'rgba(255,255,255,.24)','rgba(255,255,255,.35)',.8);K.rr(179,764,35,4,2,'rgba(255,255,255,.75)');
    [0,1,2].forEach(function(i){var d=S.g[i],im=d&&KV.pic(d),X=16+i*121;if(im)K.clip(X,780,119,159,10,function(){K.cover(im,X,780,119,159)});else K.rr(X,780,119,159,10,'#d9dce1')})}
  function render(){paint.on?KV.redraw():KV.draw(paint);paint.on=1}
  function rd(f,cb){var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsDataURL(f)}
  [false,true].forEach(function(me){
    var x=me?'_me':'',STORE=me?'kakao_myprofile_v1':'kakao_profile_v2',o={};
    function persist(){try{localStorage.setItem(STORE,JSON.stringify(o.S))}catch(e){}}
    function show(){if(S&&ME===me){S=o.S;render()}}
    function list(){
      $('elG'+x).innerHTML=o.S.g.map(function(d,i){return '<div style="display:flex;align-items:center;gap:10px;margin:0 0 10px;padding:8px;border:1px solid #e5e5e5;border-radius:12px"><img src="'+d+'" alt="" style="width:48px;height:48px;object-fit:cover;border-radius:8px"><span style="flex:1;font-size:13px">사진 '+(i+1)+'</span><button type="button" class="ghost" data-i="'+i+'" style="width:auto;margin:0;padding:0 12px">삭제</button></div>'}).join('')}
    o.load=function(reset){
      if(reset){try{localStorage.removeItem(STORE)}catch(e){}o.S=def(me)}
      else{try{var v=localStorage.getItem(STORE);o.S=v?JSON.parse(v):def(me);if(!o.S||!Array.isArray(o.S.g))throw 0}catch(e){o.S=def(me)}}
      $('iName'+x).value=o.S.name;$('iPost'+x).value=o.S.post===false?'off':'';$('postBox'+x).hidden=o.S.post===false;list();show()};
    $('iPost'+x).addEventListener('change',function(){o.S.post=this.value!=='off';$('postBox'+x).hidden=!o.S.post;persist();show()});
    $('iName'+x).addEventListener('input',function(){o.S.name=this.value;persist();show()});
    [['iBgImg','bgImg'],['iPa','pa']].forEach(function(q){
      $(q[0]+x).addEventListener('change',function(){if(this.files[0])rd(this.files[0],function(d){o.S[q[1]]=d;persist();show()})});
      $(q[0]+x+'_del').addEventListener('click',function(){o.S[q[1]]='';$(q[0]+x).value='';if(window.psState)psState.del('file:'+q[0]+x);persist();show()})});
    $('iG'+x).addEventListener('change',function(){var fs=[].slice.call(this.files),n=0;fs.forEach(function(f){rd(f,function(d){o.S.g.push(d);if(++n===fs.length){persist();list();show()}})})});
    $('elG'+x).addEventListener('click',function(e){var i=e.target.dataset.i;if(i==null)return;o.S.g.splice(+i,1);persist();list();show()});
    P[me?1:0]=o});
  function pick(me){ME=me;S=P[me?1:0].S;$('iWho').value=me?'me':'';
    [].forEach.call(document.querySelectorAll('[data-who]'),function(d){d.hidden=(d.getAttribute('data-who')==='me')!==me});
    try{localStorage.setItem(WHO,me?'me':'')}catch(e){}render()}
  $('iWho').addEventListener('change',function(){pick(this.value==='me')});
  $('reset').onclick=function(){P[ME?1:0].load(true)};
  $('savePng').onclick=function(){KV.png(ME?'kakao-myprofile':'kakao-profile',this)};
  document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
  P[0].load(false);P[1].load(false);
  var w='';try{w=localStorage.getItem(WHO)||''}catch(e){}
  pick(w==='me'||/who=me/.test(location.search));
})();
