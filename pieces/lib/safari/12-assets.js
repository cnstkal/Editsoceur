/* ── 12 부품 ── */
(function(){
const {lerp,E,S,G,slot,cover,clip,txt,press}=K,{mid}=FID,{plate,ink,sub}=PH,{c01,F,V,seg,scr,SI,page,FV,favi,bar,CWd,CHt,card,IOe}=SF,op=SF.opt;
V(12,'safari-asset-page','웹페이지 내용만 (전체 스크롤)',5,'웹페이지 전체|페이지가 위에서 아래로 부드럽게 흐름|맨 위|맨 아래',3,t=>{const i=+(op('pn')||0);page(i,{sc:Math.max(0,(page.h||1500)-852)*IOe(t,.4,4.200)})},{ly:0,scr:{bar:0},parts:[.4,4.600],opts:[seg('pn','페이지',[['','1'],['1','2'],['2','3'],['3','4']])]});
F(12,'safari-asset-tab-card','탭 카드 (등장·닫힘)',[230,320],2.800,'탭 미리보기, 닫기 버튼, 제목|카드가 톡 나타남 (닫힘은 작아지며 사라짐)|시작 상태|끝 상태',2,t=>{const x=op('cx')==='x',k=x?1-E(t,1,.24):S(t,.2,.45,.75);G({a:c01(k*2),s:x?lerp(.65,1,k):lerp(.7,1,k),x:115,y:140},()=>card(+(op('pn')||0),29,16,CWd,CHt,17,{}))},{own:1,opts:[seg('cx','동작',[['','등장'],['x','닫힘']]),seg('pn','페이지',[['','1'],['1','2'],['2','3'],['3','4']])]});
/* 교체용 부품: 한 모션. 고른 동작에 따라 이어 그림 */
F(12,'safari-asset-favorite','교체용 부품',[130,150],2.400,'사이트 아이콘, 이름|아이콘이 톡 나타남 → 누르면 눌렸다 돌아옴|아무것도 없음|아이콘',2,t=>{switch((K.O.opt||{})['jn_safari-asset-favorite']){
case 'safari-asset-link-card':{const i=+(op('pn')||0),s=SI()[i],k=S(t,.15,.5,.7),im=slot('hero'+i,'기사 사진 '+(i+1));G({a:c01(k*2),s:lerp(.75,1,k),x:180,y:64},()=>plate(18,16,324,98,26,{op:1,fn:()=>{im?clip(30,28,74,74,16,()=>cover(im,30,28,74,74)):K.pic(s.i,30,28,74,74,16);const l=K.wrap(s.t,212,16.500,700).slice(0,2);l.forEach((e,j)=>txt(e,118,(l.length>1?48:60)+j*22,16.500,700,ink()));txt(s.d,118,(l.length>1?92:84),13.500,400,sub())}}));break}
default:{const i=+(op('fi')||0),k=S(t,.15,.45,.7),p=press(t,1.200);G({a:c01(k*2),s:lerp(.7,1,k)*(1-.08*p),x:65,y:60},()=>favi(i,23,18,84));mid(FV()[i][1],65,128,16,600,ink());}}},K.one('jn_safari-asset-favorite',['safari-asset-favorite','safari-asset-link-card'],[{parts:[.7,2.400],opts:[seg('fi','아이콘',[['','1'],['1','2'],['2','3'],['3','4'],['4','5'],['5','6'],['6','7'],['7','8']])]},
 {parts:[.7,2.800],opts:[seg('pn','페이지',[['','1'],['1','2'],['2','3'],['3','4']])]}]));
K.acts('jn_safari-asset-favorite',[['safari-asset-favorite','즐겨찾기 아이콘·누름'],['safari-asset-link-card','링크 카드 (사진·제목·주소)']],{'safari-asset-favorite':{dur:2.4,parts:[0.7,2.4],box:[130,150],spec:{"el":"사이트 아이콘, 이름","steps":"아이콘이 톡 나타남 → 누르면 눌렸다 돌아옴","enter":"아무것도 없음","hold":"","exit":"아이콘"},rl:null,ond:0,poster:null,k:["fi:,1,2,3,4,5,6,7"]},
'safari-asset-link-card':{dur:2.8,parts:[0.7,2.8],box:[360,130],spec:{"el":"기사 사진, 제목, 주소","steps":"카드가 튀어나오듯 나타남","enter":"아무것도 없음","hold":"","exit":"링크 카드"},rl:null,ond:0,poster:null,k:["pn:,1,2,3"]}});
})();
