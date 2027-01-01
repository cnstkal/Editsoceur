/* 썸원: Edit_video 썸원 모션을 그대로 그림(view/lib/sumone). 편집칸 값은 window.SO 가 원래 글을 바꿔 끼움 */
(function(){var d=VW.d,K=d.K,F='view/lib/sumone/font/',R=VIEW_ROOT+'lib/sumone/font/';
[['GB','gowun-batang-korean-400-normal',400],['GB','gowun-batang-korean-700-normal',700],['GB','gowun-batang-latin-400-normal',400,'U+0000-00FF,U+2013-2026'],['GB','gowun-batang-latin-700-normal',700,'U+0000-00FF,U+2013-2026'],['MK','marck-script-latin-400-normal',400],['KS','kaushan-script-latin-400-normal',400]].forEach(function(f){
 var o={weight:String(f[2])};if(f[3])o.unicodeRange=f[3];var ff=new FontFace(f[0],'url('+R+f[1]+'.woff2)',o);document.fonts.add(ff);ff.load().then(function(){VW.redraw()},function(){})});
window.SOPAGE=function(id){var c=K.clips.filter(function(c){return c.id==='so-'+id})[0];
 function draw(t){var v=SO.values();K.O.edit=K.O.edit||{};v.text.forEach(function(p){K.O.edit[p[0]]=p[1]===''?' ':p[1];K.O.edit['~'+p[0]]=p[1]===''?' ':p[1]});K.O.opt=Object.assign(K.O.opt||{},v.opt);K.O.bare=true;/* 다른 미리보기처럼 모서리를 네모나게 */c.draw(t,393,852)}
 VW.page({el:'#snap',name:'sumone-'+id,min:808,video:function(){return{sec:c.dur,at:function(u){return{u:u}}}},draw:function(){var a=d.anim;draw(a&&a.u!=null?a.u:c.dur-.02);return 852}})};
})();
