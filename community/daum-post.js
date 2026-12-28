(function(){
function C(n,t,x,me,re){return{n:n,t:t,x:x,me:me||0,re:re||0}}
function sw(x,k,l){return '<label class="xk"><input type="checkbox" data-f="'+k+'"'+(x[k]?' checked':'')+'> '+l+'</label>'}
DAUM({store:'editsoceur-daum-post-v1',
def:{r:'9:16',cafe:'필름 한 롤',board:'이번 달 한 롤',title:'할아버지 카메라로 시작합니다',nick:'두부한모',time:'14:18',views:'8445',like:'364',body:'장롱에서 나온 카메라인데 셔터 소리가 너무 좋아서\n가입했어요.\n할아버지가 삼십 년 전에 쓰시던 것이라고 합니다.',imgs:[],
 list:[C('산들바람','14:22','상태가 정말 좋네요'),C('돌담길','14:25','노출계 살아 있나요?'),C('두부한모','14:27','바늘이 움직여요!',1,1)]},
add:C('구경꾼','14:31','댓글 내용'),
card:function(x,esc){return '<div class="dcr c2"><label>닉네임<input data-f="n" value="'+esc(x.n)+'"></label><label>시간<input data-f="t" value="'+esc(x.t)+'"></label></div><label>내용<textarea data-f="x" rows="3">'+esc(x.x)+'</textarea></label><div class="xks">'+sw(x,'me','글쓴이')+sw(x,'re','답글')+'</div>'},
html:function(S,esc){return '<ul id="cms">'+S.list.map(function(c){return '<li data-n="'+esc(c.n)+'" data-t="'+esc(c.t)+'" data-me="'+c.me+'" data-re="'+c.re+'">'+esc(c.x)+'</li>'}).join('')+'</ul>'}});
})();
