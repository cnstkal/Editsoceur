(function(){
var $=function(i){return document.getElementById(i)},grid=$('grid'),sheet=$('sheet'),f=$('form').elements,KEY='ed-calendar-v2';
function pad(n){return(n<10?'0':'')+n}
function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
var now=new Date(),view,sel,query='',editing=null;
function sample(){return [['s1','놀이','2026-12-01','#0088ff'],['s2','크리스마스','2026-12-25','#af52de']].map(function(x){
 return{id:x[0],title:x[1],location:'',allDay:true,start:x[2],end:x[2],startTime:'09:00',endTime:'10:00',color:x[3],notes:''}})}
function load(k){try{var v=JSON.parse(localStorage.getItem(k));return Array.isArray(v)?v:null}catch(e){return null}}
/* v1에서 직접 만든 일정은 이어받고, 이전 예시 일정은 교체 */
var events=load(KEY)||sample().concat((load('ed-calendar-v1')||[]).filter(function(e){return e.id.charAt(0)==='e'}));
function save(){try{localStorage.setItem(KEY,JSON.stringify(events))}catch(e){}}
function match(e){return(e.title+' '+e.location+' '+e.notes).toLowerCase().indexOf(query)>-1}
function on(d){return events.filter(function(e){return e.start<=d&&d<=e.end&&(!query||match(e))})}
function render(){
 var y=view.getFullYear(),m=view.getMonth(),first=(view.getDay()+6)%7,n=new Date(y,m+1,0).getDate(),today=iso(new Date()),row;
 $('title').textContent=(m+1)+'월';$('year').textContent=y+'년';
 grid.textContent='';
 var weeks=Math.ceil((first+n)/7),css=getComputedStyle($('phone')),
  max=Math.max(1,Math.floor((grid.clientHeight/weeks-parseFloat(css.getPropertyValue('--date')))/parseFloat(css.getPropertyValue('--pitch'))));
 for(var i=0;i<weeks*7;i++){
  if(i%7===0){row=document.createElement('div');row.className='row';row.style.setProperty('--cols',Math.min(7,first+n-i));grid.appendChild(row)}
  var day=i-first+1;
  if(day<1||day>n){row.appendChild(document.createElement('span'));continue}
  var date=new Date(y,m,day),d=iso(date),list=on(d),b=document.createElement('button');
  b.type='button';b.dataset.d=d;
  b.className='day'+(i%7>4?' we':'')+(d===today?' now':'')+(d===sel?' sel':'')+(query&&!list.length?' dim':'');
  b.setAttribute('aria-label',date.toLocaleDateString('ko-KR',{month:'long',day:'numeric',weekday:'long'})+(list.length?', 일정 '+list.length+'개':''));
  b.setAttribute('aria-pressed',d===sel);
  b.innerHTML='<b>'+day+'</b>';
  var shown=list.length>max?max-1:list.length;
  list.slice(0,shown).forEach(function(e){var p=document.createElement('i'),t=document.createElement('span');
   p.className=e.color==='#af52de'?'ev holiday':'ev';p.style.setProperty('--c',e.color);t.textContent=e.title;p.appendChild(t);b.appendChild(p)});
  if(list.length>shown){var more=document.createElement('small');more.textContent='+'+(list.length-shown);b.appendChild(more)}
  row.appendChild(b);
 }
}
function show(d){var p=d.split('-');view=new Date(+p[0],p[1]-1,1);sel=d;render()}
function move(k){view=new Date(view.getFullYear(),view.getMonth()+k,1);var t=new Date();
 sel=iso(view.getFullYear()===t.getFullYear()&&view.getMonth()===t.getMonth()?t:view);render();
 if(grid.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)grid.animate([{opacity:0,transform:'translateY('+k*24+'px)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'})}

/* 월 이동: 위아래 스와이프, 휠, 방향키 */
var y0=null,swiped=false,wheelAt=0;
grid.addEventListener('pointerdown',function(e){y0=e.clientY;swiped=false});
addEventListener('pointerup',function(e){if(y0===null)return;var dy=e.clientY-y0;y0=null;if(Math.abs(dy)>45){swiped=true;move(dy<0?1:-1)}});
addEventListener('pointercancel',function(){y0=null});
grid.addEventListener('wheel',function(e){e.preventDefault();var t=Date.now();if(Math.abs(e.deltaY)<10)return;if(t-wheelAt>250)move(e.deltaY>0?1:-1);wheelAt=t},{passive:false});
addEventListener('keydown',function(e){if(sheet.open||e.target.tagName==='INPUT')return;if(e.key==='PageDown')move(1);if(e.key==='PageUp')move(-1)});
/* 날짜 선택, 선택된 날짜를 다시 누르면 편집 */
grid.addEventListener('click',function(e){var b=e.target.closest('.day');if(!b||swiped&&e.detail){swiped=false;return}
 var d=b.dataset.d;if(d===sel){open(on(d)[0],d);return}
 sel=d;render();grid.querySelector('[data-d="'+d+'"]').focus({preventScroll:true})});
$('today').onclick=function(){show(iso(new Date()))};

/* 검색: 별도 목록 없이 월 화면에서 일치하는 날짜만 강조 */
function closeSearch(){query='';$('q').value='';$('search').hidden=true;$('bar').hidden=false;render()}
$('find').onclick=function(){$('bar').hidden=true;$('search').hidden=false;$('q').focus()};
$('qClose').onclick=closeSearch;
$('q').oninput=function(){query=this.value.trim().toLowerCase();render()};
$('search').onsubmit=function(e){e.preventDefault();if(!query)return;
 var hit=events.filter(match).sort(function(a,b){return a.start<b.start?-1:1}),t=iso(view);
 var next=hit.filter(function(x){return x.start>=t})[0]||hit[hit.length-1];if(next)show(next.start);$('q').blur()};

/* 일정 추가·편집 시트 */
var FIELDS=['title','location','start','startTime','end','endTime','color','notes'];
function times(){f.startTime.hidden=f.endTime.hidden=f.allDay.checked;f.startTime.disabled=f.endTime.disabled=f.allDay.checked}
function open(ev,d){
 editing=ev||null;
 var v=ev||{title:'',location:'',allDay:false,start:d,end:d,startTime:'09:00',endTime:'10:00',color:'#0088ff',notes:''};
 FIELDS.forEach(function(k){f[k].value=v[k]});f.allDay.checked=v.allDay;times();f.end.setCustomValidity('');
 $('sheetTitle').textContent=ev?'일정 편집':'새로운 일정';$('delBox').hidden=!ev;
 var c=$('chips'),list=on(d);c.textContent='';
 if(list.length)list.concat(null).forEach(function(x){var b=document.createElement('button');b.type='button';
  b.textContent=x?x.title:'+ 새 일정';b.setAttribute('aria-pressed',x===editing);b.onclick=function(){open(x,d)};c.appendChild(b)});
 if(!sheet.open){sheet.show();lock(true);sheet.scrollTop=0}
}
/* 시트를 화면 틀 안에 띄우기 위해 비모달 + inert */
function lock(v){[].forEach.call($('phone').children,function(el){if(el!==sheet)el.inert=v})}
sheet.addEventListener('close',function(){lock(false)});
addEventListener('keydown',function(e){if(e.key==='Escape'&&sheet.open)sheet.close()});
$('add').onclick=function(){open(null,sel)};
$('cancel').onclick=function(){sheet.close()};
f.allDay.onchange=times;
f.start.onchange=function(){if(f.end.value<this.value)f.end.value=this.value};
['start','end','startTime','endTime'].forEach(function(k){f[k].addEventListener('input',function(){f.end.setCustomValidity('')})});
$('form').onsubmit=function(e){e.preventDefault();
 var v={id:editing?editing.id:'e'+Date.now(),allDay:f.allDay.checked};FIELDS.forEach(function(k){v[k]=f[k].value});
 if(v.end<v.start||!v.allDay&&v.end===v.start&&v.endTime<v.startTime){f.end.setCustomValidity('종료 시간은 시작 시간 이후여야 해요.');f.end.reportValidity();return}
 v.title=v.title.trim()||'새로운 일정';
 if(editing)events[events.indexOf(editing)]=v;else events.push(v);
 save();sheet.close();if(query)closeSearch();show(v.start)};
$('del').onclick=function(){events.splice(events.indexOf(editing),1);save();sheet.close();render()};
/* 화면 비율: 아이폰 세로 / 16:9 가로 (?ratio=16:9) */
var wide=/[?&]ratio=16(:|%3A)9/i.test(location.search);
function fit(){$('phone').style.setProperty('--s',Math.min(innerWidth/(wide?874:393),innerHeight/(wide?491.625:852)))}
function ratio(){fit();document.body.classList.toggle('wide',wide); $('ratio').setAttribute('aria-label',wide?'세로 화면으로 전환':'16:9 화면으로 전환')}
$('ratio').onclick=function(){wide=!wide;history.replaceState(null,'',wide?'?ratio=16:9':location.pathname);ratio();render()};
addEventListener('resize',function(){fit();if(view)render()});fit();ratio();
show(iso(now));
})();
