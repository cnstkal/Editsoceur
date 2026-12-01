(function(){
var $=function(i){return document.getElementById(i)},cap=$('cap'),wrap=$('capWrap'),STORE='ed-calendar-v3',S,sel;
var COLORS=[['#0088ff','업무'],['#34c759','집'],['#cb30e0','개인'],['#af52de','휴일'],['#ff8d28','가족']],DAYS='일월화수목금토';
function pad(n){return(n<10?'0':'')+n}
function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function el(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
function read(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
function defaults(){return{ratio:'wide',month:'2025-09',today:'2025-09-01',week:1,year:'',title:'',events:[
 {title:'놀이',start:'2025-09-01',end:'2025-09-01',color:'#0088ff'},{title:'가족 모임',start:'2025-09-25',end:'2025-09-25',color:'#ff8d28'}]}}
function load(){
 S=read(STORE);
 if(!S||!Array.isArray(S.events)){S=defaults();var old=read('ed-calendar-v2');
  /* 이전 버전에서 직접 만든 일정은 이어받기 */
  if(Array.isArray(old))old.forEach(function(e){if(e.id.charAt(0)==='e')S.events.push({title:e.title,start:e.start,end:e.end,color:e.color})})}
}
/* 작업 영역 크기는 고정, 화면 크기는 배율로만 조절 */
function fit(){var tall=S.ratio==='tall',w=tall?393:874,s=wrap.clientWidth/w;cap.style.transform='scale('+s+')';wrap.style.height=(tall?852:491.625)*s+'px'}
function render(){
 var tall=S.ratio==='tall';cap.classList.toggle('tall',tall);wrap.classList.toggle('tall',tall);fit();
 var p=S.month.split('-'),y=+p[0],m=p[1]-1,first=(new Date(y,m,1).getDay()-S.week+7)%7,n=new Date(y,m+1,0).getDate(),weeks=Math.ceil((first+n)/7);
 $('year').textContent=S.year||y+'년';$('title').textContent=S.title||(m+1)+'월';
 var week=$('week');week.textContent='';
 for(var k=0;k<7;k++){var w=(k+S.week)%7;week.appendChild(el('span',w%6?'':'we',DAYS[w]))}
 var grid=$('grid');grid.textContent='';
 var css=getComputedStyle(cap),max=Math.max(1,Math.floor((grid.clientHeight/weeks-parseFloat(css.getPropertyValue('--date')))/parseFloat(css.getPropertyValue('--pitch')))),row;
 for(var i=0;i<weeks*7;i++){
  if(i%7===0){row=el('div','row');row.style.setProperty('--cols',Math.min(7,first+n-i));grid.appendChild(row)}
  var day=i-first+1;
  if(day<1||day>n){row.appendChild(el('span'));continue}
  var d=S.month+'-'+pad(day),b=el('button','day'+((i+S.week)%7%6?'':' we')+(d===S.today?' now':''));
  b.type='button';b.dataset.d=d;b.appendChild(el('b','',day));
  var list=S.events.filter(function(e){return e.start<=d&&d<=e.end}),shown=list.length>max?max-1:list.length;
  list.slice(0,shown).forEach(function(e){var v=el('i',e.color==='#af52de'?'ev holiday':'ev');v.style.setProperty('--c',e.color);v.appendChild(el('span','',e.title));b.appendChild(v)});
  if(list.length>shown)b.appendChild(el('small','','+'+(list.length-shown)));
  row.appendChild(b);
 }
 [].forEach.call(grid.querySelectorAll('.ev span'),function(t){t.parentNode.classList.toggle('long',t.scrollWidth>t.clientWidth)});
}
/* ===== 편집기: 보이는 달의 일정 목록 ===== */
function field(label,node,key){var l=el('label','',label);node.dataset.f=key;l.appendChild(node);return l}
function input(type,v){var i=el('input');i.type=type;i.value=v;return i}
function list(){
 var box=$('list');box.textContent='';
 S.events.forEach(function(e,i){
  if(e.start.slice(0,7)>S.month||e.end.slice(0,7)<S.month)return;
  var c=el('div','pe');c.dataset.i=i;
  var s=el('select');COLORS.forEach(function(x){var o=el('option','',x[1]);o.value=x[0];s.appendChild(o)});s.value=e.color;
  var r=el('div','r2');r.appendChild(field('시작',input('date',e.start),'start'));r.appendChild(field('종료',input('date',e.end),'end'));
  c.appendChild(field('제목',input('text',e.title),'title'));c.appendChild(r);c.appendChild(field('캘린더',s,'color'));
  var ops=el('div','ops'),x=el('button','xb','✕ 삭제');x.type='button';ops.appendChild(x);c.appendChild(ops);box.appendChild(c);
 });
}
function form(){
 $('iRatio').value=S.ratio;$('iMonth').value=S.month;$('iToday').value=S.today;$('iWeek').value=S.week;$('iYear').value=S.year;$('iTitle').value=S.title;
 sel=S.today.slice(0,7)===S.month?S.today:S.month+'-01';$('iDate').value=sel;list();render();
}
[['iRatio','ratio'],['iToday','today'],['iYear','year'],['iTitle','title']].forEach(function(p){$(p[0]).oninput=function(){S[p[1]]=this.value;persist();render()}});
$('iWeek').onchange=function(){S.week=+this.value;persist();render()};
$('iMonth').onchange=function(){if(!/^\d{4}-\d\d$/.test(this.value))return;S.month=this.value;persist();form()};
$('iDate').onchange=function(){if(this.value)sel=this.value};
function add(){
 S.events.push({title:'새로운 일정',start:sel,end:sel,color:'#0088ff'});
 if(sel.slice(0,7)!==S.month){S.month=sel.slice(0,7);$('iMonth').value=S.month}
 persist();list();render();
 var t=$('list').querySelector('[data-i="'+(S.events.length-1)+'"] input');if(t&&t.offsetParent){t.focus();t.select()}
}
$('addEv').onclick=add;
/* 프리뷰의 + 버튼은 일정 탭을 열고 추가 */
$('add').onclick=function(){[].forEach.call(document.querySelectorAll('.ps-seg button'),function(b){if(b.textContent==='일정')b.click()});add()};
$('today').onclick=function(){S.month=S.today.slice(0,7);persist();form()};
$('grid').onclick=function(e){var b=e.target.closest('.day');if(b){sel=b.dataset.d;$('iDate').value=sel}};
$('list').addEventListener('input',function(e){
 var c=e.target.closest('.pe'),f=e.target.dataset.f;if(!c||!f)return;
 var ev=S.events[+c.dataset.i],v=e.target.value;if((f==='start'||f==='end')&&!v)return;
 ev[f]=v;
 if(ev.end<ev.start){if(f==='start')ev.end=v;else ev.start=v;c.querySelector('[data-f=start]').value=ev.start;c.querySelector('[data-f=end]').value=ev.end}
 persist();render();
});
$('list').addEventListener('click',function(e){var b=e.target.closest('.xb');if(!b)return;S.events.splice(+b.closest('.pe').dataset.i,1);persist();list();render()});
$('reset').onclick=function(){S=defaults();persist();form()};
/* ===== 투명 / 바탕만 / PNG 저장 ===== */
var mode='';
function setMode(m){mode=mode===m?'':m;cap.classList.toggle('tp',mode==='tp');cap.classList.toggle('bgonly',mode==='bgonly');
 $('modeT').classList.toggle('on',mode==='tp');$('modeBg').classList.toggle('on',mode==='bgonly')}
$('modeT').onclick=function(){setMode('tp')};$('modeBg').onclick=function(){setMode('bgonly')};
$('save').onclick=function(){
 var btn=this,text=btn.textContent,tall=S.ratio==='tall',t=cap.style.transform;btn.disabled=true;btn.textContent='저장 중...';
 (document.fonts?document.fonts.ready:Promise.resolve()).then(function(){cap.style.transform='none';
  return htmlToImage.toBlob(cap,{width:tall?393:874,height:tall?852:491.625,canvasWidth:tall?1179:5120,canvasHeight:tall?2556:2880,pixelRatio:1,cacheBust:true})})
 .then(function(blob){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='calendar-'+(tall?'iphone':'16x9')+(mode?'-'+mode:'')+'-'+Date.now()+'.png';
  document.body.appendChild(a);a.click();a.remove()})
 .catch(function(){alert('PNG 저장에 실패했습니다.')})
 .then(function(){cap.style.transform=t;fit();btn.disabled=false;btn.textContent=text});
};
addEventListener('resize',fit);
if(window.ResizeObserver)new ResizeObserver(fit).observe(wrap.parentNode);
load();form();
if(document.fonts)document.fonts.ready.then(render);
})();
