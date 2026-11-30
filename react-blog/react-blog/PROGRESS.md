# PROGRESS.md — 작업 순서와 체크리스트

- 규칙: [AGENT.md](AGENT.md) · 스펙: [SPEC.md](SPEC.md)
- **1부(개발 세팅)** 를 먼저 끝내 모든 기능이 공통으로 쓰는 기반을 만든다.
- **2부(기능 개발)** 는 기능 하나씩 `API 함수 → 페이지 → 라우트 → 확인` 순으로 끝까지 완성한 뒤 다음 기능으로 넘어간다.
- 각 단계의 **확인** 항목을 통과해야 다음 단계로 넘어간다.

---

# 1부 — 프로젝트 개발 세팅

## S1. 앱이 뜨게 만들기 (기존 버그 수정)

지금은 `Layout`의 미선언 변수 때문에 화면이 아예 렌더되지 않는다.

- [x] `components/Layout.jsx` — `count`/`setCount` 디버그 버튼과 `useState` import 제거
- [x] `components/Header.jsx` — 홈 `NavLink`의 `end="false"` → `end`
- [x] `pages/HomePage.jsx` — `<a href="/posts">` 제거, `<Link>` 버튼 하나로 정리
- [x] `pages/PostDetailPage.jsx` — `parseId(postId)`로 변환, 이전/다음 글 숫자 연산 수정 (본 구현은 F2)
- [x] `pages/PostListPage.jsx` — `<a href>` → `<Link>` (데이터 연동은 F1)
- [ ] (선택) `index.html` `<title>` → "React Blog"

**확인**
- [x] `npm run dev` → `/`, `/posts`, `/posts/1` 에러 없이 렌더
- [x] `npm run lint` 오류 0

## S2. 폴더 구조

- [x] `src/start/api/`, `src/start/hooks/`, `src/start/store/` 폴더 생성 (`utils/`는 S3-1에서 생성)
- [x] `src/start_copy/`는 건드리지 않음 (백업)

## S3. HTTP 클라이언트

- [x] `src/start/api/client.js` — `axios.create({ baseURL: "https://jsonplaceholder.typicode.com", timeout: 10000 })` default export

**확인**
- [x] `grep -rn "jsonplaceholder.typicode.com" src/start` → `api/client.js` 한 줄

## S3-1. 검증 utils

- [x] `src/start/utils/validate.js` — `parseId`, `hasItems`
- [x] `src/start/utils/error.js` — `isCanceled`, `isNotFound`, `getErrorMessage`

**확인**
- [x] `wc -l src/start/utils/*.js` → 파일 3개 이하, 각 80줄 이하

## S4. 요청 상태 훅

- [x] `src/start/hooks/useRequest.js` — `useRequest(fetcher, deps)` → `{ status, data, error, retry }`
  - [x] effect마다 `AbortController` 생성, cleanup에서 `abort()`
  - [x] 취소 에러(`isCanceled`)는 무시
  - [x] `isNotFound(err)` → `"notFound"`, 그 외 → `"error"`
  - [x] `deps` 변경 시 즉시 `"loading"`으로 리셋
  - [x] `retry()`로 재요청

## S5. Zustand 스토어

- [x] `src/start/store/useBlogStore.js` — `posts: null`, `usersById: {}`, `setPosts`, `setUser`

## S6. 공통 UI

- [x] `components/Loading.jsx` — `<p className="loading">불러오는 중…</p>`
- [x] `components/ErrorMessage.jsx` — `getErrorMessage(err)` 문구로 `.error` 카드 + `onRetry` 있으면 "다시 시도" 버튼
- [x] `pages/NotFoundPage.jsx` — 선택 prop `message` 추가 (기본 문구 유지)

## S7. 라우트 골격

- [x] `App.jsx` 자식 라우트를 상대 경로로 정리 (S1에서 함께 처리)
- [x] 최종 라우트 전부 등록: `index`, `posts`, `posts/:postId`, `users/:userId`, `*`
- [x] `pages/UserPage.jsx` 생성 — 빈 껍데기 없이 F3 본 구현으로 바로 작성

**1부 완료 확인**
- [x] `npm run lint` 오류 0, `npm run build` 성공
- [x] `/`, `/posts`, `/posts/1`, `/users/1`, `/아무거나` 모두 에러 없이 렌더
- [x] `/아무거나` → 404 화면

---

# 2부 — 기능 개발

## F1. 글 목록 (`/posts`)

**API**
- [x] `api/posts.js` — `getPosts({ signal })` (`GET /posts`, `res.data` 반환)

