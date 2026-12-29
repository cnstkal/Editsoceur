(function(){
var $=function(i){return document.getElementById(i)};
var DEF={
cat:'생활 · 문화',
title:'박성화, 결혼 소식 직접 전해…‘인생의 새로운 장’',
press:'레몬경제',
inp:'입력 2025.06.22 12:10',
up:'업데이트 2025.06.22 12:23',
rep:'코돌이 기자',
body:'15년째 활동 중인 박성화는 공개 연애 중이던 연인과 결혼을 준비 중인 것으로 알려졌다. 두 사람은 교제를 이어오며 서로에 대한 신뢰를 쌓아왔고, 최근 결혼을 결심한 것으로 전해졌다.\n\n소속사 측은 6일 “박성화가 오랜 시간 진지하게 만나온 연인과 평생을 함께하기로 약속했다”며 “구체적인 결혼 시기와 방식 등은 현재 조율 중인 단계”라고 밝혔다. 이어 “두 사람이 조용히 준비할 수 있도록 따뜻한 시선으로 지켜봐 주시길 부탁드린다”고 덧붙였다.\n\n박성화는 데뷔 이후 드라마와 영화, 예능을 넘나들며 꾸준히 활동을 이어온 배우로, 안정적인 연기력과 폭넓은 캐릭터 소화력으로 대중의 사랑을 받아왔다. 특히 최근 출연작이 잇따라 좋은 반응을 얻으며 다시 한 번 존재감을 입증하기도 했다.\n\n한편 박성화는 공개 연애 사실을 밝힌 이후에도 비교적 조용히 관계를 이어왔으며, 이번 결혼 소식이 전해지자 팬들과 업계 관계자들의 축하가 이어지고 있다.',
img:'',fs:'33'
};
var F={iFs:'fs',iCat:'cat',iTitle:'title',iPress:'press',iIn:'inp',iUp:'up',iRep:'rep',iBody:'body'};
var photos=[],phLoaded=false;
function savePh(){if(phLoaded&&window.psState)psState.set('photos',photos)}
(function loadPh(n){if(window.psState)psState.get('photos').then(function(v){if(v&&v.length&&!photos.length){photos=v;render()}phLoaded=true;savePh()});else if(n<50)setTimeout(function(){loadPh(n+1)},100);else phLoaded=true})(0);

function render(){
$('vCat').textContent=$('iCat').value;
$('vTitle').textContent=$('iTitle').value;
$('vPress').textContent=$('iPress').value;
$('vIn').textContent=$('iIn').value;
$('vUp').textContent=$('iUp').value;
$('vRep').textContent=$('iRep').value;
var fs=Math.max(12,Math.min(120,parseFloat($('iFs').value)||33));$('vBody').style.fontSize=fs+'px';$('vBody').style.lineHeight=Math.round(fs*1.64)+'px';
renderBody();
renderList();
fit();
}
function paras(){return $('iBody').value.split(/\n\s*\n/).filter(function(s){return s.trim()})}
function mkImg(p){
var f=document.createElement('div');f.className='fig';
var d=document.createElement('div');d.className='photo';
var i=document.createElement('img');i.alt='';i.onload=fit;i.src=p.src;d.appendChild(i);f.appendChild(d);
if(p.cap){var c=document.createElement('div');c.className='cap';c.textContent=p.cap;f.appendChild(c)}
return f;
}
function renderBody(){
savePh();
var b=$('vBody'),ps=paras();b.innerHTML='';
function put(n){photos.forEach(function(p){if(Math.min(p.after,ps.length)===n)b.appendChild(mkImg(p))})}
put(0);
ps.forEach(function(t,k){var d=document.createElement('div');d.className='bp';d.textContent=t;b.appendChild(d);put(k+1)});
}
function renderList(){
var L=$('phList'),n=paras().length;
if(L.contains(document.activeElement))return;
L.innerHTML='';
photos.forEach(function(p,idx){
var row=document.createElement('div');row.className='phrow';
var t=document.createElement('img');t.src=p.src;t.alt='';
var s=document.createElement('select');
for(var k=0;k<=n;k++){var o=document.createElement('option');o.value=k;o.textContent=k?k+'문단 뒤':'본문 맨 위';s.appendChild(o)}
s.value=Math.min(p.after,n);
s.onchange=function(){p.after=+s.value;renderBody();fit()};
var x=document.createElement('button');x.type='button';x.textContent='삭제';
x.onclick=function(){photos.splice(idx,1);render()};
var ci=document.createElement('input');ci.className='phcap';ci.placeholder='사진 설명 (선택)';ci.value=p.cap||'';
ci.oninput=function(){p.cap=ci.value;renderBody();fit()};
row.appendChild(t);row.appendChild(s);row.appendChild(x);row.appendChild(ci);L.appendChild(row);
});
}
function fit(){
var box=$('fit'),art=$('art'),col=$('col');
/* 폭은 비율대로(16:9 1920, 9:16 1080). 세로는 그 비율이 기본이고 글이 길면 더 늘어남 */
var tall=$('iRatio').value==='9:16',W=tall?1080:1920;col.style.width=W+'px';col.style.minHeight=(tall?1920:1080)+'px';
art.style.width=W+'px';
var bw=tall?Math.min(box.clientWidth,480):box.clientWidth,s=bw/art.offsetWidth;
art.style.transform='scale('+s+')';art.style.left=(box.clientWidth-bw)/2+'px';
box.style.height=art.offsetHeight*s+'px';
}
function fill(){
for(var k in F)$(k).value=DEF[F[k]];
photos=[];
render();
}
Object.keys(F).forEach(function(k){$(k).addEventListener('input',render)});
$('phAdd').onclick=function(){
var inp=document.createElement('input');inp.type='file';inp.accept='image/*';
inp.onchange=function(){var f=inp.files[0];if(!f)return;
var r=new FileReader();r.onload=function(){photos.push({src:r.result,after:0,cap:''});render()};r.readAsDataURL(f)};
inp.click();
};
$('reset').onclick=function(){$('iRatio').value='16:9';fill()};
$('iRatio').addEventListener('change',fit);

var tabs=document.querySelectorAll('#seg button'),pns=document.querySelectorAll('.ps-pn');
tabs.forEach(function(b,i){b.onclick=function(){
tabs.forEach(function(x,j){x.classList.toggle('on',i===j)});
pns.forEach(function(p,j){p.hidden=i!==j});
}});
$('pvBtn').onclick=function(){
var on=document.body.classList.toggle('pvmode');
this.textContent=on?'편집 모드':'미리보기 모드';
setTimeout(fit,0);
};

$('savePng').onclick=function(){
var art=$('art'),old=art.style.transform;
art.style.transform='none';
var col=$('col'),sc=Math.min(3,Math.sqrt(16e6/(col.offsetWidth*col.offsetHeight)));html2canvas(col,{scale:sc,backgroundColor:null,useCORS:true,width:col.offsetWidth,height:col.offsetHeight}).then(function(c){
art.style.transform=old;
var a=document.createElement('a');a.download='news.png';a.href=c.toDataURL('image/png');a.click();
}).catch(function(e){art.style.transform=old;alert('저장 실패: '+(e&&e.message||e))});
};

window.addEventListener('resize',fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
fill();
})();
