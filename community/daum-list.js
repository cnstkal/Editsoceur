(function(){
function P(ti,n,d,v,c,o){var x={ti:ti,n:n,d:d,v:v,c:c,nt:0,nw:0,pic:0,img:''};for(var k in o)x[k]=o[k];return x}
function sw(x,k,l){return '<label class="xk"><input type="checkbox" data-f="'+k+'"'+(x[k]?' checked':'')+'> '+l+'</label>'}
DAUM({store:'editsoceur-daum-list-v1',
def:{r:'9:16',cafe:'필름 한 롤',board:'이번 달 한 롤',list:[
 P('사진 올릴 때 필름과 카메라 이름을 적어 주세요','감도이백','26.12.09','104015','0',{nt:1}),P('다음 출사는 1월 둘째 토요일, 옛 골목입니다','감도이백','26.12.06','82970','0',{nt:1}),
 P('할아버지 카메라로 시작합니다','두부한모','14:18','8445','42',{nw:1,pic:1}),P('12월 한 롤: 촛불 하나로 찍은 저녁','초록대문','13:52','2548','23',{nw:1,pic:1}),P('렌즈는 하나만 남긴다면 몇 mm 쓰세요?','돌담길','12:07','2502','84',{nw:1}),
 P('필름이 끝까지 안 감깁니다','느티나무','26.12.25','1098','13',{pic:1}),P('12월 한 롤: 길가의 빨간 차','물수제비','26.12.25','1873','19',{pic:1}),P('비 오는 날 우산 아래에서 찍은 신호등','까치밥','26.12.23','988','9'),P('해가 짧아져서 감도를 올렸습니다','먼산','26.12.22','764','6'),P('같은 자리, 네 계절','산들바람','26.12.21','3310','45')]},
add:P('새 게시글','구경꾼','14:35','1','0',{nw:1}),
card:function(x,esc){function f(k,l){return '<label>'+l+'<input data-f="'+k+'" value="'+esc(x[k])+'"></label>'}
 return f('ti','제목')+'<div class="dcr c2">'+f('n','닉네임')+f('d','시간')+'</div>'+(x.nt?f('v','조회수'):'<div class="dcr c2">'+f('v','조회수')+f('c','댓글')+'</div><label>사진<input type="file" accept="image/*" data-f="img"></label>')+'<div class="xks">'+sw(x,'nt','공지')+(x.nt?'':sw(x,'nw','새 글')+sw(x,'pic','사진 칸'))+'</div>'},
html:function(S,esc){return '<ul id="dlist">'+S.list.map(function(p){return '<li'+['ti','n','d','v','c','nt','nw','pic','img'].map(function(k){return ' data-'+k+'="'+esc(p[k])+'"'}).join('')+'></li>'}).join('')+'</ul>'}});
/* 공지를 켜고 끄면 칸이 바뀌므로 다시 그린다 */
document.getElementById('list').addEventListener('change',function(e){if(e.target.dataset.f==='nt'){var s=JSON.parse(localStorage.getItem('editsoceur-daum-list-v1'));var i=+e.target.closest('.xc').dataset.i,c=e.target.closest('.xc');if(!s)return;c.querySelectorAll('[data-f="c"],[data-f="img"],[data-f="nw"],[data-f="pic"]').forEach(function(n){var b=n.closest('.upl')||n.closest('label');b.hidden=!!s.list[i].nt})}});
})();
