(function(){
var $=function(i){return document.getElementById(i)};
var DEF={
name:'미리일보',issue:'46번째 발행',date:'20XX.01.25 (금)',tag:'추위를 이겨낼 가슴 따뜻한 1월 소식들',
head:'미리센터 ‘임직원 봉사’ 성황리에 마무리',
body:'1월 임직원 봉사가 큰 호응 속에 마무리 되었습니다. 미리센터는 본 행사를 통해 지역사회와의 협력을 다질 수 있었습니다. 추후에도 지속적인 봉사를 통해 사회적 책임을 실천할 예정입니다. 이곳에 본 소식 관련 내용을 입력해 주세요.',
kick:'사내 문화 이야기',stitle:'경영지원팀의\n김미리 팀장\n특별 인터뷰',
sbody:'오늘은 경영지원팀의 김미리 팀장을 만나 특별한 이야기를 나누어 보았습니다. 김 팀장은 조직의 원활한 운영을 돕는 경영지원팀의 중요성을 강조하며, “모든 부서가 최고의 성과를 낼 수 있도록 지원하는 것이 우리의 역할”이라고 말했습니다. 김미리 팀장은 조직 내의 조화와 성장이라는 큰 그림을 그리며, 팀의 든든한 리더로서 매 순간 최선을 다하고 있었습니다.',
by:'윤미리 기자 yoon@miri.co.kr',note:'페이지 내 인물사진은 샘플이미지 입니다.',paper:'#e8e8e6'
};
var F={iName:'name',iIssue:'issue',iDate:'date',iTag:'tag',iHead:'head',iBody:'body',iKick:'kick',iSTitle:'stitle',iSBody:'sbody',iBy:'by',iNote:'note',iPaper:'paper'};
var T={vName:'iName',vIssue:'iIssue',vDate:'iDate',vTag:'iTag',vHead:'iHead',vBody:'iBody',vKick:'iKick',vSTitle:'iSTitle',vSBody:'iSBody',vBy:'iBy',vNote:'iNote'};
var raw={photo:'',person:''}; // 올린 원본 (data URL)

// html2canvas는 CSS filter를 못 그려서, 흑백은 캔버스로 직접 변환
function gray(src,cb){
 if(!src||!$('iGray').checked)return cb(src);
 var im=new Image();im.onload=function(){
  var c=document.createElement('canvas'),m=1600,s=Math.min(1,m/Math.max(im.width,im.height));
  c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
  var x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);
  var d=x.getImageData(0,0,c.width,c.height),p=d.data;
  for(var i=0;i<p.length;i+=4){var g=p[i]*.299+p[i+1]*.587+p[i+2]*.114;p[i]=p[i+1]=p[i+2]=g}
  x.putImageData(d,0,0);cb(c.toDataURL('image/png'));
 };im.onerror=function(){cb(src)};im.src=src;
}
function setImg(key){
 var box=$(key==='photo'?'vPhotoBox':'vPersonBox'),img=$(key==='photo'?'vPhoto':'vPerson');
 gray(raw[key],function(u){
  if(u)img.src=u;else img.removeAttribute('src');
  box.classList.toggle('has-img',!!u);fit();
 });
}
function render(){
 for(var v in T)$(v).textContent=$(T[v]).value;
 var np=$('np');
 np.style.setProperty('--paper',$('iPaper').value);
 np.classList.toggle('grain',$('iGrain').checked);
 $('vPersonBox').classList.toggle('off',!$('iPersonOn').checked);
 fit();
}
function fit(){
 var box=$('fit'),np=$('np'),s=box.clientWidth/1280;
 np.style.transform='scale('+s+')';
 box.style.height=np.offsetHeight*s+'px';
}
function fill(){
 for(var k in F)$(k).value=DEF[F[k]];
 $('iGray').checked=$('iGrain').checked=$('iPersonOn').checked=true;
 raw.photo=raw.person='';
 ['iPhoto','iPerson'].forEach(function(k){$(k).value=''});
 render();setImg('photo');setImg('person');
}
Object.keys(F).forEach(function(k){$(k).addEventListener('input',render)});
['iGrain','iPersonOn'].forEach(function(k){$(k).addEventListener('change',render)});
$('iGray').addEventListener('change',function(){setImg('photo');setImg('person')});
function load(file,key){
 if(!file||!/^image\//.test(file.type))return;
 var r=new FileReader();r.onload=function(){raw[key]=r.result;setImg(key)};r.readAsDataURL(file);
}
$('iPhoto').addEventListener('change',function(){load(this.files[0],'photo')});
$('iPerson').addEventListener('change',function(){load(this.files[0],'person')});
// 이미지 복사 후 Ctrl+V: 메인 사진으로 (하단 기사 탭을 보고 있으면 인물 사진으로)
document.addEventListener('paste',function(e){
 var it=[].slice.call((e.clipboardData||{}).items||[]).filter(function(x){return x.kind==='file'&&/^image\//.test(x.type)})[0];
 if(!it)return;e.preventDefault();
 var sub=!document.querySelectorAll('.ps-pn')[2].hidden;
 load(it.getAsFile(),sub?'person':'photo');
});
$('reset').onclick=fill;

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
 var np=$('np'),old=np.style.transform;
 np.style.transform='none';
 html2canvas(np,{scale:3,backgroundColor:$('iPaper').value,useCORS:true,width:1280,height:np.offsetHeight}).then(function(c){
  np.style.transform=old;
  var a=document.createElement('a');a.download=($('iName').value||'newspaper')+'.png';a.href=c.toDataURL('image/png');a.click();
 }).catch(function(){np.style.transform=old});
};
window.addEventListener('resize',fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
fill();
})();
