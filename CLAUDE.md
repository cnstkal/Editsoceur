# 프로젝트 규칙 (목업 모음)

## 사진 입력 UI (반드시 지킬 것)
새 페이지를 만들거나 기존 페이지에 사진 입력을 추가할 때는 항상 아래 형태를 따른다.
직접 `input[type=file]`만 두지 않는다.

- 편집 패널(`.ps-side`) 안에 단일 사진 입력은 **라벨 한 개**로 쓴다.
  `<label>사진 이름<input type="file" accept="image/*" id="iXxx"></label>`
  → `upl.js`가 이 라벨을 썸네일 · 제목 · 파일명 · [변경] · [삭제] 카드로 바꾼다.
- 페이지에는 항상 아래 두 파일을 넣는다(경로는 페이지 깊이에 맞춘다).
  - `<link rel="stylesheet" href="…/ps-editor.css?v=15">` (head)
  - `<script src="…/upl.js?v=6" defer></script>` (body 끝)
- 여러 장 고르는 입력(`multiple`), 숨김 입력(`hidden`), 폰트 파일 입력은 카드 대상이 아니다.
- 카드 스타일을 바꿀 때는 `ps-editor.css`의 `.upl` 규칙만 수정한다. 페이지마다 따로 꾸미지 않는다.

## 뒤로 링크
- 헤더의 뒤로 링크는 `<a class="ps-back" href="…">‹ 뒤로</a>` 형식만 쓴다. 인라인 `style`로 색을 바꾸지 않는다.

## 편집 패널 공통
- 편집 패널 컨트롤은 `instagram/studio.css`(`../instagram/studio.css`)를 기준으로 한다.
  `studio.css` 다음에 불러와서 공통 디자인을 입힌다. 목업(미리보기) 영역 규칙은 각 페이지의 `studio.css`에 남긴다.

## 공통 스크립트
- `cache-clear.js`: 모든 페이지 오른쪽 상단 "캐시삭제" 버튼. 새 페이지에도 `</body>` 앞에 넣는다.

## ios26 폴더 (음악·전화·지도·캘린더 iOS 26 화면)
- `ios26/lib/`는 Edit_video 저장소의 그리기 파일을 그대로 복사한 것. 모양을 고칠 때는 Edit_video에서 고친 뒤 다시 복사한다. 예외: `lib/ios/kit.js`의 `scan(c,t)`(지금 장면에 보이는 문구만 찾기)는 여기에만 있다.
- `ios26/shell.js`가 화면 고르기·문구/사진 바꾸기·저장을 맡고, 각 페이지의 `window.SCR`에 화면 목록(모션 id, 보여 줄 시각, 이름)이 있다.

## buddy 폴더 (버디버디 PC 화면)
- `buddy/lib/`는 Edit_video 저장소의 `ios/kit.js`, `buddy/art.js`, `buddy/m/*.js`를 그대로 복사한 것. 모양은 Edit_video에서 고친 뒤 다시 복사한다. `lib/one.js`(지금 장면의 문구·사진 찾기)만 여기에 있다.
- 화면 고르기·저장은 `ios26/shell.js`를 같이 쓰고(`SCR.pc=1`), 화면 목록은 `buddy/index.html`의 `window.SCR`에 있다.

## kakao 폴더 (카카오톡 화면, 이미지 전용)
- 메뉴 `index.html` → 화면 페이지. **편집칸은 에딧소스의 것을 그대로 두고 미리보기 그림만 Edit_video 것으로 그린다(사용자 요청).** 친구·채팅 목록·채팅방·프로필은 예전 편집기(`friends.js`·`chats.js`·`chat.js`·`profile.js`)가 값을 `view.js`(`KV`)의 캔버스에 넘긴다. 통화·알림·오픈채팅·검색·홈 화면은 `simple.js`.
- **`call.html`은 탭이 기본·보이스톡·페이스톡 한 줄이다(기본/이미지로 나누지 않음, 사용자 요청).** 인원·이름·사진·화면·시간은 보이스톡 탭에, 페이스톡 탭에는 같은 것 + 화면 사진(값은 같이 씀). 상대·내 프로필은 `profile.html`의 탭(`?who=me`, `persist.js`가 따로 저장).
- **카카오톡 화면에는 상단바(시계·배터리)가 없다. 그 자리(위 44px)까지 잘라 낸다(사용자 요청, `view.js`의 `TOP`). 다시 넣지 않는다.** 모든 화면의 기본 탭에는 '화면 모서리'(둥글게·각지게)만 있다(`view.js`가 넣고 값 `kakao_corner`는 화면끼리 같이 씀). 글·사진 칸은 다른 탭에 두고, 새 화면은 빈 `data-t="기본"` 칸을 둔다.
- 그리기 코드 `lib/`는 `python3 -I kakao/tools/port.py <Edit_video 폴더>`로 다시 복사하고(손으로 고치지 않음), 파일이 늘면 `lib.list` 순서대로 각 페이지의 script 줄도 맞춘다. 영상·전환 효과는 Edit_video `kakao/`에 있다.
- **통화 영상 저장(`video.js`, 사용자 요청): 폰에서는 바로 저장하지 않고 PNG 처럼 미리보기 창(`save-preview.js`)에 영상이 뜬 뒤 '저장'을 누른다. '걸려 온 전화'는 고른 버튼(수신·거절)이 끝나기 1초 전에 눌린다. '거는 중'은 점 세 개가 움직이는 영상(길이는 같은 칸). '통화 중'일 때 00:01부터 '통화 시간' 칸의 시간까지 1초씩 세고, 영상 길이도 그 초만큼이다.** 단추는 PNG 저장 바로 옆이다(사용자 요청). **MP4만 저장한다(투명 배경 안 씀, 사용자 요청).** 둥근 모서리 바깥은 흰색, 10분까지. 30fps, 886×1822.
- `wide.html`과 `anim.js`·`studio.js` 등은 다른 앱도 쓰므로 지우지 않는다.
