/* 고정 필터: 사용자가 준 튜토리얼 사진 10장에 적힌 수치 그대로. 누르면 아래 단계가 '효과' 탭에 들어가 하나씩 고칠 수 있다.
   새 필터는 한 줄 더하면 된다. 단계는 적힌 순서대로(레이어는 아래 것부터) 걸린다. */
(function(){
var cb=function(r,g,b){return {t:'cb',on:1,r:r,g:g,b:b}},bc=function(b,c){return {t:'bc',on:1,b:b,c:c}},hsl=function(h,s,l){return {t:'hsl',on:1,h:h,s:s,l:l}},ly=function(c,m,o){return {t:'layer',on:1,color:c,m:m,o:o}};
var nz=function(s,a){return {t:'noise',on:1,s:s,a:a,k:'gray'}};
window.CM.FILTERS=[
 {id:'coolblue',n:'쿨 블루',fx:[bc(9,21),cb(-7,-4,40)]},
 {id:'hotpink',n:'핫핑크',fx:[cb(45,36,48),hsl(-10,15,10),ly('#c63671','soft',70),ly('#fee98e','burn',60),ly('#8ca7f4','pin',45)]},
 {id:'plum',n:'플럼',fx:[bc(-25,45),cb(29,5,-30),ly('#ebf3fd','color',85),ly('#87dade','soft',75),ly('#de6391','burn',65)]},
 {id:'deepbrown',n:'딥 브라운',fx:[bc(12,30),cb(-5,-5,-5)]},
 {id:'bright',n:'화사하게',fx:[cb(29,31,35),bc(25,-7)]},
 {id:'lilac',n:'라일락 블룸',bloom:60,fx:[ly('#fa0019','soft',40),ly('#fa7cce','dodge',39),ly('#7fb7f9','color',32),{t:'gray',on:1,o:20}]},
 {id:'rosebrown',n:'로즈 브라운',fx:[ly('#be9e88','soft',100),ly('#ffe4ef','soft',100),ly('#654f42','soft',100),ly('#654f42','lighter',100)]},
 {id:'blueboom',n:'블루 붐',fx:[ly('#03167f','dodge',67),ly('#e9a2d7','burn',45),ly('#12630c','soft',90),ly('#620007','lighten',60),ly('#020661','lighter',45)]},
 {id:'honey',n:'허니 브라운',fx:[ly('#be9e89','soft',100),ly('#ffe3f1','soft',100),ly('#664e2c','soft',100),ly('#664e2c','soft',100)]},
 {id:'grainpink',n:'그레인 핑크',fx:[nz(55,20),ly('#f82d98','hue',100),ly('#fac4d2','burn',100),ly('#fff8f0','soft',100)]}
];
})();
