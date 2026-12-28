(function(){
var $=function(id){return document.getElementById(id)};
var avatar='';
var initial=[
{me:false,text:'그게 전부예요 ㅋㅋ',translation:'それだけです笑',trOn:false,time:'',img:''},
{me:false,text:'가끔 그림을 그리기도 하는데',translation:'',trOn:false,time:'',img:''},
{me:false,text:'보여주고 싶어서',translation:'',trOn:false,time:'16:57',img:''},
{me:true,text:'완전 궁금해!!',translation:'',trOn:false,time:'16:57',img:''},
{me:false,text:'메이크업도 안지우고',translation:'',trOn:false,time:'',img:''},
{me:false,text:'왕창먹었다',translation:'',trOn:false,time:'16:58',img:''}
];
var messages=initial.map(function(m){return Object.assign({},m)});
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function bgAv(){return avatar?' style="background-image:url(&quot;'+avatar+'&quot;)"':''}

/* 편집 카드. 보낸 사람은 상대 아니면 나. 사진은 상대만 */
function renderEditor(){
 var n=messages.length,who=esc($('iName').value||'상대');
 $('messageList').innerHTML=messages.map(function(m,i){
  return '<div class="pe" data-index="'+i+'">'+
   '<label>보낸 사람<select data-field="me"><option value="0"'+(m.me?'':' selected')+'>'+who+'</option><option value="1"'+(m.me?' selected':'')+'>나</option></select></label>'+
   '<label>시간<input data-field="time" value="'+esc(m.time)+'" placeholder="예: 22:01"></label>'+
   '<label>내용<textarea data-field="text" rows="2" placeholder="메시지를 입력하세요">'+esc(m.text)+'</textarea></label>'+
   '<div class="ps-tg"><span>번역 줄 표시</span><label class="sw"><input type="checkbox" data-field="trOn"'+(m.trOn?' checked':'')+'><i></i></label></div>'+
   (m.trOn?'<label>번역<textarea data-field="translation" rows="2" placeholder="번역문을 입력하세요">'+esc(m.translation)+'</textarea></label>':'')+
   (m.me?'':'<label class="file">사진 첨부<input type="file" accept="image/*" data-field="img"></label>')+
   '<div class="ops"><button type="button" class="xb" data-move="-1"'+(i===0?' disabled':'')+'>↑</button>'+
   '<button type="button" class="xb" data-move="1"'+(i===n-1?' disabled':'')+'>↓</button>'+
   '<button type="button" class="xb del" data-delete="1">✕ 삭제</button></div></div>';
 }).join('');
 /* 다시 그려도 첨부한 사진 그림은 남김 */
 setTimeout(function(){[].forEach.call($('messageList').children,function(c){var m=messages[c.dataset.index],im=c.querySelector('.upl-th img'),t=c.querySelector('.upl-th span');if(m&&m.img&&!m.me&&im){im.src=m.img;t.hidden=true}})},60);
}

/* 미리보기: 같은 보낸 사람 + 같은 시간이면 한 묶음 */
function renderPreview(){
 var html='',color=$('iColor').value,name=$('iName').value;
 var fr=[],pt='';
 messages.forEach(function(m,i){fr.push(i===0||m.me!==messages[i-1].me||!!(m.time&&pt&&m.time!==pt));if(m.time)pt=m.time});
 function tmShown(i){if(!messages[i].time)return false;for(var j=i+1;j<messages.length&&!fr[j];j++)if(messages[j].time)return false;return true}
 messages.forEach(function(m,i){
  if(fr[i])html+=(i?'</div></div>':'')+'<div class="g'+(m.me?' me':'')+'">'+(m.me?'':'<div class="av"'+bgAv()+'></div>')+'<div class="gb">'+(m.me?'':'<div class="nm">'+esc(name)+'</div>');
  var tr=m.trOn&&m.translation,c=m.me?'#f3f4f7':color;
  var inner=m.img&&!m.me?'<div class="b im"><img src="'+m.img+'" alt=""></div>':'<div class="b'+(tr?' t':'')+'" style="--c:'+c+';--bd:'+c+'">'+esc(m.text)+(tr?'<div class="tr">'+esc(m.translation)+'</div>':'')+'</div>';
  html+='<div class="r">'+inner+(tmShown(i)?'<span class="tm">'+esc(m.time)+'</span>':'')+'</div>';
 });
 if(messages.length)html+='</div></div>';
 $('top').innerHTML=topHtml();
 $('ch').innerHTML=html;
 fitWide();
 var ib=$('ib'); ib.style.display=$('iInput').checked?'':'none';
 $('ipText').textContent=$('iInputTxt').value||'메시지를 입력해 주세요.';
 $('iInputTxt').closest('label').hidden=!$('iInput').checked;
}
function render(){renderEditor();renderPreview()}

function fitWide(){var wd=$('wd'),w=wd.parentNode.clientWidth;wd.classList.toggle('wide',$('iR').value==='16:9');wd.style.zoom=wd.classList.contains('wide')&&w?w/960:'';}
window.addEventListener('resize',fitWide);
SVG_BACK='<svg class="tbk" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4.5L7.500 12l7.500 7.500"/></svg>',
SVG_STAR='<svg class="tst" width="26" height="26" viewBox="0 0 24 24"><defs><linearGradient id="wsg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#f5b82e"/></linearGradient></defs><path d="M12 2l2.600 6.400L21 10.500l-5 4.300 1.600 6.700L12 17.800 6.400 21.500 8 14.800 3 10.500l6.400-2.100z" fill="url(#wsg)" stroke="#e8a420" stroke-width="1" stroke-linejoin="round"/></svg>',
SVG_VER='<svg class="tvf" width="22" height="22" viewBox="0 0 24 24"><path d="M12 1.500l2.700 1.900 3.300-.2 1.100 3.100 2.700 1.900-1 3.100 1 3.100-2.700 1.900-1.100 3.100-3.300-.2L12 22.500l-2.700-1.900-3.300.2-1.100-3.100-2.700-1.900 1-3.100-1-3.100 2.700-1.900L6 3.200l3.300.2z" fill="#4fc3e8"/><path d="M7.800 12.200l3 3 5.400-5.800" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>',
SVG_SEARCH='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.200" stroke-linecap="round"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/></svg>',
SVG_HEART='<svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 21S3 15 3 8.700A4.900 4.900 0 0 1 12 6.200 4.900 4.900 0 0 1 21 8.700C21 15 12 21 12 21z" fill="#5cc8c9"/></svg>';
function topHtml(){
 return '<div class="tb">'+SVG_BACK+'<div class="tav"'+bgAv()+'></div><b class="tn">'+esc($('iName').value)+'</b>'+SVG_STAR+SVG_VER+'<span class="sp"></span>'+SVG_SEARCH+'<span class="dots"><i></i><i></i><i></i></span></div>'+
 '<div class="rx"><span class="rxc">'+SVG_HEART+'+1</span></div>'+
 '<div class="dt"><i></i><span>'+esc($('iDate').value)+'</span><i></i></div>';
}

/* 편집 이벤트 */
function at(t){var c=t.closest('.pe');return c?+c.dataset.index:-1}
$('messageList').addEventListener('input',function(e){
 var t=e.target,m=messages[at(t)],f=t.dataset.field;if(!m||!f||t.type==='checkbox'||t.type==='file'||f==='me')return;
 m[f]=t.value;renderPreview();
});
$('messageList').addEventListener('change',function(e){
 var t=e.target,m=messages[at(t)],f=t.dataset.field;if(!m||!f)return;
 if(f==='me'){m.me=t.value==='1';render()}
 else if(f==='trOn'){m.trOn=t.checked;if(m.trOn&&!m.translation)m.translation='번역 내용';render()}
 else if(f==='img'){var file=t.files[0];if(!file){m.img='';renderPreview();return}var r=new FileReader();r.onload=function(ev){m.img=ev.target.result;renderPreview()};r.readAsDataURL(file)}
});
$('messageList').addEventListener('click',function(e){
 var b=e.target.closest('button[data-move],button[data-delete]');if(!b||b.disabled)return;var i=at(b);
 if(b.dataset.delete){messages.splice(i,1)}else{var j=i+Number(b.dataset.move);if(j<0||j>=messages.length)return;var x=messages[i];messages[i]=messages[j];messages[j]=x}
 render();
});
$('addMessage').onclick=function(){messages.push({me:false,text:'',translation:'',trOn:false,time:'',img:''});render();var c=$('messageList').lastElementChild;c.scrollIntoView({behavior:'smooth',block:'center'});c.querySelector('[data-field="text"]').focus()};
$('iName').addEventListener('change',renderEditor);
$('iR').addEventListener('change',renderPreview);
$('iColor').addEventListener('input',renderPreview);
['iInput','iName','iDate','iInputTxt'].forEach(function(i){$(i).addEventListener($(i).type==='checkbox'?'change':'input',function(){renderPreview()})});
$('iAvatar').addEventListener('change',function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(e){avatar=e.target.result;renderPreview()};r.readAsDataURL(f)});
$('reset').onclick=function(){messages=initial.map(function(m){return Object.assign({},m)});avatar='';$('iAvatar').value='';$('iColor').value='#c6eff5';$('iR').value='9:16';$('iInput').checked=true;$('iInputTxt').value='메시지를 입력해 주세요.';$('iName').value='WooSeok';$('iDate').value='2024.05.09. 목요일';render()};
$('savePng').onclick=function(){if(!window.html2canvas)return;var wd=$('wd'),z=wd.style.zoom,wide=$('iR').value==='16:9';wd.style.zoom='';capChat(wd,{scale:8,useCORS:true,backgroundColor:null}).then(function(c){wd.style.zoom=z;var a=document.createElement('a');a.download='weversedm-'+(wide?'16x9':'9x16')+'.png';a.href=c.toDataURL('image/png');a.click()})};
$('pvBtn').onclick=function(){var on=document.body.classList.toggle('pvmode');this.textContent=on?'편집 모드':'미리보기 모드'};
var ed=document.querySelector('.editor'),groups=[].slice.call(ed.querySelectorAll(':scope > .ps-pn')),bar=document.createElement('div');bar.className='ps-seg dm-tabs';
groups.forEach(function(g,i){var b=document.createElement('button');b.type='button';b.textContent=g.getAttribute('data-t');if(!i)b.className='on';b.onclick=function(){groups.forEach(function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i)})};bar.appendChild(b)});
ed.parentNode.insertBefore(bar,ed);
render();
})();
