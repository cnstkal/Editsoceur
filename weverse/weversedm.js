(function(){
var $=function(id){return document.getElementById(id)};
var avatar='';
var initial=[
{name:'wasianboiiiii😛😛',start:true,text:'그게 전부예요 ㅋㅋ',translation:'それだけです笑',trOn:false,time:'',img:''},
{name:'',start:false,text:'가끔 그림을 그리기도 하는데',translation:'たまに絵描いたりするんだけど',trOn:false,time:'',img:''},
{name:'',start:false,text:'보여주고 싶어서',translation:'見せたくて',trOn:false,time:'22:01',img:''},
{name:'명재현',start:true,text:'나 공연 끝나자마자',translation:'',trOn:false,time:'',img:''},
{name:'',start:false,text:'허겁지겁 밥두공기에 김치찌개에 불닭하나 먹고왔어',translation:'',trOn:false,time:'16:57',img:''},
{name:'명재현',start:true,text:'메이크업도 안지우고',translation:'',trOn:false,time:'',img:''},
{name:'',start:false,text:'왕창먹었다',translation:'',trOn:false,time:'',img:''},
{name:'',start:false,text:'배불렁 움직이지도 못하게써',translation:'',trOn:false,time:'16:58',img:''}
];
var messages=initial.map(function(m){return Object.assign({},m)});
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function bgAv(){return avatar?' style="background-image:url(&quot;'+avatar+'&quot;)"':''}

/* 편집 카드 */
function renderEditor(){
 var root=$('messageList'),n=messages.length;
 root.innerHTML=messages.map(function(m,i){
  return '<div class="dm-edit-item" data-index="'+i+'">'+
   '<label class="chk"><input type="checkbox" data-field="start" data-kind="check"'+(m.start?' checked':'')+'>새 대화 그룹으로 시작 (보낸 사람 바뀜)</label>'+
   '<div class="r2"><label>보낸 사람 이름<input data-field="name" value="'+esc(m.name)+'" placeholder="이어쓰기면 비워두기"></label>'+
   '<label>시간<input data-field="time" value="'+esc(m.time)+'" placeholder="예: 22:01"></label></div>'+
   '<label>내용<textarea data-field="text" rows="3" placeholder="메시지를 입력하세요">'+esc(m.text)+'</textarea></label>'+
   '<label class="chk"><input type="checkbox" data-field="trOn" data-kind="check"'+(m.trOn?' checked':'')+'>번역 줄 표시</label>'+
   (m.trOn?'<label>번역<textarea data-field="translation" rows="2" placeholder="번역문을 입력하세요">'+esc(m.translation)+'</textarea></label>':'')+
   '<div class="photo-row">'+(m.img?'<span class="ph-ok">사진 첨부됨</span><button type="button" class="xb" data-a="imgdel" data-index="'+i+'">사진 빼기</button>':'<label class="ph-add">+ 사진 첨부<input type="file" accept="image/*" data-field="img" data-kind="file"></label>')+'</div>'+
   '<div class="ops"><button type="button" class="xb" data-move="-1" data-index="'+i+'"'+(i===0?' disabled':'')+'>↑</button>'+
   '<button type="button" class="xb" data-move="1" data-index="'+i+'"'+(i===n-1?' disabled':'')+'>↓</button>'+
   '<button type="button" class="xb del" data-delete="'+i+'">✕ 삭제</button></div>'+
   '</div>';
 }).join('');
}

/* 미리보기: 같은 보낸 사람 + 같은 시간이면 한 묶음, 시간이 1분이라도 바뀌면 이름·프로필을 다시 표시 */
function renderPreview(){
 var html='',open=false,showColor=$('iColor').value;
 /* 1차: 말풍선마다 새 그룹인지 먼저 정함 (같은 그룹이면 같이 올라옴) */
 var fr=[],pn='',pt='';
 messages.forEach(function(m,i){var nm=m.name||pn;fr.push(i===0||!!m.start||!!(m.name&&m.name!==pn)||!!(m.time&&pt&&m.time!==pt));pn=nm||pn;if(m.time)pt=m.time;});
 /* 같은 그룹 안에서 시간은 마지막 말풍선에만 표시 (같은 시간에 보낸 메시지는 한 덩어리) */
 function tmShown(i){if(!messages[i].time)return false;for(var j=i+1;j<messages.length&&!fr[j];j++)if(messages[j].time)return false;return true}
 var pName='';
 messages.forEach(function(m,i){
  var nm=m.name||pName;
  var fresh=fr[i];
  if(fresh){
   if(open) html+='</div></div>';
   html+='<div class="g"><div class="av"'+bgAv()+'></div><div class="gb">'+(nm?'<div class="nm">'+esc(nm)+'</div>':'');
   open=true;
  }
  var tr=m.trOn&&m.translation;
  var inner=m.img
    ? '<div class="b im"><img src="'+m.img+'" alt=""></div>'
    : '<div class="b'+(tr?' t':'')+'" style="--c:'+showColor+';--bd:'+showColor+'">'+esc(m.text)+(tr?'<div class="tr">'+esc(m.translation)+'</div>':'')+'</div>';
  html+='<div class="r">'+inner+(tmShown(i)?'<span class="tm">'+esc(m.time)+'</span>':'')+'</div>';
  pName=nm||pName;
 });
 if(open) html+='</div></div>';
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
$('messageList').addEventListener('input',function(e){
 var t=e.target,card=t.closest('.dm-edit-item');if(!card)return;
 var m=messages[Number(card.dataset.index)];if(!m)return;
 var field=t.dataset.field;if(!field||t.dataset.kind)return;
 m[field]=t.value;renderPreview();
});
$('messageList').addEventListener('change',function(e){
 var t=e.target,card=t.closest('.dm-edit-item');if(!card)return;
 var m=messages[Number(card.dataset.index)];if(!m)return;
 var field=t.dataset.field;
 if(t.dataset.kind==='check'){m[field]=t.checked;render();return}
 if(t.dataset.kind==='file'&&t.files[0]){var r=new FileReader();r.onload=function(ev){m.img=ev.target.result;render()};r.readAsDataURL(t.files[0]);}
});
$('messageList').addEventListener('click',function(e){
 var b=e.target.closest('button');if(!b||b.disabled)return;
 if(b.dataset.a==='imgdel'){messages[Number(b.dataset.index)].img='';render();return}
 if(b.dataset.delete!==undefined){messages.splice(Number(b.dataset.delete),1);render();return;}
 if(b.dataset.move!==undefined){var i=Number(b.dataset.index),t=i+Number(b.dataset.move);if(t<0||t>=messages.length)return;var x=messages[i];messages[i]=messages[t];messages[t]=x;render();}
});
$('addMessage').onclick=function(){messages.push({name:'',start:false,text:'',translation:'',trOn:false,time:'',img:''});render();var items=$('messageList').querySelectorAll('.dm-edit-item');items[items.length-1].scrollIntoView({behavior:'smooth',block:'center'});items[items.length-1].querySelector('[data-field="text"]').focus()};
$('addGroup').onclick=function(){messages.push({name:'새 이름',start:true,text:'',translation:'',trOn:false,time:'',img:''});render();var items=$('messageList').querySelectorAll('.dm-edit-item');items[items.length-1].scrollIntoView({behavior:'smooth',block:'center'})};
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
