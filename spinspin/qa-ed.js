(function(){
function Q(q,a,o){var x={q:q,a:a,when:'2일 전 질문',star:'',lk:'0',cm:'0',img:'',lock:0};for(var k in o)x[k]=o[k];return x}
DCED({store:'editsoceur-spin-qa-v1',
def:{nm:'몽몽',title:'받은 질문',mv:'0',img:[{av:''}],
 qa:[Q('다음 굿즈에 강아지 키링도 나올까요?','',{star:'20',when:'방금 질문'}),Q('그림 그릴 때 듣는 노래가 있나요?','요즘은 잔잔한 피아노를 틀어 놔요.',{lk:'128',cm:'12'}),Q('작업 팁 좀 알려 주세요!','천천히 꾸준히 그리는 게 제일 중요해요.',{lk:'64',cm:'3',when:'6일 전 질문'})]},
lists:{
 img:{add:{av:''},card:function(x,u){return u.pic(x,'av','프로필 사진')}},
 qa:{add:Q('새 질문','',{when:'방금 질문'}),card:window.SPQA}}});
})();
