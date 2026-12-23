(function(){
var $=function(i){return document.getElementById(i)};
var DEF={iHl:'퇴역 신청 반려 잇따라…센티넬 복무 강제 논란 재점화',iT1:'KBN 뉴스데스크',iT2:'퇴역 신청 반려 잇따라…논란 재점화',iLg:'KBN',iLv:'LIVE',iL1:'KBN',iL2:'NEWS',iHz:'83',iBc:'#2a4790'};
var TG={iTagOn:true,iLogoOn:true,iLowOn:true,iDot:false};
var CX=1.07,C1=0.958,C2=0.8774,photo='',STORE='editsoceur-broadcast-v1';
function load(){try{return JSON.parse(localStorage.getItem(STORE)||'null')}catch(e){return null}}
function save(){var o={};Object.keys(DEF).forEach(function(k){o[k]=$(k).value});Object.keys(TG).forEach(function(k){o[k]=$(k).checked});try{localStorage.setItem(STORE,JSON.stringify(o))}catch(e){}}
function fill(o){Object.keys(DEF).forEach(function(k){$(k).value=o&&o[k]!=null?o[k]:DEF[k]});Object.keys(TG).forEach(function(k){$(k).checked=o&&o[k]!=null?o[k]:TG[k]})}
function cover(){var im=$('vImg');if(!photo||!im.naturalWidth)return;var s=Math.max(1920/im.naturalWidth,1080/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;
im.style.cssText='width:'+w+'px;height:'+h+'px;left:'+(1920-w)/2+'px;top:'+(1080-h)/2+'px'}
/* 원본처럼 장평을 좁힌 글자에 맞춰 띠 너비 계산 */
var NK='"Noto Sans KR","Apple SD Gothic Neo",sans-serif',MS='Montserrat,"Noto Sans KR",sans-serif';
function cond(){}
/* 글자를 캔버스에 직접 그림 (y = 글자 기준선) */
function layout(){
  var cv=$('vTx'),x=cv.getContext('2d');x.clearRect(0,0,1920,1080);x.textBaseline='alphabetic';x.textAlign='left';
  function tx(t,font,col,ox,by,sx){x.save();x.font=font;x.fillStyle=col;x.translate(ox,by);x.scale(sx,1);x.fillText(t,0,0);x.restore()}
  /* 잉크(실제 글자 모양) 폭을 w로 맞추고 왼쪽 끝을 left에 */
  function iw(t){var m=x.measureText(t);return (m.actualBoundingBoxLeft||0)+(m.actualBoundingBoxRight||m.width)||1}
  function ink(t,font,col,left,by,w,right,ref){if(!t)return;x.save();x.font=font;var m=x.measureText(t),L=m.actualBoundingBoxLeft||0,R=m.actualBoundingBoxRight||m.width,s=w/(ref?iw(ref):(L+R)||1);
    var ox=right!=null?right-R*s:left+L*s;x.fillStyle=col;x.translate(ox,by);x.scale(s,1);x.fillText(t,0,0);x.restore();return ox-L*s}
  if($('iTagOn').checked){
    [[$('vT1'),$('iT1').value,'700 31px '+NK,'#fff',C1,35],[$('vT2'),$('iT2').value,'700 37px '+NK,'#0b0d1a',C2,39]].forEach(function(a){
      var el=a[0],t=a[1];el.style.display=t?'':'none';if(!t)return;x.font=a[2];var m=x.measureText(t),r=(m.actualBoundingBoxRight||m.width);el.style.width=Math.ceil(13+r*a[4]+14)+'px';
      tx(t,a[2],a[3],71+13,55+el.offsetTop+a[5],a[4])})
  }
  if($('iLowOn').checked){
    var fs=parseFloat($('iHz').value)||83,t=$('iHl').value.replace(/\n/g,' '),f='800 '+fs+'px '+NK;x.font=f;var w=x.measureText(t).width*CX,room=1573-71;
    tx(t,f,'#10131f',272+40,893+69+.3614*fs,w>room?CX*room/w:CX);
    ink($('iL1').value,'700 53px '+MS,'#ecf0f9',125,959,108);ink($('iL2').value,'400 38px '+MS,'#f3f6fb',125.5,1000,107);
  }
  if($('iLogoOn').checked){
    x.save();x.globalAlpha=.8;var dot=$('iDot').checked;
    ink($('iLg').value,'700 64px '+MS,'#fff',0,111,125,1839,'KBN');
    ink($('iLv').value,'400 30px '+MS,'#fff',0,145,59,dot?1820:1838,'LIVE');
    if(dot){x.globalAlpha=1;x.fillStyle='#f0303a';x.beginPath();x.arc(1832,135,5.5,0,7);x.fill()}
    x.restore();
  }
}
/* 글꼴(쓰는 글자 묶음까지) 다 받은 뒤 다시 배치 */
function needFonts(){if(!document.fonts||!document.fonts.load)return Promise.resolve();var k=$('iHl').value+$('iT1').value+$('iT2').value,l=$('iL1').value+$('iLg').value,n=$('iL2').value+$('iLv').value;
  return Promise.all([document.fonts.load('700 40px "Noto Sans KR"',k||'가'),document.fonts.load('800 40px "Noto Sans KR"',k||'가'),document.fonts.load('700 40px Montserrat',l||'A'),document.fonts.load('400 40px Montserrat',n||'A')]).catch(function(){})}
function render(){
$('bc').style.setProperty('--bc',$('iBc').value||DEF.iBc);var hx=($('iBc').value||DEF.iBc).replace('#',''),rgb=[0,2,4].map(function(i){return parseInt(hx.substr(i,2),16)||0}),dk=[15,5,50];$('bc').style.setProperty('--bt','rgb('+rgb.map(function(v,i){return Math.round(v*.5+dk[i]*.5)}).join(',')+')');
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
