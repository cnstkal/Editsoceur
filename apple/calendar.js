(function(){
var $=function(i){return document.getElementById(i)},grid=$('grid'),sheet=$('sheet'),f=$('form').elements,KEY='ed-calendar-v1';
function pad(n){return(n<10?'0':'')+n}
function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
var now=new Date(),view,sel,query='',editing=null;
function sample(){var c=['#0088ff','#34c759','#cb30e0','#ff8d28'];
 return [[1,0],[3,1],[8,0],[8,2],[12,3],[15,1],[18,0],[18,2],[18,3],[22,1],[25,3],[29,2]].map(function(s,i){
  var d=iso(new Date(now.getFullYear(),now.getMonth(),s[0]));
  return{id:'s'+i,title:['회의','운동','저녁 약속','가족 모임'][s[1]],location:'',allDay:true,start:d,end:d,startTime:'09:00',endTime:'10:00',color:c[s[1]],notes:''}})}
var events;try{events=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!Array.isArray(events))events=sample();
/* 이전 영문 예시 일정은 한글로 */
var KO={Meeting:'회의',Workout:'운동',Dinner:'저녁 약속',Family:'가족 모임'};
events.forEach(function(e){if(e.id.charAt(0)==='s'&&KO.hasOwnProperty(e.title))e.title=KO[e.title]});
function save(){try{localStorage.setItem(KEY,JSON.stringify(events))}catch(e){}}
function match(e){return(e.title+' '+e.location+' '+e.notes).toLowerCase().indexOf(query)>-1}
function on(d){return events.filter(function(e){return e.start<=d&&d<=e.end&&(!query||match(e))})}
function render(){
 var y=view.getFullYear(),m=view.getMonth(),first=view.getDay(),n=new Date(y,m+1,0).getDate(),today=iso(new Date()),row;
 $('title').textContent=y+'년 '+(m+1)+'월';
 $('today').textContent=new Date().getDate()+'일 ('+'일월화수목금토'[new Date().getDay()]+')';
 grid.textContent='';
 for(var i=0;i<Math.ceil((first+n)/7)*7;i++){
  if(i%7===0){row=document.createElement('div');row.className='row';grid.appendChild(row)}
  var day=i-first+1;
  if(day<1||day>n){row.appendChild(document.createElement('span'));continue}
  var date=new Date(y,m,day),d=iso(date),list=on(d),b=document.createElement('button');
  b.type='button';b.dataset.d=d;
  b.className='day'+(i%7%6===0?' we':'')+(d===today?' now':'')+(d===sel?' sel':'')+(query&&!list.length?' dim':'');
  b.setAttribute('aria-label',date.toLocaleDateString('ko-KR',{month:'long',day:'numeric',weekday:'long'})+(list.length?', 일정 '+list.length+'개':''));
  b.setAttribute('aria-pressed',d===sel);
  b.innerHTML='<b>'+day+'</b><span class="dots"></span>';
  list.slice(0,3).forEach(function(e){var dot=document.createElement('i');dot.style.background=e.color;b.lastChild.appendChild(dot)});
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
function fit(){$('phone').style.setProperty('--s',Math.min((innerWidth-32)/874,(innerHeight-32)/491.625))}
function ratio(){document.body.classList.toggle('wide',wide);$('ratio').textContent=wide?'세로':'16:9';
 $('ratio').setAttribute('aria-label',wide?'세로 화면으로 전환':'16:9 화면으로 전환')}
$('ratio').onclick=function(){wide=!wide;history.replaceState(null,'',wide?'?ratio=16:9':location.pathname);ratio()};
addEventListener('resize',fit);fit();ratio();
show(iso(now));
})();
