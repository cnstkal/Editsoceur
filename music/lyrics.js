(function(){
  var $=function(i){return document.getElementById(i)},STORE='music_lyrics_v2';
  var L=[['여기에 가사를 입력하세요','Type your lyrics here',0],['두 번째 줄은 이렇게 보여요','The second line looks like this',0],['세 번째 줄부터는 점점 흐려져요','From the third line it fades out',0],['멀어질수록 더 번져 보이고','The farther it is, the blurrier',0],['오른쪽 정렬도 쓸 수 있어요','Right-aligned lines work too',1],['마지막 줄까지 이어져요','It goes on to the last line',1]];
  var DEF={title:'곡 제목',artist:'아티스트',c1:'#5b4034',c2:'#252c45',c3:'#6e3b39',art:'',bg:'',auto:true,len:'3:34',vol:'40',pos:'32',act:1,fd:true,l:L.map(function(a){return{t:a[0],tr:a[1],r:a[2]}})};
  var S;
  function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function hsl(r,g,b){r/=255;g/=255;b/=255;var M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,h=0,s=0,d=M-m;if(d){s=l>.5?d/(2-M-m):d/(M+m);h=M===r?(g-b)/d+(g<b?6:0):M===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
  function hex(h,s,l){var a=s*Math.min(l,1-l);function f(n){var k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))}return'#'+[f(0),f(8),f(4)].map(function(v){return('0'+v.toString(16)).slice(-2)}).join('')}
  function pal(url,cb){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=c.height=32;var x=c.getContext('2d');x.drawImage(im,0,0,32,32);var d=x.getImageData(0,0,32,32).data,T=[0,0,0,0],B=[0,0,0,0],A=[0,0,0,0];
    for(var i=0;i<1024;i++){var r=d[i*4],g=d[i*4+1],b=d[i*4+2],t=i<512?T:B;t[0]+=r;t[1]+=g;t[2]+=b;t[3]++;var q=hsl(r,g,b),w=q[1]*q[1]*(1-Math.abs(q[2]-.5));A[0]+=r*w;A[1]+=g*w;A[2]+=b*w;A[3]+=w}
    function av(a){return a[3]?[a[0]/a[3],a[1]/a[3],a[2]/a[3]]:[90,90,90]}
    var t=hsl.apply(0,av(T)),b=hsl.apply(0,av(B)),a=hsl.apply(0,av(A));
    cb([hex(t[0],Math.min(.55,Math.max(.15,t[1])),Math.min(.36,Math.max(.18,t[2]*.7))),hex(b[0],Math.min(.5,Math.max(.12,b[1])),Math.min(.22,Math.max(.1,b[2]*.5))),hex(a[0],Math.min(.6,Math.max(.25,a[1])),Math.min(.42,Math.max(.25,a[2]*.8)))])};im.src=url}
  function auto(){if(!S.auto||!S.art)return;pal(S.art,function(p){S.c1=p[0];S.c2=p[1];S.c3=p[2];$('iC1').value=p[0];$('iC2').value=p[1];$('iC3').value=p[2];persist();render()})}
  function render(){
    $('mf').style.background='radial-gradient(90% 55% at 100% 62%,'+S.c3+' 0%,transparent 70%),linear-gradient(180deg,'+S.c1+' 0%,'+S.c2+' 100%)';
    $('mT').textContent=S.title;$('mA').textContent=S.artist;
    $('mArt').style.backgroundImage=S.art?'url('+S.art+')':'';
    var act=Math.max(0,Math.min(S.l.length-1,(+S.act||1)-1)),start=Math.max(0,act-1),h='';
    for(var i=start;i<S.l.length;i++){
      var x=S.l[i],d=i-act,st;
      if(d===0)st='color:#fff';
      else if(d===1||!S.fd)st='color:rgba(255,255,255,.6)';
      else{var bl=d<0?3.5:Math.min(9,(d-1)*2.4+1),op=d<0?.45:Math.max(.22,.55-(d-2)*.09);st='color:transparent;text-shadow:0 0 '+bl+'px rgba(255,255,255,'+op+')'}
      h+='<div class="ln'+(x.r?' r':'')+'" style="'+st+'">'+esc(x.t).replace(/\n/g,'<br>')+(x.tr?'<div class="tr">'+esc(x.tr)+'</div>':'')+'</div>'}
    $('mL').innerHTML=h;var dw=$('dwell');if(!dw.contains(document.activeElement))dwell()}
  function list(){
    $('el').innerHTML=S.l.map(function(x,i){return '<div class="pe" data-i="'+i+'"><label>'+(i+1)+'번 가사<textarea data-f="t" rows="2">'+esc(x.t)+'</textarea></label><label>번역(비우면 숨김)<input data-f="tr" value="'+esc(x.tr)+'"></label><label style="display:flex;align-items:center;gap:6px"><input type="checkbox" data-f="r"'+(x.r?' checked':'')+' style="width:auto;margin:0">오른쪽 정렬</label><div class="row"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>'}).join('')}
  var F=[['iT','title'],['iA','artist'],['iLen','len'],['iVol','vol'],['iPos','pos'],['iAct','act']];
  /* 영상 탭: 가사 한 줄마다 머무는 시간 */
  function dwell(){$('dwell').innerHTML=S.l.map(function(x,i){return '<label>'+(i+1)+'. '+esc(x.t.split('\n')[0].slice(0,14)||'(빈 줄)')+'<input type="number" min="0.5" step="0.5" data-i="'+i+'" value="'+esc(x.sec||3)+'"></label>'}).join('')}
  function load(reset){
    if(reset){try{localStorage.removeItem(STORE)}catch(e){}S=JSON.parse(JSON.stringify(DEF))}
    else{try{var v=localStorage.getItem(STORE);S=v?JSON.parse(v):JSON.parse(JSON.stringify(DEF));if(!S||!Array.isArray(S.l))throw 0}catch(e){S=JSON.parse(JSON.stringify(DEF))}}
    for(var k in DEF)if(S[k]===undefined)S[k]=DEF[k];
    F.forEach(function(a){$(a[0]).value=S[a[1]]});$('iFd').checked=!!S.fd;$('iAll').value='';$('iAuto').checked=!!S.auto;bgBox();list();render()}
  F.forEach(function(a){$(a[0]).addEventListener('input',function(){S[a[1]]=this.value;persist();render()})});
  $('iFd').addEventListener('change',function(){S.fd=this.checked;persist();render()});
  $('iArt').addEventListener('change',function(){var f=this.files[0];if(!f){S.art='';persist();render();return}var r=new FileReader();r.onload=function(){S.art=r.result;persist();render();auto()};r.readAsDataURL(f)});
  var E=$('el'),ix=function(e){return +e.target.closest('.pe').dataset.i};
  E.addEventListener('input',function(e){var f=e.target.dataset.f;if(!f||f==='r')return;S.l[ix(e)][f]=e.target.value;persist();render()});
  E.addEventListener('change',function(e){if(e.target.dataset.f!=='r')return;S.l[ix(e)].r=e.target.checked?1:0;persist();render()});
  E.addEventListener('click',function(e){var a=e.target.dataset.a;if(!a)return;var i=ix(e),m=S.l;
    if(a==='x')m.splice(i,1);else if(a==='u'&&i>0){var t=m[i];m[i]=m[i-1];m[i-1]=t}else if(a==='d'&&i<m.length-1){var t2=m[i];m[i]=m[i+1];m[i+1]=t2}
    persist();list();render()});
  function bgBox(){$('bgBox').hidden=!!S.auto;$('mArt').parentNode.dataset.bg=S.bg||''}
  $('iAuto').addEventListener('change',function(){S.auto=this.checked;persist();bgBox();if(window.VW)VW.redraw()});
  $('iBg').addEventListener('change',function(){var f=this.files[0];function put(u){S.bg=u;persist();bgBox();if(window.VW)VW.redraw()}if(!f){put('');return}var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var k=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);put(c.toDataURL('image/jpeg',.9))};im.src=r.result};r.readAsDataURL(f)});
  $('dwell').addEventListener('input',function(e){var i=e.target.dataset.i;if(i==null)return;S.l[+i].sec=e.target.value;persist()});
  $('iAll').addEventListener('input',function(){var v=this.value;if(!(+v>0))return;S.l.forEach(function(x){x.sec=v});persist();dwell()});
  $('addR').onclick=function(){S.l.push({t:'',tr:'',r:0});persist();list();render()};
  $('reset').onclick=function(){load(true)};
  $('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
    (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){
      return html2canvas($('mf'),{scale:4,useCORS:true,backgroundColor:null,logging:false})}).then(function(c){
      c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='music-lyrics.png';
        document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t},'image/png')
    }).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장에 실패했습니다.')})};
  document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
  load(false);
})();