**페이지** — `pages/PostListPage.jsx`
- [x] `DUMMY_POSTS` 제거
- [x] 스토어 `posts` 캐시가 있으면 바로 렌더, 없으면 `useRequest`로 `getPosts` → `setPosts`
- [x] `.post-list > .post-item`에 `#id` + `<Link to={/posts/:id}>제목</Link>`
- [x] 로딩 / 오류(+다시 시도) / 빈 목록(`.empty`)

**확인**
- [x] 실제 글 100개 표시, 첫 진입 시 "불러오는 중…"
- [x] 글 클릭 시 새로고침 없이 이동
- [x] 상세 → 뒤로가기 시 Network 탭에 `/posts` 재요청 없음 (캐시)
- [x] DevTools Offline → 오류 화면 + "다시 시도", Online 복구 후 정상 로드

## F2. 글 상세 (`/posts/:postId`)

**API**
- [x] `api/posts.js` — `getPost(id, { signal })`, `getPostComments(id, { signal })`
- [x] `api/users.js` — `getUser(id, { signal })` (작성자 이름 표시용)

**페이지** — `pages/PostDetailPage.jsx`
- [x] `parseId(postId)`로 변환, `null`이면 요청 없이 `NotFoundPage`
- [x] `getPost` → 성공 시 `post.userId`로 작성자(캐시 우선 → `setUser`) + 댓글 요청
- [x] 제목 · 본문 · 작성자 이름(`<Link to={/users/:userId}>`)
- [x] 댓글 목록(`.comment`: 이름 · 이메일 · 본문) + 댓글 수(`.badge`)
- [x] 목록 / 이전 글(id > 1) / 다음 글(id < 100) 버튼 — 숫자 연산
- [x] 글 404 → `NotFoundPage`, 작성자·댓글 실패 → 해당 영역에만 `ErrorMessage`

**확인**
- [x] `/posts/1` 정상, 이전/다음 이동 동작
- [x] `/posts/999` → 404 화면
- [x] `/posts/abc`, `/posts/0` → 404 화면 + Network 탭에 요청 없음
- [x] "다음 글" 빠르게 연속 클릭 → 마지막 글만 표시, 이전 요청 `(canceled)`
- [x] Slow 3G에서 진입 직후 다른 페이지로 이동 → `(canceled)`, 오류 화면 없음

## F3. 작성자 (`/users/:userId`)

**API**
- [x] `api/users.js` — `getUserPosts(id, { signal })`

**페이지** — `pages/UserPage.jsx`
- [x] `parseId(userId)` 검증 (F2와 동일 규칙)
- [x] `getUser`(캐시 우선 → `setUser`) + `getUserPosts`
- [x] 이름 · @username · 이메일 · 전화 · 웹사이트 · 회사명
- [x] 작성자의 글 목록 (각 글 → 상세 링크), 비어 있으면 `.empty`
- [x] 사용자 404 → `NotFoundPage`

**확인**
- [x] 상세 → 작성자 → 작성자의 글 → 상세 순환 이동 동작
- [x] 상세에서 본 작성자는 작성자 페이지에서 `/users/:id` 재요청 없음 (캐시)
- [x] `/users/11` → 404 화면

---

# 3부 — 최종 검증

- [x] 내부 경로 `<a href>` 없음 (`grep -rn "<a href=\"/" src/start`)
- [x] 컴포넌트/훅/스토어에 `axios` 직접 호출 · `fetch` 없음
- [x] 사용하지 않는 import · 변수 · `console.log` 없음
- [x] `npm run lint` 오류 0, `npm run build` 성공
- [x] StrictMode 개발 모드에서 첫 요청이 canceled로 보여도 화면 정상
- [x] [SPEC.md §8 수용 기준](SPEC.md) 전체 체크

---

# 4부 — 추가 기능 (SPEC §10 · §11)

## F4. 북마크 (`/bookmarks`)

- [x] `store/useMarkStore.js` — `bookmarks`, `toggleBookmark`, `clearBookmarks` + `persist`(localStorage)
- [x] `components/BookmarkButton.jsx` — ☆/★ 토글, `aria-pressed`
- [x] `PostList`에 북마크 버튼 (글 목록 · 작성자 · 북마크 페이지 공통), 글 상세 제목 옆
- [x] `pages/BookmarkPage.jsx` — 개수 · 전체 해제 · 빈 목록 안내
- [x] `App.jsx` 라우트 + Header "북마크" 링크 · 개수 배지

