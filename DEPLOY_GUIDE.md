# 🍋 레몬 크리스마스 — 홈 화면 설치용 PWA 배포 가이드

이 폴더만 통째로 올리면 끝! 별도 빌드·설치 없이 **정적 파일 그대로** 배포됩니다.

## 📦 들어 있는 파일
| 파일 | 역할 |
|---|---|
| `index.html` | 앱 본체 (3D 시네마틱 선물상자·오르골·메시지 보내기) |
| `manifest.webmanifest` | 앱 이름·아이콘·테마색 등 PWA 정보 |
| `sw.js` | 서비스워커 (오프라인에서도 100% 열림) |
| `icon-192.png` · `icon-512.png` | 앱 아이콘 (홈 화면용) |
| `maskable-192.png` · `maskable-512.png` | 적응형 아이콘 (Android 원형·둥근 마스크용) |
| `apple-touch-icon.png` | iPhone 홈 화면 아이콘 (180×180) |
| `bg.jpg` · `gift_box.png` · `gift_open.png` | 겨울밤 배경·선물상자 그림 |

---

## 🚀 3줄 초간단 배포 (택 1)

### ① Vercel — 드래그 & 드롭 (가장 쉬움, 1분)
1. https://vercel.com 에 로그인 → **Add New… → Project**
2. **Deploy without Git / 드래그&드롭** 영역에 이 폴더(또는 zip)를 그대로 끌어다 놓기
3. **Deploy** 클릭 → 나오는 `https://…vercel.app` 주소가 끝! (그 주소를 카톡으로 보내면 됩니다)

### ② Netlify Drop — 로그인 없이도 가능
1. https://app.netlify.com/drop 접속
2. 이 폴더를 화면에 끌어다 놓기 → 생긴 `https://…netlify.app` 주소 사용

### ③ GitHub Pages — 주소가 계속 남는 방식
1. GitHub에 새 저장소(repository) 만들고 이 폴더의 파일들을 업로드
2. 저장소 **Settings → Pages → Branch: main / (root) → Save**
3. 1~2분 뒤 `https://아이디.github.io/저장소이름/` 주소로 열림

> 📌 Vercel에 GitHub 저장소를 연결해 두면, 이후 파일만 바꿔 올려도 자동 배포됩니다.
> 📌 주소는 반드시 **https://** 여야 홈 화면 설치(서비스워커)가 동작합니다.
> 📌 파일은 반드시 폴더 **안의 파일들이 최상위**에 오게 올리세요 (`index.html`이 바로 root에 있어야 함).

---

## 📲 휴대폰 홈 화면에 앱처럼 설치하기

- **Android (Chrome)**: 사이트를 연 뒤 화면 오른쪽 아래 **「📲 홈 화면에 추가」** 배지를 탭 →(또는 주소창 ⋮ 메뉴 → **앱 설치 / 홈 화면에 추가**) → **설치**
- **iPhone (Safari)**: 사이트를 연 뒤 하단 **공유(⬆️) 버튼 → 「홈 화면에 추가」 → 추가**

설치하면 주소창 없이 전체 화면(standalone)으로 열리고, **비행기 모드·지하철에서도 100% 열립니다.**

---

## 🔄 나중에 내용을 고쳤을 때
1. 바꾼 파일을 다시 업로드(재배포)
2. `sw.js` 맨 위의 `CACHE_VERSION`을 `'v1'` → `'v2'`로 한 글자만 올려 주세요 (휴대폰 캐시가 새 버전으로 바뀝니다)
3. 아이폰은 기존 홈 화면 아이콘을 지우고 다시 추가하면 즉시 반영됩니다
