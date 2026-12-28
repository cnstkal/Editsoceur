/* 05 아티스트·플레이리스트·라이브러리 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{hit,pr,seq,AP,push,over}=FO,{V,P,OR,q,home,artist,list,libr,likes,track,sheet,mi,toast,pic,btn,bg,head,field,sw,hom,row,cv,ti,ar}=SC,D=(p,o)=>Object.assign({parts:p},o);
V(5,'new','플레이리스트 만들기',5.600,'제목 칸, 비공개 스위치, 저장|제목을 치고 스위치를 켜면 저장됨|만들기 화면|새 플레이리스트',2,t=>{const s=T('겨울 드라이브'),y=ty(t,.9,s,9),e=y.end+.4,f=e+.7,g=f+.7,k=t<e?S(t,.35,.42,1):1-S(t,e,.4,1),form=()=>{bg();tl('Cancel',18,86,16,600,P.tx());tm('New playlist',196.500,86,17,700,P.tx());FO.tr('Save',375,86,16,600,OR);lb(()=>rr(121.500,122,150,150,6,P.c1()));lu(()=>{q('img',196.500,197,34,P.sb());cir(247,248,16,'#111');q('pen',247,248,17,'#fff')});field('Title',y.s,296,{ph:'My playlist',cu:k>.8?t:null});field('Description','',362,{ph:'Describe your playlist'});tl('Make this playlist private',18,454,16,400,P.tx());tl(T('나만 볼 수 있어요'),18,474,13,400,P.sb());sw(350,458,S(t,f,.35,1));hom()};if(t<g+.6)push(S(t,g+.05,.45,1),form,()=>list({nm:s,empty:1,L:[],n:0}));else list({nm:s,empty:1,L:[],n:0});kb(k,y);if(t>e&&t<g)hit(350,458,t,f);hit(357,81,t,g);},D([.5,4.600],{rlx:1}));
/* 아티스트·플레이리스트: 한 모션. 고른 동작에 따라 이어 그림 */
V(5,'artist','아티스트·플레이리스트',2.600,'배경, 사진, 팔로워, 인기 트랙|배경부터 차례로 올라옴|빈 화면|프로필',2,t=>{switch((K.O.opt||{})['jn_sc-list-artist']){
case 'sc-list-follow':{const a=.6,x=opt('dir')==='x',k=E(t,a,.3);artist({fo:x?1-k:k,pf:pr(t,a),fn:(x?t<a:t>a)?T('128.4K'):T('128K')});hit(60,400,t,a);break}
case 'sc-list-aplay':{const a=.6;artist({on:t>a,t,pp:pr(t,a)});hit(349,400,t,a);break}
case 'sc-list-ascroll':{return artist({sy:K.roll(t,240*E(t,.6,1),240,300)});break}
case 'sc-list-playlist':{return list({ap:seq(t,.2,.07)});break}
case 'sc-list-add':{const a=.5,b=1.400,c=2.200,k=S(t,a+.03,.42,1)*(1-S(t,c+.05,.35,1));track({s:12});sheet(k,356,y=>{tl('Add to playlist',20,y+44,18,700,P.tx());lb(()=>rr(20,y+64,48,48,4,P.c1()));lu(()=>q('plus',44,y+88,24));tl('Create playlist',84,y+93,16,400,P.tx());[[T('작업할 때 듣는 것들'),'5 Tracks','n6'],[T('러닝 170'),'3 Tracks · Private','v4']].forEach((e,i)=>{pic(e[2],20,y+122+i*58,48,48,4,'플레이리스트 커버 '+(i+1));tl(e[0],84,y+143+i*58,16,600,P.tx());tl(i===0&&t>b?'6 Tracks':e[1],84,y+162+i*58,13,400,P.sb());lu(()=>{cir(361,y+146+i*58,12,null,P.c2(),1.500);const u=i===0?S(t,b,.35,.6):0;G({s:u,x:361,y:y+146+i*58},()=>{cir(361,y+146+i*58,12.500,OR);q('check',361,y+146+i*58,15,'#fff',2.600)})})});btn(20,y+252,353,46,'Done',{p:pr(t,c)})});hit(220,478,t,a);hit(300,642,t,b);hit(196,771,t,c);break}
case 'sc-list-shuffle':{const a=.6;list({ps:pr(t,a),sh:t>a,on:t>a,oi:2,t});hit(302,478,t,a);break}
case 'sc-list-download':{const a=.6;list({dl:t<a+.05?null:c01((t-a)/1.600)});hit(76,478,t,a);break}
case 'sc-list-remove':{const a=.6,k=S(t,a+.25,.4,1);if(k>.995)list({L:[2,8,3]});else{const L=[2,6,8,3];list({L:[2,6,8,3],rk:{1:1-E(t,a,.25)},cl:k});}break}
case 'sc-list-library':{return libr({ap:seq(t,.2,.06)});break}
case 'sc-list-likes':{const a=.6;push(S(t,a+.05,.45,1),()=>libr({pi:0,p:pr(t,a)}),()=>likes({ap:seq(t,a+.2,.05),t}));hit(150,137,t,a);break}
default:{return artist({ap:seq(t,.2,.1)});}}},K.one('jn_sc-list-artist',['sc-list-artist','sc-list-follow','sc-list-aplay','sc-list-ascroll','sc-list-playlist','sc-list-add','sc-list-shuffle','sc-list-download','sc-list-remove','sc-list-library','sc-list-likes'],[D([1.100,2]),
 D([.6,1.500],{opts:[DIR('팔로우','팔로우 취소')]}),
 D([.6,1.700]),
 D([.5,2.400]),
 D([1.100,1.900]),
 D([.5,2.400]),
 D([.6,1.700]),
 D([.6,2.500]),
 D([.6,1.700]),
 D([1.100,1.900]),
 D([.6,2])]));
