(function(){
function P(n,o){var p={n:n,sp:0,mt:0,live:0,cam:'',av:''};for(var k in o)p[k]=o[k];return p}
DCED({store:'editsoceur-discord-voice-v1',
def:{th:'l',lt:1,srv:'별빛 게임단',ch:'일반',vc:'음성 채널 1',me:'나',share:'0',sname:'블록 배틀',
 mem:[P('소라',{sp:1}),P('도윤'),P('레나',{mt:1}),P('나')],scr:[{img:''}]},
lists:{
 mem:{re:['jn','lv'],add:P('새 참가자'),card:function(x,u){var io=(x.jn?u.f(x,'jo','들어오는 순서'):'')+(x.lv?u.f(x,'lo','나가는 순서'):'');return u.f(x,'n','이름')+u.pic(x,'av','프로필 사진')+u.pic(x,'cam','카메라 화면')+'<div class="xks">'+u.sw(x,'sp','말하는 중')+u.sw(x,'mt','마이크 끔')+u.sw(x,'live','LIVE')+'</div><div class="xks">'+u.sw(x,'jn','영상에서 들어옴')+u.sw(x,'lv','영상에서 나감')+'</div>'+(io?'<div class="dcr c2">'+io+'</div>':'')}},
 scr:{add:{img:''},card:function(x,u){return u.pic(x,'img','공유 화면 사진')}}}});
})();