**확인**
- [x] 스토어 로직: 추가 · 해제 · 최근 순 · id 없는 값 무시 · 저장/복원 (Node 검사)
- [ ] 목록 ☆ 클릭 → ★ · Header 개수 증가, 다시 클릭 → 해제
- [ ] `/bookmarks`에 최근 순 표시 · 상세 이동 · Network 요청 없음
- [ ] 새로고침 후 유지, "전체 해제" → 빈 목록 안내

## F5. 형광펜 (글 상세 본문)

- [x] `useMarkStore` — `highlights`, `paintHighlight`, `eraseHighlight`, `clearHighlights` (겹침 잘라내기 · 입력 검증)
- [x] `components/Highlighter.jsx` — 도구 막대(4색 · 3크기 · 지우개 · 모두 지우기) + 드래그 선택 → 글자 위치 변환 + 구간 렌더
- [x] `index.css` — `.toolbar`, `.swatch`, `.hl`, `.hl-{color}`, `.hl-size-{1~3}`
- [x] `PostDetailPage` 본문을 `Highlighter`로 교체
- [x] 형광펜 아이콘 버튼으로 도구 패널 열기/닫기 (닫혀 있으면 칠하기 비활성)
- [x] 도구 사용 중 본문 커서 → 색별 형광펜 아이콘 / 지우개 아이콘 (`index.css` SVG 커서)
- [x] 도구 버튼 배경 투명(테두리 유지, 선택은 테두리 색) · 지우개 버튼을 아이콘으로 · 크기 버튼의 노랑 미리보기 제거
- [x] 형광펜 · 지우개 사용 중 드래그 선택 블록 숨김 (`.painting ::selection` 투명)

**확인**
- [x] 스토어 로직: 칠하기 · 덮어쓰기 · 부분 지우기 · 잘못된 입력 무시 · 글별 분리 · 저장/복원 (Node 검사)
- [ ] 4색 · 3크기 각각 칠해짐 (브라우저)
- [ ] 덧칠 → 겹친 부분만 새 색, 지우개 → 드래그한 부분만 지워짐
- [ ] 새로고침 · 다른 글 갔다 와도 유지
- [ ] 형광펜 버튼 클릭 → 색 · 크기 · 지우개 패널 표시, 다시 클릭 → 닫힘 · 드래그해도 칠해지지 않음
- [ ] 본문 위 커서가 선택한 색의 형광펜 / 지우개 아이콘으로 바뀜
- [ ] 도구 버튼 배경 투명 · 지우개 아이콘 표시 · 드래그할 때 파란 선택 블록이 보이지 않음

---

# 5부 — TanStack Query 전환 (SPEC §4 · §5)

> 1부 S4(`useRequest`) · S5(`useBlogStore`)와 `useUser`를 TanStack Query로 대체했다. 해당 파일은 삭제됨.

## T1. 설치 · 설정
- [x] `@tanstack/react-query` 5.108.x 설치
- [x] `queries/queryClient.js` — `staleTime` 5분, 404는 재시도 안 함 · 그 외 2번
- [x] `App.jsx`를 `QueryClientProvider`로 감쌈
- [x] `@tanstack/react-query-devtools` 설치 · `App.jsx`에 `ReactQueryDevtools` 연결
- [ ] 브라우저: `npm run dev`에서 devtools 버튼 표시 · 쿼리 목록 확인

## T2. 쿼리 정의
- [x] `queries/posts.js` — `postsQuery`, `postQuery`, `postCommentsQuery`
- [x] `queries/users.js` — `userQuery`, `userPostsQuery`

## T3. 화면 전환
- [x] `components/QueryStatus.jsx` — 오프라인 대기 · 로딩 · 오류(+다시 시도)
- [x] `PostListPage` · `PostDetailPage` · `UserPage`를 `useQuery`로 전환 (잘못된 id · 선행 데이터 대기는 `enabled`)
- [x] 삭제: `hooks/useRequest.js`, `hooks/useUser.js`, `store/useBlogStore.js`, `utils/error.js`의 `isCanceled`

**확인**
- [x] lint 0 · build 성공 · 서버 주소 `client.js` 한 곳
- [x] Node 검사 15/15: 정상 데이터 · 캐시 재사용(요청 0건) · 404 재시도 없음 · 구독 해제 시 취소(오류 아님) · `enabled:false` 요청 없음 · 재시도 규칙
- [ ] 브라우저: 목록 → 상세 → 뒤로가기 시 `/posts` 재요청 없음
- [ ] 브라우저: Offline → "오프라인이에요" 안내, Online 복구 시 자동 로드
- [ ] 브라우저: `/posts/999`, `/posts/abc`, `/users/11` → 404 · "다음 글" 연타 시 `(canceled)` · 오류 화면 없음

---

