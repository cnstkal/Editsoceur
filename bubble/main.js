/* 버블 채팅 목록·크게 보기·콘텐츠 편집칸(칸 표). 그림은 view/p/bubble-pages.js */
(function(){
function im(n){return'../view/img/'+n+'.jpg'}
var D={
 list:{def:{dot:1,ls:[['a3','해온','NOVEL9','100','진이랑 같이 걷고 싶은 길이야','오후 02:30','3'],['a5','이서','LUMEN','8','비 온다 우산 챙겼어?','오후 01:01','1'],['a2','도현','NOVEL9','234','동영상을 보냈습니다.','어제','']].map(function(x){return{img:im(x[0]),n:x[1],g:x[2],d:x[3],t:x[4],tm:x[5],un:x[6]}}),
   mo:[['a7','유나','LUMEN'],['a4','이안','NOVEL9'],['a6','서아','LUMEN'],['a1','하루','LUMEN']].map(function(x){return{img:im(x[0]),n:x[1],g:x[2]}})},
  spec:[['기본',[['s','dot','알림 점']]],['구독 중',[['l','ls','+ 아티스트 추가',{img:'',n:'이름',g:'',d:'1',t:'안녕',tm:'오후 01:00',un:''},[['t','n','이름'],['t','g','그룹 이름'],['p','img','사진'],['t','d','함께한 날'],['t','t','내용'],['t','tm','시간'],['t','un','안읽음 수']]]]],['구독 전',[['l','mo','+ 아티스트 추가',{img:'',n:'이름',g:''},[['t','n','이름'],['t','g','그룹 이름'],['p','img','사진']]]]]]},
 media:{def:{k:'v',img:im('v6'),n:'concert_HAEON',len:'07:32',pg:'40',sec:'6'},spec:[['기본',[['o','k','종류',[['v','동영상'],['p','사진']]],['p','img','사진'],['t','n','제목'],['t','len','동영상 길이'],['t','pg','재생바 시작 %'],['t','sec','영상 길이']]]]},
 box:{def:{po:['x12','v4','v7','v5'].map(function(n){return{img:im(n)}})},spec:[['기본',[['l','po','+ 사진 추가',{img:''},[['p','img','사진']]]]]]}
}[document.body.dataset.p];
SPEC_ED({db:'editsoceur-bu-main',def:D.def,spec:D.spec});
})();
