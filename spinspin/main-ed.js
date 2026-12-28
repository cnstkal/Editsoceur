(function(){
function Q(q,a,o){var x={q:q,a:a,when:'2일 전 질문',star:'',lk:'128',cm:'12',img:'',lock:0};for(var k in o)x[k]=o[k];return x}
DCED({store:'editsoceur-spin-main-v1',
def:{nm:'몽몽',id:'@mong',cat:'일러스트',bio:'하얀 강아지랑 같이 그림 그리는 몽몽이에요.',fol:'12,841',ans:'4',posts:'3',fw:'0',mem:'0',
 img:[{av:'',cover:''}],st:[{q:'다음 굿즈에 키링도 나올까요?',a:'스타 감사합니다!!!',star:'20'},{q:'작업 시간은 하루에 어느 정도예요?',a:'보통 5시간 정도요.',star:'5'}],
 qa:[Q('그림 그릴 때 듣는 노래가 있나요?','요즘은 잔잔한 피아노를 틀어 놔요. 가사가 있으면 따라 부르게 돼서요 ㅋㅋ'),Q('다음 굿즈에 강아지 키링도 나올까요?','키링 지금 샘플 뽑는 중이에요. 다음 달에 공개할게요 🐶',{star:'20',when:'3일 전 질문'})]},
lists:{
 img:{add:{av:'',cover:''},card:function(x,u){return u.pic(x,'av','프로필 사진')+u.pic(x,'cover','배경 사진')}},
 st:{add:{q:'새 질문',a:'답변',star:'5'},card:function(x,u){return u.f(x,'q','질문')+u.f(x,'a','답변')+u.f(x,'star','스타')}},
 qa:{add:Q('새 질문','',{when:'방금 질문',lk:'0',cm:'0'}),card:window.SPQA}}});
})();
