/* 프롬 채팅 목록·크게 보기 편집칸(칸 표). 그림은 view/p/fromm-pages.js */
(function(){
function im(n){return'../view/img/'+n+'.jpg'}
var D={
 chats:{def:{ls:[['a3','민지','NOVEL9','여기 오니까 김프롬 생각났어','PM 6:20','2'],['a5','서아','LUMEN','우산 챙겼어?','PM 3:28','1'],['a2','도윤','NOVEL9','자기 전에 들어 봐','어제','']].map(function(x){return{img:im(x[0]),n:x[1],g:x[2],t:x[3],tm:x[4],un:x[5]}})},spec:[['목록',[['l','ls','+ 대화 추가',{img:'',n:'이름',g:'',t:'안녕',tm:'PM 1:00',un:''},[['t','n','이름'],['t','g','그룹 이름'],['p','img','사진'],['t','t','내용'],['t','tm','시간'],['t','un','안읽음 수']]]]]]},
 media:{def:{img:im('v5'),d:'26. 12. 25. PM 6:20'},spec:[['기본',[['p','img','사진'],['t','d','날짜']]]]}
}[document.body.dataset.p];
SPEC_ED({db:'editsoceur-fr-main',def:D.def,spec:D.spec});
})();
