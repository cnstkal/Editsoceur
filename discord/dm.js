(function(){
function M(who,t,x,o){var m={ty:'msg',who:who,t:t,x:x,rp:'',rx:'',ed:0,img:''};for(var k in o)m[k]=o[k];return m}
DCED({store:'editsoceur-discord-dm-v1',
def:{th:'',other:'소라',st:'on',os:'오늘은 카페에서 작업',me:'나',typing:'0',
 msg:[M('other','오늘 오후 4:48','안녕! 어제 고마웠어'),M('me','오늘 오후 4:54','에이 뭘 ㅋㅋ'),M('other','오늘 오후 6:36','이따 시간 되면 이것 좀 봐 줄래?'),M('me','오늘 오후 6:40','지금 볼게!',{rx:'❤️ 1'})],
 fr:[{n:'도윤',st:'on',s:'',av:''},{n:'민트',st:'idle',s:'🍦 민초단',av:''},{n:'하루',st:'dnd',s:'집중 모드',av:''}],
 face:[{who:'other',av:''},{who:'me',av:''}]},
lists:{
 msg:{add:M('other','오늘 오후 6:41','새 메시지'),card:function(x,u){return '<div class="dcr c2">'+u.sel(x,'who','보낸 사람',[['other','상대'],['me','나']])+u.f(x,'t','시간')+'</div>'+u.ta(x,'x','내용')+u.f(x,'rp','답장 (이름: 글)')+u.f(x,'rx','반응 (🔥 3, 👍 1)')+u.pics(x,'imgs','사진 첨부')+'<div class="xks">'+u.sw(x,'ed','수정됨')+'</div>'}},
 face:{add:{who:'me',av:''},card:function(x,u){return u.pic(x,'av',x.who==='me'?'내 프로필 사진':'상대 프로필 사진')}},
 fr:{add:{n:'새 친구',st:'on',s:'',av:''},card:function(x,u){return '<div class="dcr c2">'+u.f(x,'n','이름')+u.sel(x,'st','상태',[['on','온라인'],['idle','자리 비움'],['dnd','방해 금지'],['off','오프라인']])+'</div>'+u.f(x,'s','상태 글')+u.pic(x,'av','프로필 사진')}}}});
})();
