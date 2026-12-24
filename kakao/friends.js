(function(){
  var $=function(i){return document.getElementById(i)},STORE='kakao_friends_v2';
  /* 이름, 상태 메시지, 색, 묶음(f 즐겨찾기, b 생일, a 친구), 업데이트 줄에 보임 */
  var D=[['민지','커피 마시는 중',5,'f',1],['서연','여행 가고 싶다',1,'f',1],['지우','오늘',2,'b',0],['현우','',7,'a',0],['다은','집에 가는 중',8,'a',1],['도윤','시험 기간',9,'a',1],['준호','운동 끝!',2,'a',1],['유나','새해 복 많이 받아',6,'a',1]];
  var DEF={me:'하루',mp:'',cnt:'128',up:true,r:D.map(function(a){return{n:a[0],m:a[1],c:a[2],g:a[3],up:!!a[4],img:''}})};
  var GR=[['f','즐겨찾는 친구'],['b','생일인 친구'],['a','친구']],S,DN='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8b8f96" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 9 7 7 7-7"/></svg>';
  function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function av(x,s){return '<i class="av c'+x.c+'"'+(x.img?' style="background-image:url('+x.img+')"':'')+'>'+(s||'')+'</i>'}
  function sec(t,n){return '<div class="fs">'+t+'<small>'+esc(n)+'</small>'+DN+'</div>'}
  function render(){
    $('kMeN').textContent=S.me;$('kMe').style.backgroundImage=S.mp?'url('+S.mp+')':'';
    var u=S.r.filter(function(x){return x.up}),h='';
    if(S.up&&u.length)h+=sec('업데이트 프로필',u.length)+'<div class="fu">'+u.map(function(x){return '<div>'+av(x,'<u></u>')+'<p>'+esc(x.n)+'</p></div>'}).join('')+'</div>';
    GR.forEach(function(g){var l=S.r.filter(function(x){return x.g===g[0]});if(!l.length)return;
      h+=sec(g[1],g[0]==='a'?S.cnt:l.length)+l.map(function(x){return '<div class="fr">'+av(x)+'<div><b>'+esc(x.n)+'</b>'+(x.m?'<small>'+esc(x.m)+'</small>':'')+'</div>'+(g[0]==='b'?'<em>선물하기</em>':'')+'</div>'}).join('')});
    $('fL').innerHTML=h}
  function list(){
    $('el').innerHTML=S.r.map(function(x,i){
      return '<div class="pe" data-i="'+i+'"><label>이름<input data-f="n" value="'+esc(x.n)+'"></label><label>상태 메시지<input data-f="m" value="'+esc(x.m)+'"></label>'+
      '<label>묶음<select data-f="g">'+GR.map(function(g){return '<option value="'+g[0]+'"'+(g[0]===x.g?' selected':'')+'>'+g[1]+'</option>'}).join('')+'</select></label>'+
      '<div class="ck"><label><input type="checkbox" data-f="up"'+(x.up?' checked':'')+'>업데이트 줄에 보이기</label></div>'+
      '<div class="row"><label class="file">사진<input type="file" accept="image/*" data-f="img"></label></div>'+
      '<div class="row"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>'}).join('')}
  function load(reset){
    if(reset){try{localStorage.removeItem(STORE)}catch(e){}S=null}
    else{try{S=JSON.parse(localStorage.getItem(STORE))}catch(e){S=null}}
    if(!S||!Array.isArray(S.r))S=JSON.parse(JSON.stringify(DEF));
    $('iMe').value=S.me;$('iCnt').value=S.cnt;$('iUp').checked=S.up;list();render()}
  function rd(f,cb){var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsDataURL(f)}
  [['iMe','me'],['iCnt','cnt']].forEach(function(a){$(a[0]).addEventListener('input',function(){S[a[1]]=this.value;persist();render()})});
  $('iUp').addEventListener('change',function(){S.up=this.checked;persist();render()});
  $('iMeP').addEventListener('change',function(){var f=this.files[0];if(f)rd(f,function(d){S.mp=d;persist();render()});else{S.mp='';persist();render()}});
  var L=$('el'),ix=function(e){return +e.target.closest('.pe').dataset.i};
  L.addEventListener('input',function(e){var t=e.target,f=t.dataset.f;if(!f||t.type==='file'||t.type==='checkbox')return;S.r[ix(e)][f]=t.value;persist();render()});
  L.addEventListener('change',function(e){var t=e.target,f=t.dataset.f;if(!f)return;var o=S.r[ix(e)];
    if(t.type==='checkbox'){o[f]=t.checked;persist();render()}else if(f==='img'){if(t.files[0])rd(t.files[0],function(d){o.img=d;persist();render()});else{o.img='';persist();render()}}});
  L.addEventListener('click',function(e){var a=e.target.dataset.a;if(!a)return;var i=ix(e),m=S.r,j=a==='u'?i-1:i+1;
    if(a==='x')m.splice(i,1);else if(m[j]){var t=m[i];m[i]=m[j];m[j]=t}
    persist();list();render()});
  $('addR').onclick=function(){S.r.push({n:'이름',m:'',c:0,g:'a',up:false,img:''});persist();list();render()};
  $('reset').onclick=function(){load(true)};
  $('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
    (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){
      return html2canvas($('kf'),{scale:4,useCORS:true,backgroundColor:'#fff',logging:false})}).then(function(c){
      c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='kakao-friends.png';
        document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t},'image/png')
    }).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장에 실패했습니다.')})};
  document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
  load(false);
})();
