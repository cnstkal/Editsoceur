/* 03 이미지 만들기, 사진·파일 붙이기, 내 이미지 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{hit,pr,seq,AP,push,over}=FO,{V,q,hom,ph,file,lay,len,li,home,room,lib,imgs,plus}=GM,D=(p,o)=>Object.assign({parts:p},o);
V(3,'make','이미지 만들기',6.200,'요청, 만드는 중 색 구름, 완성된 그림|파스텔 구름이 움직이다가 흐릿한 그림이 또렷해짐|요청|완성된 그림',3,t=>{const b=3.300,u=E(t,b,1.200);room([{me:1,x:T('토스트 아침 식사를 그려 줘'),k:S(t,.1,.4,.9)},t<.7?{ph:'dot',t,k:S(t,.4,.3,1)}:{im:2,u,t,lb:T('이미지 만드는 중'),h:300,w:300}],{c:{act:t<b+.6?'st':'w'}})},D([.7,5.200],{rlx:1}));
/* 이미지·파일: 한 모션. 고른 동작에 따라 이어 그림 */
V(3,'plus','이미지·파일',2.600,'사진 칸, 사진 보관함·파일·도구|+를 누르면 둥근 판이 아래에서 올라옴|홈|추가 메뉴',2,t=>{switch((K.O.opt||{})['jn_cg-image-plus']){
case 'cg-image-tool':{const a=.9,m=opt('m')||'img',L={img:['img',T('이미지 만들기'),355],web:['web',T('웹 검색'),405],deep:['deep',T('심층 리서치'),455]}[m],k=1-S(t,a+.12,.4,1),c=S(t,a+.3,.42,1);home({k:c,y:lerp(764,KT-6,c),c:{tool:L,tk:S(t,a+.4,.4,.7),md:0,ph:m==='img'?T('이미지를 설명해 보세요'):null,cu:c>.8?t:null}});plus(k,{pi:m,p:pr(t,a)});kb(c);hit(150,362+142+12+150+25+{img:0,web:50,deep:100}[m],t,a);break}
case 'cg-image-photos':{const a=.7,b=1.300,c=2.200,k=1-S(t,c+.12,.4,1),u=S(t,c+.3,.42,1),z=[t,a,b];home({k:u,y:lerp(764,KT-6,u),c:{at:t>c?[0,1]:null,ak:S(t,c+.35,.4,1),aks:i=>S(t,c+.42+i*.1,.4,.7),cu:u>.8?t:null,act:t>c?'go':0}});plus(k,{sel:i=>i<3?S(t,z[i],.3,.7):0,go:E(t,a+.05,.2),pg:pr(t,c)});kb(u);hit(186,440,t,a);hit(298,440,t,b);hit(196,796,t,c);break}
case 'cg-image-ask':{const R=lay([['p',T('접시에 담긴 토스트 두 장이에요.')],['li',T('하나는 달걀, 하나는 아보카도를 올렸어요')],['li',T('옆에 방울토마토가 네 개 있어요')]]),n=(t-1.500)*46,N=len(R);room([{me:1,at:2,x:T('이 사진 설명해 줘'),k:S(t,.2,.45,.9)},n<=0?{ph:'dot',t,k:S(t,.7,.3,1)}:{R,n,ak:c01((n-N)/12)}],{c:{act:n<N?'st':'w'}});break}
case 'cg-image-file':{const a=.6;home({k:1,y:K.kby(KT-6,258),c:{at:t>a?[-1]:null,ak:S(t,a,.4,1),aks:()=>S(t,a+.08,.4,.7),cu:t,act:t>a?'go':'w'}});kb(1);break}
case 'cg-image-view':{const a=.7,x=opt('dir')==='x',k=x?1-S(t,a,.42,.95):S(t,a,.42,.95),u=c01(k);room([{me:1,x:T('토스트 아침 식사를 그려 줘')},{im:2,h:300,w:300}]);if(u>.002){lb(()=>G({a:u},()=>rr(-2,-2,397,860,0,'#000')));K.bc=u>.5?'#fff':null;ph(2,lerp(20,0,k),lerp(397,230,k),lerp(300,393,k),lerp(300,393,k),lerp(22,0,u));G({a:u},()=>lu(()=>{q('x',33,82,24,'#fff');q('down',359,82,24,'#fff')}));hom(u>.5?'#fff':null)}x?hit(33,82,t,a):hit(170,540,t,a);break}
case 'cg-image-gallery':{return imgs({ap:seq(t,.25,.05)});break}
case 'cg-image-library':{return lib({ap:seq(t,.25,.06)});break}
default:{const a=.6;home({c:{pp:pr(t,a)}});plus(S(t,a+.03,.45,.95));hit(39,739,t,a);}}},K.one('jn_cg-image-plus',['cg-image-plus','cg-image-tool','cg-image-photos','cg-image-ask','cg-image-file','cg-image-view','cg-image-gallery','cg-image-library'],[D([.6,1.900]),
 D([.6,2.600],{opts:[seg('m','도구',[['','이미지'],['web','웹 검색'],['deep','심층 리서치']])]}),
 D([.6,4]),
 D([.6,4.600]),
 D([.6,2.300]),
 D([.7,2.100],{opts:[DIR('크게','닫기')]}),
 D([1.200,2]),
 D([1.200,2])]));
