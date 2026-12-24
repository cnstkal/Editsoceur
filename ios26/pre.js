/* kit.js 바로 다음에 불러온다. 화면 모서리를 각지게 저장할 수 있게 함 */
(function(){var c=K.clip;K.square=true;K.clip=function(x,y,w,h,r,f){return c(x,y,w,h,K.square&&w>=392&&h>=850&&w<400?0:r,f)}})();
