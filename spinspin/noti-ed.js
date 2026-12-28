(function(){
function N(ic,t,x,tm,n){return{ic:ic,t:t,x:x,tm:tm,new:n||0}}
DCED({store:'editsoceur-spin-noti-v1',
def:{title:'알림',mv:'0',noti:[N('ask','몽몽님이 내 질문에 답변했어요','키링 지금 샘플 뽑는 중이에요.','방금',1),N('pen','하루웹툰님의 새 게시물','마감 끝! 토스트로 스스로를 칭찬하는 아침.','6시간 전'),N('mail','몽몽님의 새 메시지','이번 주 신청 그림도 기대해 줘요','8시간 전'),N('crown','몽몽 멤버십 가입 완료','30일 동안 전용 콘텐츠를 볼 수 있어요.','1일 전')]},
lists:{noti:{add:N('ask','새 알림','내용','방금',1),card:function(x,u){return u.sel(x,'ic','종류',[['ask','질문·답변'],['pen','게시물'],['mail','메시지'],['crown','멤버십'],['gift','선물'],['bell','소식']])+u.f(x,'t','제목')+u.ta(x,'x','내용')+u.f(x,'tm','시간')+'<div class="xks">'+u.sw(x,'new','안 읽음')+'</div>'}}}});
})();
