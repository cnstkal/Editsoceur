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
- 메뉴 `index.html` → 화면마다 한 페이지. **편집칸은 에딧소스 모양(탭·라벨·사진 칸·초기화/PNG 저장), 미리보기만 Edit_video 그림(사용자 요청).** 모양은 `still.css`·`still.js`.
- `lib/`와 화면 페이지는 `python3 -I kakao/tools/port.py <Edit_video 폴더>`로 다시 만든다(손으로 고치지 않음). 저장 칸은 `ed-kakao`.
- 영상·전환 효과 원본은 Edit_video `kakao/`에 있다.
- `wide.html`과 `anim.js`·`studio.js` 등은 다른 앱도 쓰므로 지우지 않는다.
