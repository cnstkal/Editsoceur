/* 오른쪽 위 "직접 체험하기": Edit_video 에서 그림을 옮겨 온 화면에만 붙임(사용자 요청). 이미지로 옮기며 빠진 움직임은 그쪽에서 직접 눌러 볼 수 있음.
   <script src="../try.js?v=1" data-a="kakao/live.html"></script> */
(function(){var a=(window.TRY||(document.currentScript&&document.currentScript.getAttribute('data-a')));if(!a||document.querySelector('.try-btn'))return;
function add(){var b=document.createElement('a');b.className='try-btn';b.textContent='직접 체험하기';b.target='_blank';b.rel='noopener';b.href='https://cnstkal.github.io/Edit_video/'+a;b.setAttribute('data-html2canvas-ignore','true');
b.style.cssText="position:fixed;top:10px;right:10px;z-index:90;height:32px;padding:0 13px;border-radius:10px;background:#e8457a;color:#fff;font:600 13px/32px Pretendard,-apple-system,sans-serif;letter-spacing:-.02em;text-decoration:none;box-shadow:0 2px 6px rgba(0,0,0,.18)";document.documentElement.appendChild(b)}
if(document.body)add();else document.addEventListener('DOMContentLoaded',add)})();
