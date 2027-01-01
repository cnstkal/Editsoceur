/* 입체 스티커 목록. 그림은 a/*.webp (tools/art.js 에서 직접 그려 뽑은 것) */
(function(){
const SP=window.SP,ST=SP.ST,N=[
['3h','입체 하트·별','hpink 핑크 하트,hred 빨간 하트,hsky 하늘 하트,hvio 보라 하트,hgold 금 하트,hmint 민트 하트,hwhite 흰 하트,hsil 은 하트,haur 오로라 하트,hglp 핑크 글리터 하트,hgls 은 글리터 하트,hglv 보라 글리터 하트,hchk 체크 하트,hneon 네온 하트,hlace 레이스 하트,hcut 큐빅 하트 테,sgold 금 별,spink 핑크 별,ssky 하늘 별,svio 보라 별,ssil 은 별,sglit 금 글리터 별,sgls 은 글리터 별,shoot 별똥별'],
['3f','꽃·장미','rosep 분홍 장미,roseh 진분홍 장미,roser 빨간 장미,rosew 흰 장미,rosev 보라 장미,rosey 살구 장미,roseb 파란 장미,rosep2 분홍 장미 송이,rosew2 흰 장미 송이,hyd 수국,fpink 분홍 꽃,fblue 파란 꽃,fvio 보라 꽃,fyel 노란 꽃,fwhite 흰 데이지,sakura 벚꽃,xtulip 튤립,xclover 네잎클로버,leaf 잎,pet 꽃잎'],
['3r','리본·보석','bpink 분홍 새틴 리본,bhot 물방울 리본,bred 빨간 리본,bsky 하늘 리본,bvio 보라 리본,bblk 검은 리본,bgold 금 리본,bwhite 흰 리본,btart 타탄 리본,bchk 체크 리본,pearl 진주,rhc 큐빅,rhp 핑크 큐빅,rhb 파란 큐빅,rhv 보라 큐빅,rhh 하트 보석,rhd 물방울 보석,beads 구슬 발'],
['3a','인형 친구','bear 곰돌이,bearp 분홍 곰,bearc 크림 곰,bunny 흰 토끼,bunnyp 분홍 토끼,puppy 강아지,kitty 고양이,panda 판다,chick 병아리,paw 발바닥'],
['3w','왕관·날개','crown 왕관,tiara 티아라,wing 천사 날개,wingp 분홍 날개,wingk 검은 날개,flyp 분홍 나비,flyb 파란 나비,flyv 보라 나비,key 하트 열쇠,cross 은 십자가,chain 은 체인,pin 옷핀,skull 해골 리본,disco 미러볼,badge 훈장,xlipstick 립스틱,xperfume 향수,lips 입술'],
['3s','간식·소품','xcandy 사탕,xlolli 막대사탕,xcherry 체리,xberry 딸기,xcake 조각 케이크,xbcake 생일 케이크,xice 아이스크림,vhand 손가락 브이,env 러브레터,stamp 우표,balloon 하트 풍선,pencil 하트 연필,note 음표,xphone 폴더폰,hat 별 고깔모자,xgift 선물'],
['3t','반짝이·날씨','tw 흰 반짝이,twp 핑크 반짝이,twg 금 반짝이,twb 하늘 반짝이,bokeh 빛망울,snow 눈송이,snowb 하늘 눈송이,rain 무지개,cloud 구름,moon 달,lace 레이스,xsun 해님,xsanta 산타 모자,xtree 트리,xsnowman 눈사람,xshell 조개,xpalm 야자수']];
SP.CAT.unshift(...N.map(g=>[g[0],g[1],g[2].split(',').map(t=>{const i=t.indexOf(' '),k=t.slice(0,i);ST['3'+k]={n:t.slice(i+1),src:'a/'+k+'.webp'};return'3'+k})]));
SP.loadArt=()=>Promise.all(Object.values(ST).filter(s=>s.src).map(s=>new Promise(r=>{const i=new Image();i.onload=()=>{s.im=i;r()};i.onerror=()=>r();i.src=s.src+'?v=1'})));
})();