K.acts('jn_cg-image-plus',[['cg-image-plus','+ 메뉴 열기'],['cg-image-tool','도구 골라 입력창에 붙이기'],['cg-image-photos','사진 골라 붙이기'],['cg-image-ask','사진 보내고 물어보기'],['cg-image-file','파일 붙이기'],['cg-image-view','그림 크게 보기'],['cg-image-gallery','내 이미지 등장'],['cg-image-library','스페이스 파일 목록']],{'cg-image-plus':{dur:2.6,parts:[0.6,1.9],box:[393,852],spec:{"el":"사진 칸, 사진 보관함·파일·도구","steps":"+를 누르면 둥근 판이 아래에서 올라옴","enter":"홈","hold":"","exit":"추가 메뉴"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-image-tool':{dur:3.8,parts:[0.6,2.6],box:[393,852],spec:{"el":"추가 메뉴, 도구 이름표","steps":"도구를 누르면 판이 내려가고 입력창에 파란 이름표가 붙음","enter":"추가 메뉴","hold":"","exit":"도구가 붙은 입력창"},rl:null,ond:0,poster:null,k:["m:,web,deep","ly:,bg,ph,tx,ui"]},
'cg-image-photos':{dur:5,parts:[0.6,4],box:[393,852],spec:{"el":"최근 사진, 번호, 입력창","steps":"사진을 고를 때마다 번호가 붙고, 추가하면 입력창 안으로 들어감","enter":"추가 메뉴","hold":"","exit":"사진이 붙은 입력창"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-image-ask':{dur:5.6,parts:[0.6,4.6],box:[393,852],spec:{"el":"보낸 사진, 질문, 답변","steps":"사진과 질문이 함께 올라가고 답변이 나옴","enter":"빈 대화","hold":"","exit":"답변"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-image-file':{dur:3.2,parts:[0.6,2.3],box:[393,852],spec:{"el":"파일 칸, 이름·용량","steps":"파일 칸이 입력창 안에서 톡 튀어나옴","enter":"입력창","hold":"","exit":"파일이 붙은 입력창"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-image-view':{dur:3,parts:[0.7,2.1],box:[393,852],spec:{"el":"그림, 검은 배경, 닫기·저장","steps":"그림이 제자리에서 커지며 화면을 채움","enter":"대화 속 그림","hold":"","exit":"크게 본 그림"},rl:null,ond:0,poster:null,k:["dir:,x","ly:,bg,ph,tx,ui"]},
'cg-image-gallery':{dur:2.6,parts:[1.2,2],box:[393,852],spec:{"el":"인기 템플릿, 만든 그림","steps":"템플릿과 그림이 하나씩 올라옴","enter":"빈 화면","hold":"","exit":"이미지 화면"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]},
'cg-image-library':{dur:2.6,parts:[1.2,2],box:[393,852],spec:{"el":"종류 칩, 파일 줄","steps":"파일 줄이 차례로 올라옴","enter":"빈 화면","hold":"","exit":"파일 목록"},rl:null,ond:0,poster:null,k:["ly:,bg,ph,tx,ui"]}});
})();
