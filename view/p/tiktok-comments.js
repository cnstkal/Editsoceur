/* 틱톡 댓글: 댓글 창만(뒤 영상 없음). 피드의 댓글 창과 같은 그림, 높이는 댓글 수에 맞춤 */
(function(){var d=VW.d;
VW.page({el:'#snap',name:'tiktok-comments',top:0,min:0,bg:null,draw:function(){var o=TTCMPAGE(),h=Math.max(520,Math.ceil(d.cmHeight(o.list)));
 d.cmsheet({y:0,iy:h-84,bottom:h,head:'댓글 '+o.cnt,list:o.list,me:o.me,ph:o.ph});return h}})})();
