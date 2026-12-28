(function(){
  var $=function(id){return document.getElementById(id)};
  var DEF={user:'minji.log',liker:'_haru_k',like:'8.4만',cmt:'1,873',rep:'6,215',shr:'9,402',
    cap:'주말 아침 카페에서 읽은 책 한 권 📖\n창가 자리가 제일 좋아요\n#카페 #독서 #주말일상',date:'2026년 11월 16일',count:0,musicOn:true,artist:'10cm',song:'오늘 같은 날',badge:true,bub:true,bubN:3,likeOn:true};
  var S={},bimg=[null,null,null],avatar=null,photos=[],idx=0;
  function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
  function load(){S=JSON.parse(JSON.stringify(DEF));avatar=null;bimg=[null,null,null];['iB0','iB1','iB2'].forEach(function(i){$(i).value=''});$('iBadge').checked=true;$('iBubN').value=3;photos=[];idx=0;cmts=[{id:'_haru_k',text:'여기 분위기 너무 좋아요 ☕'}];drawCmtEditor();
    ['user','liker','like','cmt','rep','shr','cap','date','count','artist','song'].forEach(function(k){$('i'+k.charAt(0).toUpperCase()+k.slice(1)).value=S[k]});
    $('iMusicOn').checked=S.musicOn;$('iLikeOn').checked=S.likeOn;$('iAvatar').value='';$('iPhotos').value='';render()}
  // 댓글: 개수 제한 없음, 아이디와 내용만 입력
  var cmts=[];
  var HEART='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#8e8e8e" stroke-width="2" stroke-linejoin="round"><path d="M12 20.5C5 15.5 2.5 12 2.5 8.4 2.5 5.6 4.7 3.500 7.400 3.500c1.900 0 3.600 1.100 4.600 2.700 1-1.600 2.700-2.700 4.600-2.700 2.700 0 4.900 2.100 4.900 4.900 0 3.600-2.500 7.100-9.500 12.100z"/></svg>';
  function renderCmts(){$('vCmts').innerHTML=cmts.filter(function(c){return c.id.trim()||c.text.trim()}).map(function(c){
    return '<div class="cm"><div class="cm-t"><b>'+esc(c.id)+'</b> '+esc(c.text).replace(/([#@][^\s#@<]+)/g,'<span class="tag-in">$1</span>')+'</div>'+HEART+'</div>'}).join('')}
  function drawCmtEditor(){var l=$('cmtList');l.innerHTML='';cmts.forEach(function(c,i){
    var box=document.createElement('div');box.className='cm-box xc';
    [['id','아이디','input'],['text','내용','textarea']].forEach(function(f){var lb=document.createElement('label'),n=document.createElement(f[2]);lb.textContent=f[1];if(f[2]==='textarea')n.rows=3;n.setAttribute('aria-label','댓글 '+(i+1)+' '+f[1]);n.value=c[f[0]];
      n.addEventListener('input',function(){c[f[0]]=n.value;renderCmts()});lb.appendChild(n);box.appendChild(lb)});
    var ops=document.createElement('div');ops.className='ops';
    [['↑',-1],['↓',1],['✕ 삭제',0]].forEach(function(o){var b=document.createElement('button');b.type='button';b.className='xb';b.textContent=o[0];b.setAttribute('data-a',o[1]<0?'u':o[1]?'d':'x');
      b.onclick=function(){var j=i+o[1];if(!o[1])cmts.splice(i,1);else{if(j<0||j>=cmts.length)return;var t=cmts[i];cmts[i]=cmts[j];cmts[j]=t}drawCmtEditor();renderCmts()};ops.appendChild(b)});
    box.appendChild(ops);l.appendChild(box)})}
  $('addCmt').onclick=function(){cmts.push({id:'',text:''});drawCmtEditor();$('cmtList').lastChild.querySelector('input').focus()};
  function read(){
    S.user=$('iUser').value;S.liker=$('iLiker').value;S.like=$('iLike').value;S.cmt=$('iCmt').value;
    S.rep=$('iRep').value;S.shr=$('iShr').value;S.cap=$('iCap').value;S.date=$('iDate').value;
    S.count=Math.max(0,Math.min(20,parseInt($('iCount').value)||0));S.musicOn=$('iMusicOn').checked;S.likeOn=$('iLikeOn').checked;S.artist=$('iArtist').value;S.song=$('iSong').value;S.badge=$('iBadge').checked;S.bubN=Math.max(1,Math.min(3,parseInt($('iBubN').value)||1))}
  function render(){
    $('vHead').textContent=S.user;$('vName').textContent=S.user;
    var m=$('vMusic');var musicText=[S.artist.trim(),S.song.trim()].filter(Boolean).join(' · ');m.style.display=S.musicOn&&musicText?'':'none';$('vMusicTxt').textContent=musicText;
    $('vBadge').style.display=S.badge?'':'none';$('musicFields').hidden=!S.musicOn;renderBub();
    $('vAvatar').style.backgroundImage=avatar?'url('+avatar+')':'';
    $('vAvatar').classList.toggle('has',!!avatar);
    $('vLike').textContent=S.like;$('vCmt').textContent=S.cmt;$('vRep').textContent=S.rep;$('vShr').textContent=S.shr;
    $('vLikedRow').style.display=(S.likeOn&&S.liker.trim())?'':'none';$('likeFields').hidden=!S.likeOn;
    $('vLiked').innerHTML='<b>'+esc(S.liker)+'</b>님 외 <b>여러 명</b>이 좋아합니다';
    $('vCap').innerHTML='<b>'+esc(S.user)+'</b> '+esc(S.cap).replace(/([#@][^\s#@<]+)/g,'<span class="tag">$1</span>');
    $('vDate').textContent=S.date;renderCmts();
    if(idx>=S.count)idx=Math.max(0,S.count-1);
    var h='';for(var i=0;i<Math.max(1,S.count);i++)h+=photos[i]?'<div class="slide" style="background-image:url('+photos[i]+')"></div>':'<div class="slide ph'+(i%5)+'"></div>';
    $('slides').innerHTML=h;go(idx)}
  var BG=['#9a9a9a','#111111','#9a9a9a'];
  function renderBub(){var h='';
    for(var i=0;i<S.bubN;i++){h+='<span class="mini" style="background:'+(bimg[i]?'url('+bimg[i]+')':BG[i])+';background-size:cover;background-position:center"></span>'}
    $('vMinis').innerHTML=h}
  [0,1,2].forEach(function(i){file($('iB'+i),function(o){bimg[i]=o[0];render()},1)});
  function go(k){
    idx=Math.max(0,Math.min(S.count-1,k));
    $('slides').style.transform='translateX('+(-100*idx)+'%)';
    $('counter').textContent=(idx+1)+'/'+S.count;$('counter').style.display=S.count>=1?'':'none';
    var d='',n=Math.min(S.count,5);
    for(var i=0;i<n;i++){var c=i===Math.min(idx,n-1)?'on':(S.count>5&&i===3?'sm':(S.count>5&&i===4?'xs':''));d+='<i class="'+c+'"></i>'}
    $('dots').innerHTML=d;$('dots').style.display=S.count>1?'':'none'}
  function file(el,cb,sharp){el.addEventListener('change',function(){
    var fs=[].slice.call(el.files),out=[],n=0;if(!fs.length)return;
    fs.forEach(function(f,i){var done=function(d){out[i]=d;if(++n===fs.length)cb(out)};if(sharp)IGImg.read(f,done);else{var r=new FileReader();r.onload=function(){done(r.result)};r.readAsDataURL(f)}})})}
  file($('iAvatar'),function(o){avatar=o[0];render()},1);
  $('iAvatarDel').onclick=function(){avatar=null;$('iAvatar').value='';$('iAvatar').dispatchEvent(new Event('change'));render()};
  file($('iPhotos'),function(o){photos=o;if(S.count<o.length){S.count=o.length;$('iCount').value=o.length}idx=0;render()});
  document.querySelectorAll('.editor input:not([type=file]),.editor textarea').forEach(function(e){
    e.addEventListener('input',function(){read();render()})});
  var x0=null,m=$('media');
  m.addEventListener('pointerdown',function(e){x0=e.clientX});
  m.addEventListener('pointerup',function(e){if(x0===null)return;var dx=e.clientX-x0;x0=null;
    if(dx<-40)go(idx+1);else if(dx>40)go(idx-1)});
  $('like').onclick=function(){this.classList.toggle('on')};
  $('reset').onclick=load;
  $('savePng').onclick=function(){
    var b=this;b.disabled=true;var t=b.textContent;b.textContent='저장 중...';
    var run=function(){IGImg.capture($('post'),{scale:8,backgroundColor:'#ffffff',logging:false}).then(function(c){
      c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);
        a.download='instagram-post.png';document.body.appendChild(a);a.click();a.remove();
        setTimeout(function(){URL.revokeObjectURL(a.href)},2000);b.disabled=false;b.textContent=t},'image/png')
    }).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장에 실패했습니다.')})};
    (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(run)};
  load();
})();

document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
