# Editsoceur

> ⚠️ 이 저장소는 **메인(`main`) 브랜치만** 사용합니다. 작업용 브랜치를 만들지 말고 `main`에 직접 커밋·푸시하세요.

앱 화면을 흉내 낸 목업(모형) 모음입니다. HTML/CSS/JS만 사용하며, 빌드나 설치 없이 `index.html`을 브라우저로 열면 메인 메뉴가 나옵니다.

- 메인 메뉴: `index.html` (각 앱 폴더로 이동하는 버튼 모음)
- 앱 폴더 하나 = 앱 하나. 폴더 안의 `index.html`이나 대표 `*.html`이 진입점입니다.
- 대부분의 폴더에는 `*.html`(화면), `*.css`(스타일), `*.js`(동작)가 짝을 이뤄 들어 있습니다.
- 편집 화면 작성 규칙은 [`CLAUDE.md`](CLAUDE.md)를 참고하세요.

## 여백 규칙 (모든 화면 공통, 항상 적용)

새 화면을 만들거나 기존 화면을 고칠 때는 아래 규칙을 늘 지킨다. (릴스 참고)

1. **같은 묶음 안의 간격은 8px**
2. **묶음과 묶음 사이의 간격은 24px**
3. **카드 안쪽 여백은 위·아래·왼쪽·오른쪽 모두 16px**
4. **버튼 높이는 48px 이상**
5. **버튼 사이 간격은 8px**
6. **왼쪽 정렬선을 맞춘다** (같은 묶음 안의 글자·입력칸·카드가 같은 왼쪽 선에서 시작)

편집 패널(`ps-editor.css` 끝부분)은 이 규칙이 이미 적용되어 있다.

## 루트 공통 파일

| 파일 | 역할 |
|---|---|
| `index.html` | 메인 메뉴 (앱 목록 버튼) |
| `home.css` | 메인 메뉴 스타일 |
| `404.html` | 없는 페이지 접근 시 보이는 화면 |
| `nozoom.js` | 모든 페이지에서 두 번 터치·핀치 확대 및 입력창 자동 확대 방지 |
| `cache-clear.js` | 새 버전 감지 시 이전 캐시를 지우고 다시 불러옴. 우측 상단 "캐시삭제" 버튼 제공 |
| `save-name.js` | 저장 파일명 생성 (`이름_YYYYMMDD-HHmmss-SSS.확장자`) |
| `back-anim.js` | 뒤로 가기 버튼 누를 때 짧은 애니메이션 |
| `chat-capture.js` | 채팅 화면을 PNG로 저장할 때 배경을 투명하게 하고 말풍선·글씨만 남김 |
| `upl.js` | 사진 입력(`input[type=file]`)을 썸네일·변경·삭제 카드 UI로 바꿈 |
| `screen-anim.js` | 편집 화면의 미리보기 애니메이션 재생 및 MP4 저장 |
| `ps-tabs.js` | 편집 패널 탭과 미리보기 모드 전환 |
| `ps-base.css`, `ps-editor.css`, `ps-shell.css` | 편집 화면 공통 스타일 (`ps-editor.css`의 `.upl`이 사진 카드 스타일) |

## 앱 폴더 목록

### 메신저 · 통화
| 폴더 | 앱 | 주요 파일 |
|---|---|---|
| `kakao/` | 카카오톡 | `index`(목록), `chats`, `chat`(채팅방), `friends`, `profile`(상대·내 프로필 탭), `call`(보이스톡·페이스톡 탭), `noti`, `open`, `search`, `home`, `wide`(16:9 채팅). 미리보기 그림은 `lib/`(Edit_video 복사본) |
| `imessage/` | iMessage | `message`(채팅), `wide`(16:9) |
| `galaxy-messages/` | 갤럭시 문자 | `galaxysms` |
| `telegram/` | 텔레그램 | `telegram`(채팅) |
| `discord/` | Discord | `discord` |
| `buddy/` | 버디버디 | `buddybuddy` |
| `위챗/` | WeChat | `chats`(목록), `chat`(대화방), `contacts`, `profile` |
| `call/` | 전화 | `call`(통화 화면), `sushin`(수신 화면), `studio` |
| `Old/Phone/` | 구형 전화 | `phone` |
| `featurephone/` | 피처폰 | `oldphone` |
| `zoom/` | Zoom | `zoom`(화상 회의 화면) |
| `notifications/` | 알림 화면 | `notify`(알림 목록), `images/`(앱 아이콘) |

### SNS · 커뮤니티
| 폴더 | 앱 | 주요 파일 |
|---|---|---|
| `instagram/` | 인스타그램 | `post`, `story`, `reels`, `dm`, `profile`, `comments`, `live`, `videocall`, `askmeanything`, `instagram-story-list`; `studio.*`는 편집 패널 공통 스타일/스크립트, `*-anim.js`는 애니메이션 |
| `old-instagram/` | 고전 인스타그램 | `old-instagram`, `old-post` |
| `twitter/` | X(트위터) | `timeline`(모바일), `timeline-pc`, `tweet`, `dm`, `notify`, `profile`, `search`, `back`, `common.js` |
| `facebook/` | 페이스북 | `facebook`(게시물), `facebook-new`(신버전), `fb2` |
| `tiktok/` | 틱톡 | `tiktok`, `tiktok-comments`, `tiktok-live`, `tiktok-livefeed` |
| `everytime/` | 에브리타임 | `board`(게시판), `post`(게시물), `dm`(쪽지), `eanim.js`(애니메이션) |
| `community/` | 커뮤니티 | `instiz`, `theqoo`(게시판), `post`(게시글), `edit.js` |
| `weverse/` | 위버스 | `weversepost`, `weversestory`, `weversedm` |
| `fromm/` | 프롬 | `fromm`, `list`(목록), `artist`(아티스트 프로필) |
| `kakaostory/` | 카카오스토리 | `kakaostory` |
| `sumone/` | 썸원 | `sumone` |
| `spinspin/` | 스핀스핀 | `main`, `notify` |
| `setlog/` | 셋로그 | `setlog` |
| `postype/` | 포스타입 | `main`, `detail`, `comments`, `search` |
| `네이버블로그/` | 네이버 블로그 | `main`, `myblog`, `post1`(사진형 글), `post2`(글) |
| `tinder/` | 틴더 | `tinder`, `tinder-swipe.js`(스와이프 동작) |
| `bubble/` | Bubble | `bubble` |
| `macbook/` | Mac 사진 부스 | `photo-booth` |

