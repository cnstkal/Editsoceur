(function(){
function M(n,t,x,o){var m={ty:'msg',n:n,t:t,x:x,rp:'',rx:'',ed:0,at:0,img:'',av:''};for(var k in o)m[k]=o[k];return m}
DCED({store:'editsoceur-discord-chat-v2',
def:{th:'',srv:'황야의 활잡이',ch:'황잡이',tp:'아무 얘기나 편하게 하는 곳',chs:'공지사항, 사진',vc:'마이크켜',me:'유저1',showmem:'1',typing:'',
 msg:[M('유저1','오늘 오후 3:02','안녕하세요'),M('유저2','오늘 오후 3:03','반가워요',{rx:'👋 2'}),M('유저3','오늘 오후 3:04','오늘 뭐해요?'),M('유저1','오늘 오후 3:05','게임이요',{rp:'유저3: 오늘 뭐해요?'}),M('유저3','오늘 오후 3:06','저도 할래요',{rx:'🔥 3, 🎮 1'})],
 mem:[{n:'유저1',st:'on',s:'',av:''},{n:'유저2',st:'idle',s:'잠깐 자리 비움',av:''},{n:'유저3',st:'dnd',s:'게임 중',av:''},{n:'유저4',st:'off',s:'',av:''}]},
lists:{
 msg:{add:M('유저2','오늘 오후 3:07','새 메시지'),card:function(x,u){var top=u.sel(x,'ty','종류',[['msg','메시지'],['join','입장 안내']])+'<div class="dcr c2">'+u.f(x,'n','이름')+u.f(x,'t','시간')+'</div>';
   return x.ty==='join'?top:top+u.ta(x,'x','내용')+u.f(x,'rp','답장 (이름: 글)')+u.f(x,'rx','반응 (🔥 3, 👍 1)')+u.pic(x,'img','사진 첨부')+u.pic(x,'av','프로필 사진')+'<div class="xks">'+u.sw(x,'ed','수정됨')+u.sw(x,'at','나를 부름')+'</div>'}},
 mem:{add:{n:'새 멤버',st:'on',s:'',av:''},card:function(x,u){return '<div class="dcr c2">'+u.f(x,'n','이름')+u.sel(x,'st','상태',[['on','온라인'],['idle','자리 비움'],['dnd','방해 금지'],['off','오프라인']])+'</div>'+u.f(x,'s','상태 글')+u.pic(x,'av','프로필 사진')}}}});
/* 종류를 바꾸면 칸이 달라져서 카드를 다시 그림 */
document.getElementById('l-msg').addEventListener('change',function(e){if(e.target.dataset.f==='ty')location.reload()});
})();