K.acts('jn_sc-list-artist',[['sc-list-artist','아티스트 프로필 등장'],['sc-list-follow','팔로우 누르기'],['sc-list-aplay','인기 트랙 재생'],['sc-list-ascroll','프로필 스크롤'],['sc-list-playlist','플레이리스트 등장'],['sc-list-add','플레이리스트에 추가'],['sc-list-shuffle','셔플 재생'],['sc-list-download','다운로드'],['sc-list-remove','트랙 빼기'],['sc-list-library','라이브러리 등장'],['sc-list-likes','좋아요 목록 열기']],{'sc-list-artist':{dur:2.6,parts:[1.1,2],box:[393,852],spec:{"el":"배경, 사진, 팔로워, 인기 트랙","steps":"배경부터 차례로 올라옴","enter":"빈 화면","hold":"","exit":"프로필"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-list-follow':{dur:2.2,parts:[0.6,1.5],box:[393,852],spec:{"el":"Follow 단추, 팔로워 수","steps":"단추가 넓어지며 회색 Following으로 바뀜","enter":"Follow","hold":"","exit":"Following"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'sc-list-aplay':{dur:2.4,parts:[0.6,1.7],box:[393,852],spec:{"el":"재생 단추, 첫 트랙","steps":"재생을 누르면 첫 트랙이 주황이 되고 막대가 움직임","enter":"프로필","hold":"","exit":"재생 중"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-list-ascroll':{dur:3.2,parts:[0.5,2.4],box:[393,852],spec:{"el":"인기 트랙, 앨범","steps":"내용만 위로 밀림","enter":"프로필 위","hold":"","exit":"프로필 아래"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-list-playlist':{dur:2.4,parts:[1.1,1.9],box:[393,852],spec:{"el":"네 장 커버, 트랙 줄","steps":"커버와 줄이 차례로 올라옴","enter":"빈 화면","hold":"","exit":"플레이리스트"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-list-add':{dur:3.2,parts:[0.5,2.4],box:[393,852],spec:{"el":"플레이리스트 목록, 체크","steps":"판이 올라오고 누르면 주황 체크가 생김","enter":"트랙 화면","hold":"","exit":"추가됨"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-list-shuffle':{dur:2.4,parts:[0.6,1.7],box:[393,852],spec:{"el":"셔플 단추, 트랙 줄","steps":"아이콘이 주황이 되고 아무 곡이나 재생됨","enter":"플레이리스트","hold":"","exit":"셔플 재생 중"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-list-download':{dur:3.2,parts:[0.6,2.5],box:[393,852],spec:{"el":"내려받기 단추","steps":"둥근 막대가 한 바퀴 차고 주황 화살표가 됨","enter":"플레이리스트","hold":"","exit":"다운로드 끝"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-list-remove':{dur:2.4,parts:[0.6,1.7],box:[393,852],spec:{"el":"트랙 줄","steps":"줄이 왼쪽으로 사라지고 아래가 올라옴","enter":"네 곡","hold":"","exit":"세 곡"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-list-library':{dur:2.4,parts:[1.1,1.9],box:[393,852],spec:{"el":"목록 여섯, 최근 들은 곡","steps":"줄이 차례로 올라옴","enter":"빈 화면","hold":"","exit":"라이브러리"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'sc-list-likes':{dur:2.8,parts:[0.6,2],box:[393,852],spec:{"el":"Your likes, 장르 칩","steps":"누르면 옆에서 들어오고 줄이 차례로 나옴","enter":"라이브러리","hold":"","exit":"좋아요 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();