# 6부 — 회원 · 공지 · 게시글 · 검색 (SPEC §12~§17)

## M1. 회원
- [x] `useAuthStore` — 가입 · 로그인 · 로그아웃 · 정보 수정 · 비밀번호 변경 · 탈퇴 (해시 저장)
- [x] `utils/form.js` 유효성 검증, 전화번호 하이픈, 이메일 · 닉네임 중복 확인, 비밀번호 확인란
- [x] 개인정보 동의 체크, 주소 검색(카카오 우편번호), `RequireAuth` + 로그인 후 원래 화면 복귀

## M2. 공지사항
- [x] 홈에 목록(회원 전용), 상세 · 작성 · 본인 수정/삭제
- [x] 2026년 AI 기사 요약 20개(출처 확인 · 링크)

## M3. 게시글
- [x] 등록 · 본인만 수정/삭제 (id 101~), 작성 중 이탈 경고

## M4. 검색 · 페이지
- [x] 전체 검색창(화면 이동), 상세 검색창(글 목록 · 북마크 · 공지), 10개씩 페이지
- [x] 북마크 · 형광펜 회원별 분리, 이전 데이터 이전

**확인**
- [x] lint 0 · build 성공
- [x] Node 검사 29/29 (유효성 · 가입/로그인 · 권한 · 탈퇴 정리 · 기존 데이터 이전)
- [ ] 브라우저: 가입(주소 검색 포함) → 로그인 → 로그아웃 → 정보 수정 → 비밀번호 변경 → 탈퇴
- [ ] 브라우저: 비회원이 `/bookmarks` 접근 → 로그인 → 원래 화면 복귀
- [ ] 브라우저: 공지 20개 열람 · 작성 · 수정 · 삭제, 비회원은 안내만
- [ ] 브라우저: 게시글 작성/수정/삭제, 다른 회원에게는 수정 · 삭제 버튼 없음, 이탈 경고
- [ ] 브라우저: 두 검색창 · 페이지 이동 · 뒤로가기

---

## 진행 기록

| 날짜 | 단계 | 메모 |
| --- | --- | --- |
| 2026-11-30 | 준비 | AGENT.md · SPEC.md · PROGRESS.md · CLAUDE.md 작성 |
| 2026-11-30 | 준비 | PROGRESS.md를 세팅(1부) → 기능별(2부) 구조로 재편 |
| 2026-11-30 | S3-1 | utils/validate.js · utils/error.js 작성, AGENT.md에 utils 용량 규칙 추가 |
| 2026-11-30 | S1 | 빈 화면 원인(Layout 미선언 count) 등 기존 버그 수정, lint 오류 0 · build 성공 |
| 2026-11-30 | S1 | 브라우저에서 화면 정상 확인 (사용자) |
| 2026-11-30 | S2 | api/ · hooks/ · store/ 폴더 생성 |
| 2026-11-30 | S3–S7 | client.js · useRequest(useEffectEvent) · useUser · useBlogStore · Loading · ErrorMessage · PostList · NotFoundPage(message) · 라우트 등록 |
| 2026-11-30 | F1–F3 | 글 목록 · 글 상세(작성자 · 댓글 · 이전/다음) · 작성자 페이지 구현. lint 0 · build 성공 · API 실서버 확인 10/10 통과. 브라우저 수동 확인 남음 |
| 2026-11-30 | 검증 | 브라우저 수동 확인 전체 통과 (사용자) — 1부 · 2부 · 3부 완료 |
| 2026-11-30 | F4–F5 | 북마크 · 형광펜(상세 본문 드래그, 4색 · 3크기) 구현, SPEC §10 · §11 추가. 스토어 검사 16/16 · lint 0 · build 성공. 브라우저 확인 남음 |
| 2026-11-30 | F5 | 형광펜 아이콘 버튼 안에 도구 패널 정리, 도구별 커서 아이콘 추가. lint 0 · build 성공. 브라우저 확인 남음 |
| 2026-11-30 | F5 | 형광펜 버튼 투명 배경 · 지우개 아이콘 · 노랑 미리보기 제거 · 드래그 선택 블록 숨김 |
| 2026-11-30 | T1–T3 | TanStack Query 도입 (useRequest · useUser · useBlogStore 대체). lint 0 · build 성공 · Node 검사 15/15. 브라우저 확인 남음 |
| 2026-11-30 | T1 | React Query Devtools 설치 · 연결 (개발 서버 전용) |
| 2026-11-30 | M1–M4 | 회원 · 공지 · 게시글 · 검색 구현. lint 0 · build 성공 · Node 검사 29/29. 브라우저 확인 남음 |
