/* 오른쪽 위 "직접 체험하기": Edit_video 에서 그림을 옮겨 온 화면에만 붙임(사용자 요청). 이미지로 옮기며 빠진 움직임은 그쪽에서 직접 눌러 볼 수 있음.
   <script src="../try.js?v=1" data-a="kakao/live.html"></script> */
(function(){var a=(window.TRY||(document.currentScript&&document.currentScript.getAttribute('data-a')));if(!a||document.querySelector('.try-btn'))return;
function add(){var b=document.createElement('a');b.className='try-btn';b.textContent='직접 체험하기';if(a.slice(0,2)==='./')b.href=a;else{b.target='_blank';b.rel='noopener';b.href='https://cnstkal.github.io/Edit_video/'+a}b.setAttribute('data-html2canvas-ignore','true');
var css='height:32px;padding:0 13px;border-radius:10px;background:#e8457a;color:#fff;font:600 13px/32px Pretendard,-apple-system,sans-serif;letter-spacing:-.02em;text-decoration:none;white-space:nowrap;flex:none;box-sizing:border-box;';
/* 뒤로 버튼과 같은 줄에 놓임. 떠 있지 않고 스크롤하면 같이 올라감(사용자 요청) */
var t=document.querySelector('.ps-top');if(t){t.style.position='static';t.style.display='flex';t.style.justifyContent='space-between';t.style.alignItems='center';b.style.cssText=css+'margin:-6px 0 -6px auto';t.appendChild(b)}
else{b.style.cssText=css+'position:absolute;top:10px;right:10px;z-index:9';document.body.appendChild(b)}}
if(document.body)add();else document.addEventListener('DOMContentLoaded',add)})();
