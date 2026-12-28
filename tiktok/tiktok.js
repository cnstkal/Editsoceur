/* 편집칸만. 그림은 view/p/tiktok-main.js 가 Edit_video 틱톡 메인 화면으로 그림 */
(function(){
var $=function(i){return document.getElementById(i)};
var DEF={iN:'이름',iCp:'캡션...',iM:'가수 · 곡 제목',iL:'000',iC:'000',iB:'000',iS:'000',iIb:'3'};
window.TTIMG={fVid:'',fAv:'',fD:''};
function redraw(){window.VW&&VW.redraw()}
function fill(){for(var k in DEF)$(k).value=DEF[k];redraw()}
Object.keys(TTIMG).forEach(function(k){$(k).addEventListener('change',function(){var f=this.files[0];if(!f){TTIMG[k]='';redraw();return}var r=new FileReader();r.onload=function(){TTIMG[k]=r.result;redraw()};r.readAsDataURL(f)})});
$('reset').onclick=function(){Object.keys(TTIMG).forEach(function(k){TTIMG[k]='';$(k).value='';$(k).dispatchEvent(new Event('change',{bubbles:true}))});fill()};
fill();
})();
