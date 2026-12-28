(function(){
var $=function(i){return document.getElementById(i)};
var D={ratio:'9:16',name:'시온이',title:'정인이💕',dday:false,ddayNum:'1000',bnOn:true,art:true,round:true,bg:'#ededed',me:'#a186ee',other:'#ffffff',ring:'#6c8cf0',avatar:'',
items:[
 {me:false,type:'date',text:'2026년 11월 16일 월요일'},
 {me:false,type:'text',text:'안녕하세요! 오늘 와주셔서 고마워요 :)',time:'오후 07:01'},
 {me:true,type:'text',text:'몇시부터 몇시였더라',time:'오후 02:44'},
 {me:true,type:'emoji',text:'🍀',time:'오후 02:44'},
 {me:true,type:'text',text:'8시부터야!',time:'오후 02:44'},
 {me:false,type:'text',text:'오케이 ㅎㅎㅎ',time:'오후 02:49'}
]};
var S;
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function fit(){var bu=$('bu'),w=bu.parentNode.clientWidth;bu.classList.toggle('wide',S.ratio==='16:9');bu.style.zoom=S.ratio==='16:9'&&w?w/960:'';}
function photoStyle(it){var w=277*(+it.isz||100)/100,h=(it.iw&&it.ih)?w*it.ih/it.iw:w*1.34;return 'width:'+Math.round(w)+'px;height:'+Math.round(h)+'px;background-image:url('+it.img+');background-size:cover;background-position:'+(50+(+it.ix||0))+'% '+(50+(+it.iy||0))+'%'}
function render(){
 var bu=$('bu');
 bu.style.setProperty('--bg',S.bg);bu.style.setProperty('--me',S.me);bu.style.setProperty('--other',S.other);bu.style.setProperty('--ring',S.ring);
 bu.classList.toggle('dday',!!(S.dday&&S.bnOn));bu.classList.toggle('noring',!S.art?true:!S.round);bu.classList.toggle('noround',!S.round);
 bu.classList.toggle('nb',!S.bnOn);
 $('vTitle').textContent=S.title;
 $('vBanner').textContent=S.dday?'D-'+S.ddayNum:'우리 다시 만날 수 있겠지?';
 $('subOn').classList.toggle('on',!!S.dday);$('subOff').classList.toggle('on',!S.dday);$('subSeg').hidden=!S.bnOn;$('ddayRow').hidden=!(S.bnOn&&S.dday);
 $('bn').classList.toggle('off',!S.bnOn);
 var h='';
 S.items.forEach(function(it){
  if(it.type==='date'){h+='<div class="dt"><span>'+esc(it.text)+'</span></div>';return}
  if(it.type==='typ'){h+='<div class="m typ'+(it.me?' me':'')+'" data-sec="'+(it.sec||1.5)+'"><div class="row"><div class="bb tb"><span class="dots"><i></i><i></i><i></i></span></div></div></div>';return}
  var tm=it.time?'<span class="tm">'+esc(it.time)+'</span>':'';
  var b=it.img&&!it.me?'<div class="bb ph" style="'+photoStyle(it)+'"></div>':
        it.type==='emoji'?'<div class="bb em">'+esc(it.text)+'</div>':'<div class="bb">'+esc(it.text)+'</div>';
  if(it.me)h+='<div class="m me"><div class="row">'+b+tm+'</div></div>';
  else h+='<div class="m'+(S.art?' art':'')+'"><div class="av"'+(S.avatar?' style="background-image:url('+S.avatar+')"':'')+'></div><div class="bd"><div class="nm"><span class="bg">ARTIST</span>'+esc(S.name)+'</div><div class="row">'+b+tm+'</div></div></div>';
 });
 $('msgs').innerHTML=h;fit();
}
function edRows(){
 var ops='<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div>';
 var who=function(it){return '<label>보낸 사람<select data-f="who"><option value="0"'+(!it.me?' selected':'')+'>'+esc(S.name)+'</option><option value="1"'+(it.me?' selected':'')+'>나</option></select></label>'};
 $('list').innerHTML=S.items.map(function(it,i){
  if(it.type==='date')return '<div class="pe" data-i="'+i+'"><label>날짜 구분선<input data-f="text" value="'+esc(it.text)+'"></label>'+ops+'</div>';
  if(it.type==='typ')return '<div class="pe" data-i="'+i+'"><div class="r2">'+who(it)+'<label>입력중 시간(초)<input data-f="sec" type="number" min="0.5" max="10" step="0.1" value="'+esc(it.sec||1.5)+'"></label></div><p class="note">💬 입력중… 효과 · 애니메이션에서만 보이고 PNG에는 나오지 않아요.</p>'+ops+'</div>';
  return '<div class="pe" data-i="'+i+'"><div class="r2">'+who(it)+'<label>시간<input data-f="time" value="'+esc(it.time||'')+'"></label></div>'+
   '<label>내용<textarea rows="2" data-f="text">'+esc(it.text||'')+'</textarea></label>'+
   (it.me?'':'<label class="file">사진 보내기<input type="file" accept="image/*" data-f="img"></label>')+
   (it.img&&!it.me?'<div class="imgc">'+
     '<label>사진 크기 <b>'+(+it.isz||100)+'%</b><input type="range" data-f="isz" min="20" max="160" step="5" value="'+(+it.isz||100)+'"></label>'+
     '<label>가로 위치 <b>'+(+it.ix||0)+'</b><input type="range" data-f="ix" min="-60" max="60" step="0.5" value="'+(+it.ix||0)+'"></label>'+
     '<label>세로 위치 <b>'+(+it.iy||0)+'</b><input type="range" data-f="iy" min="-40" max="40" step="0.5" value="'+(+it.iy||0)+'"></label>'+
     '<div class="ops"><button type="button" class="xb sm" data-a="ir">크기·위치 초기화</button><button type="button" class="xb sm" data-a="ri">사진 빼기</button></div></div>':'')+ops+'</div>';
 }).join('');
}
function rd(f,cb){if(!f)return;var r=new FileReader();r.onload=function(e){cb(e.target.result)};r.readAsDataURL(f)}
function shrink(f,cb){if(!f)return;rd(f,function(d){var im=new Image();im.onload=function(){var k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(/png|webp|gif/.test(f.type)?c.toDataURL('image/png'):c.toDataURL('image/jpeg',.95),c.width,c.height)};im.src=d})}
function init(){
 S=JSON.parse(JSON.stringify(D));
 $('iR').value=S.ratio;$('iBgPic').value='';$('iBgPic').dispatchEvent(new Event('change',{bubbles:true}));$('iName').value=S.name;$('iTitle').value=S.title;$('iDdayNum').value=S.ddayNum;
 $('iBnOn').checked=S.bnOn;$('iArt').checked=S.art;$('iAvatar').value='';
 $('iBg').value=S.bg;$('iMe').value=S.me;$('iOther').value=S.other;$('iRing').value=S.ring;
 edRows();render();
}
window.addEventListener('resize',fit);
window.BUBG='';$('iBgPic').addEventListener('change',function(){var f=this.files[0];if(!f){window.BUBG='';render();return}shrink(f,function(u){window.BUBG=u;render()})});
$('iR').addEventListener('change',function(){S.ratio=this.value;render()});
$('iName').addEventListener('input',function(){S.name=this.value;edRows();render()});
$('iTitle').addEventListener('input',function(){S.title=this.value;render()});
$('iDdayNum').addEventListener('input',function(){S.ddayNum=this.value;render()});
$('iBnOn').addEventListener('change',function(){S.bnOn=this.checked;render()});
$('iArt').addEventListener('change',function(){S.art=this.checked;S.round=this.checked;render()});
$('subOn').onclick=function(){S.dday=true;render()};
$('subOff').onclick=function(){S.dday=false;render()};
$('iAvatar').addEventListener('change',function(){rd(this.files[0],function(d){S.avatar=d;render()})});
$('clearImg').onclick=function(){S.avatar='';$('iAvatar').value='';render()};
[['iBg','bg'],['iMe','me'],['iOther','other'],['iRing','ring']].forEach(function(p){$(p[0]).addEventListener('input',function(){S[p[1]]=this.value;render()})});
document.querySelectorAll('[data-add]').forEach(function(b){b.onclick=function(){
 var k=b.dataset.add;
 S.items.push(k==='d'?{me:false,type:'date',text:'2026년 11월 16일 월요일'}:k==='t'?{me:false,type:'typ',sec:1.5}:{me:false,type:'text',text:'',time:''});
 edRows();render();window.scrollTo(0,document.body.scrollHeight);
}});
$('list').addEventListener('input',function(ev){var t=ev.target,pe=t.closest('.pe'),f=t.dataset.f;if(!pe||!f||f==='img'||f==='who')return;var it=S.items[+pe.dataset.i];
 if(t.type==='range'){it[f]=+t.value;var l=t.parentNode.querySelector('b');if(l)l.textContent=it[f]+(f==='isz'?'%':'');render();return}
 if(f==='sec')it.sec=Math.max(.5,Math.min(10,+t.value||1.5));else it[f]=t.value;
 render();
});
$('list').addEventListener('change',function(ev){var t=ev.target,pe=t.closest('.pe');if(!pe)return;var it=S.items[+pe.dataset.i];
 if(t.dataset.f==='who'){it.me=t.value==='1';edRows();render()}
 else if(t.dataset.f==='img'){shrink(t.files[0],function(u,w,h){it.img=u;it.iw=w;it.ih=h;it.isz=100;it.ix=0;it.iy=0;edRows();render()})}
});
$('list').addEventListener('click',function(ev){var b=ev.target.closest('[data-a]'),pe=ev.target.closest('.pe');if(!b||!pe)return;
 var i=+pe.dataset.i,a=b.dataset.a,it=S.items[i];
 if(a==='ri'){delete it.img;delete it.iw;delete it.ih;delete it.isz;delete it.ix;delete it.iy}
 else if(a==='ir'){it.isz=100;it.ix=0;it.iy=0}
 else if(a==='x')S.items.splice(i,1);
 else{var j=a==='u'?i-1:i+1;if(j<0||j>=S.items.length)return;var t=S.items[i];S.items[i]=S.items[j];S.items[j]=t}
 edRows();render();
});
$('reset').onclick=init;
$('savePng').onclick=function(){if(!window.html2canvas)return;var bu=$('bu'),z=bu.style.zoom;bu.style.zoom='';html2canvas(bu,{scale:4,useCORS:true,backgroundColor:S.bg}).then(function(c){bu.style.zoom=z;var a=document.createElement('a');a.download='bubble-'+(S.ratio==='16:9'?'16x9':'9x16')+'.png';a.href=c.toDataURL('image/png');a.click()})};
$('pvBtn').onclick=function(){var on=document.body.classList.toggle('pvmode');this.textContent=on?'편집 모드':'미리보기 모드'};
var ed=document.querySelector('.editor'),groups=[].slice.call(ed.querySelectorAll(':scope > .ps-pn')),bar=document.createElement('div');bar.className='ps-seg';
groups.forEach(function(g,i){var b=document.createElement('button');b.type='button';b.textContent=g.getAttribute('data-t');if(!i)b.className='on';b.onclick=function(){groups.forEach(function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i)})};bar.appendChild(b)});
ed.parentNode.insertBefore(bar,ed);
init();
})();
