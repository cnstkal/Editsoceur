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
var cur={photo:'',person:''},nat={photo:null,person:null};
var POS={photo:{x:50,y:50},person:{x:50,y:100}}; // 사진 안에서 보이는 위치 (%)
var SL={iPW:748,iPH:392,iPZ:100,iQW:205,iQH:300,iQZ:100};
var OUT={iPW:['oPW','px'],iPH:['oPH','px'],iPZ:['oPZ','%'],iQW:['oQW','px'],iQH:['oQH','px'],iQZ:['oQZ','%']};
function setImg(key){
 gray(raw[key],function(u){
  cur[key]=u||'';nat[key]=null;
  if(!u){layout();return}
  var im=new Image();im.onload=function(){nat[key]={w:im.naturalWidth,h:im.naturalHeight};layout()};im.src=u;
 });
}
// 사진 칸 크기·자리 반영 + 사진을 칸 안에 배치 (html2canvas가 object-fit을 못 그려서 background로 그림)
function box(key){
 if(key==='photo'){var top=$('iPPos').value==='top';return{el:$('vPhotoBox'),w:top?1156:+$('iPW').value,h:+$('iPH').value,z:+$('iPZ').value,cover:true}}
 return{el:$('vPersonBox'),w:+$('iQW').value,h:+$('iQH').value,z:+$('iQZ').value,cover:false};
}
function geo(key){
 var b=box(key),n=nat[key];if(!n)return null;
 var base=b.cover?Math.max(b.w/n.w,b.h/n.h):Math.min(b.w/n.w,b.h/n.h),k=base*b.z/100;
 return{b:b,bw:n.w*k,bh:n.h*k};
}
function place(key){
 var b=box(key),g=geo(key),el=b.el;
 el.classList.toggle('has-img',!!(cur[key]&&g));
 if(!cur[key]||!g){el.style.backgroundImage='none';return}
 var p=POS[key];
 el.style.backgroundImage='url("'+cur[key]+'")';
 el.style.backgroundSize=g.bw+'px '+g.bh+'px';
 el.style.backgroundPosition=((b.w-g.bw)*p.x/100)+'px '+((b.h-g.bh)*p.y/100)+'px';
}
function layout(){
 var pos=$('iPPos').value,m=document.querySelector('.np-main'),ph=$('vPhotoBox');
 m.classList.toggle('right',pos==='right');m.classList.toggle('top',pos==='top');
 m.style.gridTemplateColumns=pos==='top'?'':$('iPW').value+'px 1fr';
 ph.style.height=$('iPH').value+'px';
 var q=$('vPersonBox'),qw=+$('iQW').value,qp=$('iQPos').value;
 q.style.width=qw+'px';q.style.height=$('iQH').value+'px';q.style.right='auto';
 q.style.left=(qp==='right'?372-qw:qp==='center'?(372-qw)/2:0)+'px';
 for(var k in OUT)$(OUT[k][0]).textContent=$(k).value+OUT[k][1];
 place('photo');place('person');fit();
}
// 미리보기에서 사진을 끌어 보이는 부분 옮기기
function drag(key){
 var el=box(key).el,st=null;
 el.addEventListener('pointerdown',function(e){
  if(!geo(key))return;
  st={x:e.clientX,y:e.clientY,px:POS[key].x,py:POS[key].y};el.setPointerCapture(e.pointerId);e.preventDefault();
 });
 el.addEventListener('pointermove',function(e){
  if(!st)return;var g=geo(key);if(!g)return;
  var sc=$('fit').clientWidth/1280,dx=(e.clientX-st.x)/sc,dy=(e.clientY-st.y)/sc;
  var cl=function(v){return Math.max(0,Math.min(100,v))};
  if(Math.abs(g.b.w-g.bw)>0.5)POS[key].x=cl(st.px+dx/(g.b.w-g.bw)*100);
  if(Math.abs(g.b.h-g.bh)>0.5)POS[key].y=cl(st.py+dy/(g.b.h-g.bh)*100);
  place(key);
 });
 ['pointerup','pointercancel'].forEach(function(t){el.addEventListener(t,function(){st=null})});
}
drag('photo');drag('person');
Object.keys(SL).concat(['iPPos','iQPos']).forEach(function(k){$(k).addEventListener('input',layout)});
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
 for(var k in SL)$(k).value=SL[k];
 $('iPPos').value='left';$('iQPos').value='right';
 POS.photo={x:50,y:50};POS.person={x:50,y:100};
 ['iPhoto','iPerson'].forEach(function(k){$(k).value=''});
 render();layout();setImg('photo');setImg('person');
}
Object.keys(F).forEach(function(k){$(k).addEventListener('input',render)});
['iGrain','iPersonOn'].forEach(function(k){$(k).addEventListener('change',render)});
$('iGray').addEventListener('change',function(){setImg('photo');setImg('person')});
function load(file,key){
 if(!file||!/^image\//.test(file.type))return;
 var r=new FileReader();r.onload=function(){raw[key]=r.result;POS[key]=key==='photo'?{x:50,y:50}:{x:50,y:100};setImg(key)};r.readAsDataURL(file);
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
