(function(){
var $=function(i){return document.getElementById(i)};
var D={ratio:'9:16',bg:'#ffffff',me:'#e8546a',other:'#f3f3f5',name:'민지',title:'민지',hint:'메시지 입력',avatar:'',chat:false,inputBar:true,
items:[
 {me:false,type:'date',text:'2026년 11월 15일'},
 {me:false,type:'text',text:'오늘 시간 괜찮아?',time:'오전 10:51'},
 {me:true,type:'text',text:'응 점심 이후에 가능해!',time:'오전 10:52'},
 {me:true,type:'text',text:'사진 예쁘다 ㅎㅎ',time:'오전 10:53'},
 {me:false,type:'text',text:'그럼 2시에 보자 🙌',time:'오전 10:54'}
]};
var S;
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function fit(){var fm=$('fm');fm.classList.toggle('wide',S.ratio==='16:9');var w=fm.parentNode.clientWidth;fm.style.zoom=S.ratio==='16:9'&&w?w/960:'';}
function picStyle(it){var w=220*(+it.isz||100)/100,r=(it.iw&&it.ih)?it.ih/it.iw:1.18;return 'background-image:url('+it.img+');width:'+w+'px;height:'+Math.round(w*r)+'px;transform:translate('+(+it.ix||0)+'%,'+(+it.iy||0)+'%)'}
function render(){
 var fm=$('fm');fm.style.background=S.bg;fm.style.setProperty('--me',S.me);fm.style.setProperty('--ot',S.other);fm.classList.toggle('chat-only',!!S.chat);$('ch').style.bottom=S.inputBar?'92px':'0px';
 $('vTitle').textContent=$('iTitle').value;$('vHint').textContent=$('iHint').value;$('fm').querySelector('.ib').hidden=!S.inputBar;if($('hintRow'))$('hintRow').hidden=!S.inputBar;
 var h='';
 S.items.forEach(function(it){
  if(it.type==='date'){h+='<div class="dt"><span>'+esc(it.text)+'</span></div>';return}
  if(it.type==='typ'){h+='<div class="m'+(it.me?' me':'')+' typ" data-sec="'+(it.sec||1.5)+'"><div class="row"><div class="bb tb"><span class="dots"><i></i><i></i><i></i></span></div></div></div>';return}
  var tm=(it.time?'<span class="tm">'+esc(it.time)+'</span>':'')+(it.me&&it.read?'<span class="read-mark">읽음</span>':'');
  var body=it.img&&!it.me?'<div class="pic" style="'+picStyle(it)+'"></div>':'<div class="bb">'+esc(it.text)+'</div>';
  if(it.me)h+='<div class="m me"><div class="row">'+body+tm+'</div></div>';
  else h+='<div class="m"><div class="av"'+(S.avatar?' style="background-image:url('+S.avatar+')"':'')+'></div><div class="bd"><div class="nm">'+esc(S.name)+'</div><div class="row">'+body+tm+'</div></div></div>';
 });
 $('msgs').innerHTML=h;fit();
}
function edRows(){
 var ops='<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div>';
 var who=function(it){return '<label>보낸 사람<select data-f="who"><option value="0"'+(!it.me?' selected':'')+'>'+esc(S.name||'상대')+'</option><option value="me"'+(it.me?' selected':'')+'>나</option></select></label>'};
 $('ed').innerHTML=S.items.map(function(it,i){
  if(it.type==='typ')return '<div class="pe" data-i="'+i+'"><div class="r2">'+who(it)+'<label>입력중 시간(초)<input data-f="sec" type="number" min="0.5" max="10" step="0.1" value="'+esc(it.sec||1.5)+'"></label></div><p style="font-size:12px;color:#888;margin:4px 0 0">💬 입력중… 효과 · 애니메이션에서만 보이고 PNG에는 나오지 않아요. 바로 다음 말풍선 직전에 표시돼요.</p>'+ops+'</div>';
  if(it.type==='date')return '<div class="pe" data-i="'+i+'"><label>날짜 구분선<input data-f="text" value="'+esc(it.text)+'"></label>'+ops+'</div>';
  return '<div class="pe" data-i="'+i+'"><div class="r2">'+who(it)+'<label>시간<input data-f="time" value="'+esc(it.time||'')+'"></label></div>'+
   '<label>내용<textarea rows="2" data-f="text">'+esc(it.text||'')+'</textarea></label>'+
   (it.me?'<label class="chk"><input type="checkbox" data-f="read"'+(it.read?' checked':'')+'>읽음 표시</label>':'<label class="file">사진 보내기<input type="file" accept="image/*" data-f="img"></label>')+
   (it.img&&!it.me?'<div class="imgc"><label>사진 크기 <b>'+(+it.isz||100)+'%</b><input type="range" data-f="isz" min="20" max="160" step="5" value="'+(+it.isz||100)+'"></label>'+
    '<label>가로 위치 <b>'+(+it.ix||0)+'</b><input type="range" data-f="ix" min="-60" max="60" step="0.5" value="'+(+it.ix||0)+'"></label>'+
    '<label>세로 위치 <b>'+(+it.iy||0)+'</b><input type="range" data-f="iy" min="-40" max="40" step="0.5" value="'+(+it.iy||0)+'"></label>'+
    '<div class="ops"><button type="button" class="xb sm" data-a="ir">크기·위치 초기화</button><button type="button" class="xb sm" data-a="ri">사진 빼기</button></div></div>':'')+ops+'</div>';
 }).join('');
}
function init(){
 S=JSON.parse(JSON.stringify(D));
 if($('iR'))$('iR').value=S.ratio;$('iBgPic').value='';$('iBgPic').dispatchEvent(new Event('change',{bubbles:true}));$('iName').value=S.name;$('iHint').value=S.hint;$('iTitle').value=S.title;$('iAvatar').value='';$('tInput').checked=S.inputBar;if($('hintRow'))$('hintRow').hidden=!S.inputBar;
 edRows();render();
}
if($('iR'))$('iR').addEventListener('change',function(){S.ratio=this.value;render()});
window.addEventListener('resize',fit);
window.FRBG='';$('iBgPic').addEventListener('change',function(){var f=this.files[0];if(!f){window.FRBG='';render();return}shrink(f,function(u){window.FRBG=u;render()})});
$('iName').addEventListener('input',function(){S.name=this.value;render()});
$('iHint').addEventListener('input',render);
$('iTitle').addEventListener('input',render);
$('tInput').addEventListener('change',function(){S.inputBar=this.checked;render()});
function rd(f,cb){if(!f)return;var r=new FileReader();r.onload=function(e){cb(e.target.result)};r.readAsDataURL(f)}
$('iAvatar').addEventListener('change',function(){rd(this.files[0],function(d){S.avatar=d;render()})});
if($('clearAv'))$('clearAv').onclick=function(){S.avatar='';$('iAvatar').value='';render()};
function shrink(f,cb){rd(f,function(d){var im=new Image();im.onload=function(){var k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(/png|webp|gif/.test(f.type)?c.toDataURL('image/png'):c.toDataURL('image/jpeg',.95),c.width,c.height)};im.src=d})}
document.querySelectorAll('[data-add]').forEach(function(b){b.onclick=function(){var k=b.dataset.add;S.items.push(k==='d'?{type:'date',text:'2026년 11월 15일'}:k==='t'?{type:'typ',me:false,sec:1.5}:{me:false,type:'text',text:'',time:''});edRows();render();window.scrollTo(0,document.body.scrollHeight)}});
$('ed').addEventListener('input',function(e){var t=e.target,f=t.dataset.f,pe=t.closest('.pe');if(!pe||!f||f==='img')return;var it=S.items[+pe.dataset.i];
 if(t.type==='range'){it[f]=+t.value;var l=t.parentNode.querySelector('b');if(l)l.textContent=it[f]+(f==='isz'?'%':'');render();return}
 if(f==='who')it.me=t.value==='me';else if(f==='read')it.read=t.checked;else if(f==='sec')it.sec=Math.max(.5,Math.min(10,+t.value||1.5));else it[f]=t.value;
 render();if(f==='who')edRows()});
$('ed').addEventListener('change',function(e){var t=e.target,pe=t.closest('.pe');if(!pe||t.dataset.f!=='img'||!t.files[0])return;shrink(t.files[0],function(u,w,h){var it=S.items[+pe.dataset.i];it.img=u;it.iw=w;it.ih=h;it.isz=100;it.ix=0;it.iy=0;edRows();render()})});
$('ed').addEventListener('click',function(e){var b=e.target.closest('[data-a]'),pe=e.target.closest('.pe');if(!b||!pe)return;var i=+pe.dataset.i,a=b.dataset.a,it=S.items[i];
 if(a==='ri'){delete it.img;delete it.iw;delete it.ih;delete it.isz;delete it.ix;delete it.iy}
 else if(a==='ir'){it.isz=100;it.ix=0;it.iy=0}
 else if(a==='x')S.items.splice(i,1);
 else{var j=a==='u'?i-1:i+1;if(j<0||j>=S.items.length)return;var t=S.items[i];S.items[i]=S.items[j];S.items[j]=t}
 edRows();render()});
$('reset').onclick=init;
$('savePng').onclick=function(){if(!window.html2canvas)return;var fm=$('fm'),z=fm.style.zoom;fm.style.zoom='';html2canvas(fm,{scale:4,useCORS:true,backgroundColor:'#fff'}).then(function(c){fm.style.zoom=z;var a=document.createElement('a');a.download='fromm-'+(S.ratio==='16:9'?'16x9':'9x16')+'.png';a.href=c.toDataURL('image/png');a.click()})};
$('pvBtn').onclick=function(){var on=document.body.classList.toggle('pvmode');this.textContent=on?'편집 모드':'미리보기 모드'};
var ed0=document.querySelector('.editor'),groups=[].slice.call(ed0.querySelectorAll(':scope > .ps-pn')),bar=document.createElement('div');bar.className='ps-seg';
groups.forEach(function(g,i){var b=document.createElement('button');b.type='button';b.textContent=g.getAttribute('data-t');if(!i)b.className='on';b.onclick=function(){groups.forEach(function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i)})};bar.appendChild(b)});
ed0.parentNode.insertBefore(bar,ed0);
init();
})();
