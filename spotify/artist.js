/* 편집칸. 그림은 view/p/spotify-artist.js 가 window.SPED 를 읽어 그림 */
(function(){
var $=function(i){return document.getElementById(i)},S;
/* 숫자만 남기고 쉼표를 넣음 */
function num(v){return String(v).replace(/\D/g,'').replace(/^0+(?=\d)/,'').replace(/\B(?=(\d{3})+(?!\d))/g,',')}
function redraw(){if(window.VW)VW.redraw()}
function read(input,put){input.addEventListener('change',function(){var f=this.files[0];if(!f){put('');redraw();return}var r=new FileReader();r.onload=function(){put(r.result);redraw()};r.readAsDataURL(f)})}
function numbers(input,put){input.addEventListener('input',function(){this.value=num(this.value);put(this.value);redraw()})}
function label(box,name,input){var l=document.createElement('label');l.appendChild(document.createTextNode(name));l.appendChild(input);box.appendChild(l);return input}
function renumber(){[].forEach.call($('songs').children,function(b,i){b.firstChild.textContent='노래 '+(i+1)})}
function box(o){var b=document.createElement('div');b.className='sc-box';b.innerHTML='<div class="sc-h"></div>';
 var t=label(b,'제목',document.createElement('input'));t.value=o.t;t.addEventListener('input',function(){o.t=this.value;redraw()});
 var p=label(b,'재생수',document.createElement('input'));p.inputMode='numeric';p.value=o.p;numbers(p,function(v){o.p=v});
 var f=document.createElement('input');f.type='file';f.accept='image/*';label(b,'사진',f);read(f,function(u){o.img=u});
 var x=document.createElement('button');x.type='button';x.className='ps-ghost';x.textContent='노래 삭제';x.onclick=function(){S.songs.splice(S.songs.indexOf(o),1);b.remove();renumber();redraw()};b.appendChild(x);
 $('songs').appendChild(b);renumber()}
function add(){var o={t:'노래 제목',p:'8,812,740',img:''};S.songs.push(o);box(o);redraw()}
function init(){S=window.SPED={name:'아티스트 이름',listen:'17,700,000',head:'',songs:[]};$('iName').value=S.name;$('iListen').value=S.listen;$('fHead').value='';$('songs').innerHTML='';for(var i=0;i<6;i++)add()}
$('iName').addEventListener('input',function(){S.name=this.value;redraw()});
numbers($('iListen'),function(v){S.listen=v});
read($('fHead'),function(u){S.head=u});
$('addSong').onclick=add;
$('reset').onclick=init;
init();
})();
