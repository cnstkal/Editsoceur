(function(){
var $=function(i){return document.getElementById(i)};
var DEF={iHl:'퇴역 신청 반려 잇따라…센티넬 복무 강제 논란 재점화',iT1:'KBN 뉴스데스크',iT2:'퇴역 신청 반려 잇따라…논란 재점화',iLg:'KBN',iLv:'LIVE',iL1:'KBN',iL2:'NEWS',iHz:'83',iBc:'#2a4790'};
var TG={iTagOn:true,iLogoOn:true,iLowOn:true,iDot:false};
var CX=0.965,C1=0.958,C2=0.8645,photo='',STORE='editsoceur-broadcast-v1';
function load(){try{return JSON.parse(localStorage.getItem(STORE)||'null')}catch(e){return null}}
function save(){var o={};Object.keys(DEF).forEach(function(k){o[k]=$(k).value});Object.keys(TG).forEach(function(k){o[k]=$(k).checked});try{localStorage.setItem(STORE,JSON.stringify(o))}catch(e){}}
function fill(o){Object.keys(DEF).forEach(function(k){$(k).value=o&&o[k]!=null?o[k]:DEF[k]});Object.keys(TG).forEach(function(k){$(k).checked=o&&o[k]!=null?o[k]:TG[k]})}
function cover(){var im=$('vImg');if(!photo||!im.naturalWidth)return;var s=Math.max(1920/im.naturalWidth,1080/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;
im.style.cssText='width:'+w+'px;height:'+h+'px;left:'+(1920-w)/2+'px;top:'+(1080-h)/2+'px'}
/* 원본처럼 장평을 좁힌 글자에 맞춰 띠 너비 계산 */
function cond(el,t){el.textContent='';var i=document.createElement('i');i.textContent=t;el.appendChild(i)}
/* 글자 기준선 위치를 직접 재서 맞춤 → 사파리·크롬 어디서든 같은 높이 */
function base(e){var m=document.createElement('small');m.style.cssText='display:inline-block;width:0;height:0;padding:0;margin:0;border:0;vertical-align:baseline';e.appendChild(m);var y=m.offsetTop;e.removeChild(m);return y}
function put(e,y){if(!e||!e.offsetParent)return;e.style.top='0px';e.style.top=(y-base(e))+'px'}
function wid(e,w,origin){e.style.transform='none';var o=e.offsetWidth;if(o)e.style.transform='scaleX('+(w/o)+')'}
function layout(){
  [[$('vT1'),C1,39],[$('vT2'),C2,44]].forEach(function(a){var el=a[0],i=el.firstChild;if(!i)return;i.style.transform='scaleX('+a[1]+')';el.style.width=Math.ceil(i.offsetWidth*a[1]+25)+'px';put(i,a[2])});
  wid($('vL1'),117);wid($('vL2'),117);put($('vL1'),65);put($('vL2'),106);
  wid($('vLg'),135);wid($('vLv'),63);put($('vLg'),110);put($('vLv'),144);
  var hl=$('vHl'),fs=parseFloat(hl.style.fontSize)||83;hl.style.transform='none';var room=hl.parentNode.clientWidth-85,w=hl.offsetWidth*CX;hl.style.transform='scaleX('+(w>room&&room>0?CX*room/w:CX)+')';put(hl,69+.5422*fs);
}
/* 글꼴(쓰는 글자 묶음까지) 다 받은 뒤 다시 배치 */
function needFonts(){if(!document.fonts||!document.fonts.load)return Promise.resolve();var k=$('iHl').value+$('iT1').value+$('iT2').value,l=$('iL1').value+$('iLg').value,n=$('iL2').value+$('iLv').value;
  return Promise.all([document.fonts.load('700 40px "Noto Sans KR"',k||'가'),document.fonts.load('700 40px Montserrat',l||'A'),document.fonts.load('400 40px Montserrat',n||'A')]).catch(function(){})}
function render(){
$('bc').style.setProperty('--bc',$('iBc').value||DEF.iBc);var hx=($('iBc').value||DEF.iBc).replace('#',''),rgb=[0,2,4].map(function(i){return parseInt(hx.substr(i,2),16)||0}),dk=[15,5,50];$('bc').style.setProperty('--bt','rgb('+rgb.map(function(v,i){return Math.round(v*.5+dk[i]*.5)}).join(',')+')');
cond($('vT1'),$('iT1').value);cond($('vT2'),$('iT2').value);
$('vT1').style.display=$('iT1').value?'':'none';$('vT2').style.display=$('iT2').value?'':'none';
$('vLg').textContent=$('iLg').value;$('vLv').textContent=$('iLv').value;$('vLv').className=$('iDot').checked?'dot':'';
$('vL1').textContent=$('iL1').value;$('vL2').textContent=$('iL2').value;
var hl=$('vHl');hl.textContent=$('iHl').value.replace(/\n/g,' ');hl.style.fontSize=(parseFloat($('iHz').value)||69)+'px';
/* 자막이 칸보다 길면 가로로만 살짝 줄여서 한 줄 유지 */

$('vTag').classList.toggle('off',!$('iTagOn').checked);$('vLogo').classList.toggle('off',!$('iLogoOn').checked);$('vLow').classList.toggle('off',!$('iLowOn').checked);
$('vPh').classList.toggle('off',!photo);
layout();fit();save();needFonts().then(layout)}
function fit(){var box=$('fit'),s=box.clientWidth/1920;$('bc').style.transform='scale('+s+')';box.style.height=1080*s+'px'}
Object.keys(DEF).concat(Object.keys(TG)).forEach(function(k){$(k).addEventListener('input',render);$(k).addEventListener('change',render)});
$('iPh').addEventListener('change',function(){var f=this.files&&this.files[0];if(!f){photo='';$('vImg').removeAttribute('src');render();return}
if(photo&&photo.indexOf('blob:')===0)URL.revokeObjectURL(photo);photo=URL.createObjectURL(f);$('vImg').src=photo});
$('vImg').addEventListener('load',function(){cover();render()});
/* 사진 삭제 버튼(upl.js 카드) 대응: 입력이 비면 사진도 지움 */
new MutationObserver(function(){}).observe(document.body,{childList:true});
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.upl-del'))setTimeout(function(){if(!$('iPh').files||!$('iPh').files.length){photo='';$('vImg').removeAttribute('src');render()}},50)});
var tabs=document.querySelectorAll('#seg button'),pns=document.querySelectorAll('.ps-pn');
tabs.forEach(function(b,i){b.onclick=function(){tabs.forEach(function(x,j){x.classList.toggle('on',i===j)});pns.forEach(function(p,j){p.hidden=i!==j})}});
$('reset').onclick=function(){fill(null);render()};
$('savePng').onclick=function(){var b=this,t=b.textContent,bc=$('bc'),old=bc.style.transform;b.disabled=true;b.textContent='저장 중...';bc.style.transform='none';
needFonts().then(function(){return document.fonts&&document.fonts.ready}).then(function(){layout();return html2canvas(bc,{scale:1,width:1920,height:1080,windowWidth:2200,backgroundColor:null,useCORS:true,logging:false})}).then(function(c){bc.style.transform=old;
c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='broadcast.png';document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t},'image/png')
}).catch(function(e){bc.style.transform=old;b.disabled=false;b.textContent=t;alert('저장 실패: '+(e&&e.message||e))})};
addEventListener('resize',fit);if(document.fonts){if(document.fonts.ready)document.fonts.ready.then(layout);if(document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',function(){layout()})}
fill(load());render();
})();
