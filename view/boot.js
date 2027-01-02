/* 미리보기를 Edit_video 그림으로 바꿔 끼움(사용자 요청: 편집칸은 에딧소스 그대로, 미리보기만).
   페이지 맨 끝에 <script src="../view/boot.js?v=2" data-v="insta-post"></script> 한 줄.
   아래 표의 그리기 파일을 차례로 받은 뒤 view/p/insta-post.js 를 불러온다. 하나라도 실패하면 원래 미리보기가 그대로 보인다. */
(function(){
var me=document.currentScript,V=me.getAttribute('data-v'),R=me.src.replace(/boot\.js.*$/,''),VER='83';
/*LIB*/
var BASE='ios/kit.js faceid/base.js home/base.js island/base.js island/acts.js control/base.js calls/base.js keys/base.js maps/base.js safari/base.js safari/parts.js popup/base.js insta/base.js youtube/art.js naver/art.js fromm/art.js fromm/base.js';
var APP={
 insta:'insta/screens.js insta/dmparts.js',
 home:'live/icons.js live/icons2.js live/mm.js desk/glyph.js iphone/m.js',
 lock:'live/icons.js live/icons2.js live/mm.js desk/glyph.js iphone/m.js',
 imessage:'',
 x:'x/base.js x/screens.js',
 fb:'facebook/base.js facebook/screens.js',
 tinder:'tinder/base.js tinder/screens.js',
 tiktok:'tiktok/icons.js tiktok/base.js tiktok/screens.js',
 fromm:'fromm/screens.js',
 bubble:'bubble/art.js fromm/screens.js bubble/base.js bubble/screens.js',
 weverse:'weverse/art.js weverse/base.js',
 every:'everytime/art.js everytime/base.js everytime/screens.js',
 blog:'live/icons.js live/icons2.js live/mm.js',
 google:'google/art.js google/live/data.js google/m/base.js',
 naver:'naver/base.js naver/screens.js',
 youtube:'live/icons.js live/icons2.js live/mm.js youtube/base.js youtube/05-set.js',
 netflix:'netflix/art.js netflix/live/data.js netflix/m/base.js',
 sc:'soundcloud/art.js soundcloud/a/peaks.js soundcloud/m/base.js soundcloud/m/screens.js',
 spotify:'spotify/art.js spotify/live/data.js spotify/m/base.js',
 sumone:'live/icons.js live/icons2.js live/mm.js sumone/art.js sumone/wear.js sumone/room.js sumone/fixed.js sumone/m.js',
 webtoon:'live/icons.js live/mm.js webtoon/data.js webtoon/icons.js',
 setlog:'live/icons.js live/icons2.js live/mm.js setlog/scene.js setlog/card.js',
 pin:'pinterest/art.js pinterest/live/data.js pinterest/m/base.js pinterest/m/screens.js',
 daangn:'daangn/art.js daangn/live/data.js daangn/m/base.js',
 bereal:'bereal/base.js bereal/screens.js',
 notes:'notes/base.js',
 calls:'',memo:'notes/base.js',
 discord:'discord/art.js discord/m/base.js',
 commu:'live/icons.js live/mm.js commu/paths.js',
 dc:'live/icons.js live/icons2.js live/mm.js dcinside/art.js',
 music:'music/clips.js music/base.js music/screens.js',
 zoom:'zoom/art.js zoom/m/base.js zoom/m/people.js'
};
/*END*/
var UT=['insta','bubble','sumone','x','tiktok','every','blog','google','youtube','netflix','webtoon','pin','commu','dc','discord','music']; /* 여러 화면이 같이 쓰는 조각 p/앱.js 가 있는 앱 */
var app=V.split('-')[0],list=BASE.split(' ').concat((APP[app]||'').split(' ').filter(Boolean)).map(function(p){return 'lib/'+p}).concat(['view.js','mycm.js']).concat(UT.indexOf(app)>=0?['p/'+app+'.js']:[],['p/'+V+'.js']);
if(/^insta-(home|search|dmlist)$/.test(V))list[list.length-1]='p/insta-main.js';
window.VIEW_ROOT=R;
/* 새 그림이 그려지기 전까지 원래 미리보기를 가림(옛 화면이 잠깐 보이지 않게). 못 그리면 8초 뒤 다시 보임 */
var hide=document.getElementById('vw-hide');if(!hide){hide=document.createElement('style');hide.id='vw-hide';hide.textContent='.ps-stage{opacity:0}';document.head.appendChild(hide)}
var t0=Date.now(),tm=setInterval(function(){if(window.VIEW_OK||Date.now()-t0>8000){clearInterval(tm);hide.remove()}},50);
/* 순서를 지켜 실행(async=false). 먼저 받아 두므로 빠르다 */
list.forEach(function(p){var s=document.createElement('script');s.async=false;s.src=R+p+'?v='+VER;s.onerror=function(){console.error('view',p)};document.head.appendChild(s)});
})();
