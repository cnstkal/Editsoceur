/* 그리기 파일보다 먼저: 그리기 파일이 부르는 그림을 적어 두어 ready.js 가 다 받을 때까지 기다린다 */
(function(){var I=window.Image,L=window.OLDIMG=[];window.Image=function(w,h){var i=new I(w,h);L.push(i);return i};window.Image.prototype=I.prototype})();