### 동영상 · 음악 · 콘텐츠
| 폴더 | 앱 | 주요 파일 |
|---|---|---|
| `youtube/` | YouTube | `home-pc`(PC 홈), `detail`/`detail-pc`(영상), `channel`/`channel-pc`, `comments`, `timeline` |
| `netflix/` | 넷플릭스 | `main`, `detail`, `player`(재생), `*-pc`(PC 버전), `profile-pc` |
| `webtoon/` | 웹툰 | `main`, `detail`, `viewer`(네이버웹툰 뷰어), `kakaopage`, `kakaodetail` |
| `manhwa/` | 만화 | `index` |
| `laftel/` | 라프텔 | `index` |
| `music/` | 음악 | `music-home`(홈), `playlist`, `lyrics`(가사) |
| `spotify/` | Spotify | `index`, `artist` |
| `soundcloud/` | SoundCloud | `SoundCloudMain`(검색), `SoundCloudPlayback`(재생) |
| `pinterest/` | Pinterest | `home`, `home-pc`, `detail` |
| `ShowMeTheMoney/` | 쇼미더머니 자막바 | `ShowMeTheMoney` |

### 검색 · 뉴스 · 지도 · 쇼핑
| 폴더 | 앱 | 주요 파일 |
|---|---|---|
| `google/` | Google | `google search`(검색), `google person search`, `google-image`, `google-video`, `recaptcha` |
| `naver/` | 네이버 | `search`(검색기록), `jisikin2`(지식iN), `profile`(인물) |
| `namuwiki/` | 나무위키 | `wiki`(문서), `studio` |
| `news/` | 뉴스 (가짜) | `news`(기사), `news-table` |
| `news-table/` | 뉴스 표 | `news-table` |
| `map/` | 지도 | `map` |
| `translate/` | 번역 | `index` |
| `darkweb/` | Dark Web | `darkweb`, `darkweb-detail` |
| `bunjang/` | 번개장터 | `main`, `detail`(상단), `detail-mid`(혜택·정보), `detail-bot`(하단·판매자), `chat` |
| `daangn/` | 당근 | `main`, `detail`, `chat` |
| `appstore/` | 앱스토어 | `index`, `index.js` |

### 기기 · 기본 앱
| 폴더 | 앱 | 주요 파일 |
|---|---|---|
| `apple/` | Apple 기기 | `lockscreen`(아이폰 잠금화면), `calendar`(캘린더 16:9), `airdrop` |
| `ipad/` | 아이패드 | `index`(홈 화면) |
| `homescreen/` | 홈 화면 | `index` |
| `pc/` | 윈도우 | `windows-login`(로그인 화면) |
| `mail/` | Gmail | `gmail`, `gmail.js`, `gmail.css` |
| `calc/` | 계산기 | `index` |
| `시계/` | 시계 | `clock.js`(시계 동작), `editor.js`(편집) |
| `memo/` | 메모 | `index` |
| `letter/` | 편지지 | `letter` |
| `camera/` | 카메라 | `camera` |
| `logo/` | 로고 | `index` |
| `meme/` | MEME | `index` |
| `gallery/` | 갤러리 | `gallery`(목록), `photos`, `photosfolder`(폴더), `detail`(사진 상세), `studio` |
| `chatgpt/` | ChatGPT | `gpt`(편집기), `gpt-pc`(PC), `gpt-anim.js`, `back.js` |
| `animalcrossing/` | 동물의 숲 말풍선 | `animal-crossing` |
| `etc/` | 기타 | `bereal`, `guideline_ko`(증명사진 가이드), `shomei_shashin`(일본 증명사진), `스냅챗`(자막바) |

### 사진 · 이미지 편집 (`edit/`)
`edit/index.html`에서 아래 효과 페이지로 이동합니다.

| 폴더 | 효과 |
|---|---|
| `edit/pop/` | Pop Art |
| `edit/pixel/` | Pixel Art |
| `edit/ascii/` | ASCII Art |
| `edit/fourcut/` | 4컷 사진 |
| `edit/punching/` | 펀칭 구도 합성 ([README](edit/punching/README.md)) |
| `edit/topaz/` | Porcelain Blur ([README](edit/topaz/README.md)) |
| `edit/quality-degradation/` | 화질 저하 효과 |

## 실행 방법

1. 저장소를 내려받습니다.
2. `index.html`을 브라우저로 엽니다.
3. 원하는 앱을 누르거나, 앱 폴더의 `index.html`을 직접 엽니다.

외부 폰트(Pretendard)와 일부 라이브러리는 CDN에서 불러오므로 인터넷 연결이 필요합니다.
