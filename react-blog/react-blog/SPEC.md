# SPEC.md — JSONPlaceholder 연동 블로그

작업 규칙은 [AGENT.md](AGENT.md)를 따른다.

## 1. 목표

더미 데이터(`DUMMY_POSTS`)를 걷어내고 JSONPlaceholder의 실제 데이터로
**글 목록 → 글 상세 → 작성자** 페이지를 연결한다.
모든 데이터 페이지는 **로딩 · 오류 · 404 · 요청 취소**를 처리한다.

## 2. 라우트

| 경로 | 컴포넌트 | 설명 |
| --- | --- | --- |
| `/` | `HomePage` | 소개 + 글 목록 링크 |
| `/posts` | `PostListPage` | 글 목록 (100개) |
| `/posts/:postId` | `PostDetailPage` | 글 본문 + 작성자 + 댓글 |
| `/users/:userId` | `UserPage` | 작성자 정보 + 작성자의 글 목록 |
| `/bookmarks` | `BookmarkPage` | 북마크한 글 목록 (§10) |
| `*` | `NotFoundPage` | 없는 주소 |

모든 라우트는 `Layout`(Header + `<Outlet />` + footer)의 자식이다.

```jsx
<Route path="/" element={<Layout />}>
  <Route index element={<HomePage />} />
  <Route path="posts" element={<PostListPage />} />
  <Route path="posts/:postId" element={<PostDetailPage />} />
  <Route path="users/:userId" element={<UserPage />} />
  <Route path="bookmarks" element={<BookmarkPage />} />
  <Route path="*" element={<NotFoundPage />} />
</Route>
```

## 3. API 계층

### 3.1 `src/start/api/client.js`

```js
import axios from "axios";

const client = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
});

export default client;
```

- 서버 주소가 등장하는 **유일한** 파일.

### 3.2 `src/start/api/posts.js`

| 함수 | 요청 | 반환 |
| --- | --- | --- |
| `getPosts({ signal })` | `GET /posts` | `Post[]` |
| `getPost(id, { signal })` | `GET /posts/:id` | `Post` |
| `getPostComments(id, { signal })` | `GET /posts/:id/comments` | `Comment[]` |

### 3.3 `src/start/api/users.js`

| 함수 | 요청 | 반환 |
| --- | --- | --- |
| `getUser(id, { signal })` | `GET /users/:id` | `User` |
| `getUserPosts(id, { signal })` | `GET /users/:id/posts` | `Post[]` |

모든 함수는 `client.get(url, { signal })` 후 `res.data`를 반환한다.

### 3.4 데이터 형태 (사용하는 필드만)

```
Post    { id, userId, title, body }
Comment { id, postId, name, email, body }
User    { id, name, username, email, phone, website, company: { name } }
```

### 3.5 JSONPlaceholder 응답 특성

- 글 id 범위 1–100, 사용자 id 범위 1–10.
- 범위 밖 id(`/posts/999`, `/users/11`)는 **HTTP 404 + 빈 객체 `{}`** 를 돌려준다 → axios가 에러로 던짐.
- `/users/11/posts` 처럼 하위 목록은 **200 + 빈 배열**을 돌려준다 → 빈 목록 UI로 처리.

## 4. 서버 데이터 — TanStack Query (`@tanstack/react-query` v5)

로딩 · 오류 · 404 · 취소 · 캐시는 TanStack Query가 맡는다.

### 4.1 `src/start/queries/queryClient.js`

```js
new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,                                   // 5분 동안은 캐시만 사용(재요청 없음)
      retry: (count, error) => !isNotFound(error) && count < 2,   // 404는 재시도 안 함, 그 외 최대 2번
    },
  },
});
```

- `App.jsx`에서 `<QueryClientProvider client={queryClient}>`로 앱 전체를 감싼다.
- 같은 Provider 안에 `<ReactQueryDevtools initialIsOpen={false} />`를 둔다. 개발 서버에서만 보이고 배포 빌드에는 포함되지 않는다.

### 4.2 쿼리 정의 — `src/start/queries/posts.js`, `users.js`

`queryOptions()`로 쿼리 키 + 요청 함수를 한 곳에서 정의한다. 페이지는 이것만 가져다 쓴다.

| 함수 | queryKey | queryFn |
| --- | --- | --- |
| `postsQuery()` | `["posts"]` | `getPosts({ signal })` |
| `postQuery(id)` | `["posts", id]` | `getPost(id, { signal })` |
| `postCommentsQuery(id)` | `["posts", id, "comments"]` | `getPostComments(id, { signal })` |
| `userQuery(id)` | `["users", id]` | `getUser(id, { signal })` |
| `userPostsQuery(id)` | `["users", id, "posts"]` | `getUserPosts(id, { signal })` |

### 4.3 페이지에서 쓰는 법

```js
const postQ = useQuery({ ...postQuery(id), enabled: id !== null });
```

| 상태 | 판단 | 화면 |
| --- | --- | --- |
| 오프라인 대기 | `isPending && fetchStatus === "paused"` | `.notice` "오프라인이에요. 연결되면 자동으로 불러와요." |
| 로딩 | `isPending` | `<Loading />` |
| 404 | `isError && isNotFound(error)` | `<NotFoundPage message=… />` (페이지 단위) |
| 오류 | `isError` | `<ErrorMessage error onRetry={refetch} />` |
| 성공 | `isSuccess` | 데이터 렌더 |

- 오프라인 · 로딩 · 오류 화면은 `QueryStatus({ query, loadingText })` 컴포넌트 하나로 처리한다. 404 분기만 페이지에서 직접 한다.
- **요청 건너뛰기**: 잘못된 id · 선행 데이터 대기는 `enabled: false`로 처리한다.
- **취소**: `queryFn`이 `signal`을 axios에 넘기므로, 페이지를 떠나거나 id가 바뀌어 쿼리를 아무도 보지 않게 되면 TanStack Query가 요청을 취소한다. 취소는 오류로 처리되지 않는다.
- **캐시**: 같은 queryKey는 다시 요청하지 않는다(`staleTime` 동안). 글 상세와 작성자 페이지는 `["users", id]`를 공유한다.

## 5. 클라이언트 상태 — Zustand

- 서버 데이터는 Zustand에 넣지 않는다(→ TanStack Query 캐시).
- 사용자가 만든 데이터(북마크 · 형광펜)만 `useMarkStore`에 둔다 → §10 · §11.

## 6. 페이지 상세

### 6.1 `PostListPage` (`/posts`)
- 글 100개를 `.post-list > .post-item`으로 렌더: `#id` + 제목(`<Link to="/posts/:id">`).
- 로딩 / 오류(+다시 시도) / 빈 목록(`.empty`) 처리.

### 6.2 `PostDetailPage` (`/posts/:postId`)
- `parseId(postId)`로 변환. **양의 정수가 아니면 요청 없이**(`enabled: false`) 404 화면.
- 글 요청 → 성공 시 `post.userId`로 작성자 요청, 동시에 댓글 요청 (`enabled: post가 있을 때`).
- 표시: 제목, 본문, 작성자 이름(`<Link to="/users/:userId">`), 댓글 목록(`.comment`, 이름·이메일·본문), 댓글 수(`.badge`).
- 하단 버튼: **목록** / **이전 글**(id > 1일 때) / **다음 글**(id < 100일 때). id는 숫자 연산.
- 글이 404면 404 화면. 작성자·댓글만 실패하면 해당 영역에만 오류 표시(글 본문은 유지).

### 6.3 `UserPage` (`/users/:userId`)
- `userId` 검증은 6.2와 동일.
- 사용자 정보(이름, @username, 이메일, 전화, 웹사이트, 회사명) + 그 사용자의 글 목록(각 글은 상세 링크).
- 사용자 404 → 404 화면.

### 6.4 `NotFoundPage`
- 현재 경로 표시 + **홈으로** / **뒤로가기** 버튼 (기존 구현 유지).
- 상세·작성자 페이지에서 재사용할 수 있도록 선택 prop `message`를 받는다.

### 6.5 공통 컴포넌트
- `Loading` — `<p className="loading">불러오는 중…</p>`
- `ErrorMessage({ error, onRetry })` — `getErrorMessage(error)` 문구로 `.error` 카드 + 다시 시도 버튼
- `PostList({ posts, emptyText })` — `.post-list` 렌더, 비어 있으면 `.empty`. 글 목록 · 작성자 페이지가 함께 쓴다.

## 7. 기존 코드에서 함께 고칠 것

| 파일 | 문제 | 수정 |
| --- | --- | --- |
| `components/Layout.jsx` | `count`/`setCount` 미선언 → 렌더 시 ReferenceError(앱 전체가 안 뜸) | 디버그용 버튼과 `useState` import 제거 |
| `pages/PostDetailPage.jsx` | `useParams()`에서 `id`를 꺼내는데 라우트 파라미터는 `postId` → `postId` 미정의 에러 | `const { postId } = useParams()` 후 `Number()` 변환 |
| `pages/PostDetailPage.jsx` | 문자열 `id + 1` → `"11"`, `id < 1` 조건 오류, "다음글" 버튼 중복 | 6.2 규칙대로 재작성 |
| `pages/PostListPage.jsx` | `<a href>` 사용 → 전체 새로고침 | `<Link>` |
| `pages/HomePage.jsx` | `<a href="/posts">` 버튼 | `<Link>` 하나로 정리 |
| `components/Header.jsx` | `end="false"`는 문자열이라 truthy | 홈 링크는 `end` (불리언) |
| `App.jsx` | 자식 라우트에 절대경로(`/posts`) | 상대경로 + `users/:userId` 추가 |

## 8. 수용 기준

- [ ] `npm run lint` 오류 0, `npm run build` 성공
- [ ] `grep -rn "jsonplaceholder.typicode.com" src/start` 결과가 `api/client.js` 한 줄
- [ ] 컴포넌트/훅/스토어에 `axios` 직접 호출·`fetch` 없음, `useQuery`는 `queries/*.js`의 옵션만 사용
- [ ] `/posts` 에서 실제 글 100개가 보이고, 첫 로딩 중 "불러오는 중…" 표시
- [ ] 목록 → 상세 → 작성자 → 작성자의 글 → 상세 로 링크 이동이 새로고침 없이 동작
- [ ] `/posts` → 상세 → 뒤로가기 시 목록 재요청 없음(TanStack Query 캐시, Network 탭 확인)
- [ ] `/posts/999`, `/posts/abc`, `/posts/0`, `/users/11` → 404 화면 (`abc`, `0`은 요청 자체가 없어야 함)
- [ ] `/아무거나` → 404 화면
- [ ] DevTools에서 Offline 설정 후 새로고침 → "오프라인이에요" 안내, Online 복구 시 **자동으로** 정상 로드
- [ ] 서버 오류(5xx · timeout) → 자동 재시도 2번 후 오류 화면 + "다시 시도" 버튼
- [ ] Network 탭을 Slow 3G로 두고 상세 페이지 진입 직후 다른 페이지로 이동 → 이전 요청이 `(canceled)`로 표시되고 **오류 화면이 뜨지 않음**
- [ ] 상세에서 "다음 글"을 빠르게 연속 클릭해도 마지막 글만 표시됨(이전 요청 취소, 응답 순서 꼬임 없음)
- [ ] 개발 모드(StrictMode)에서 첫 요청이 canceled로 보여도 화면은 정상

## 9. 범위 밖

- JSONPlaceholder 글(1–100)의 수정 · 삭제 (우리 회원의 글이 아니며 서버가 저장하지 않음)
- 서버 인증 · 서버 저장 (회원 · 게시글 · 공지는 브라우저 localStorage에만 저장)
- 테스트 코드 작성
- 북마크 · 형광펜의 서버 저장 / 기기 간 동기화 (브라우저 localStorage에만 저장)

## 10. 북마크

### 저장 — `src/start/store/useMarkStore.js` (Zustand + `persist`, localStorage 키 `react-blog-marks`)

```js
bookmarks: [{ id, title, userId }]   // 최근에 추가한 글이 앞
toggleBookmark(post)                 // 있으면 해제, 없으면 추가. id 없는 값은 무시
clearBookmarks()
```

- 글 전체가 아닌 `{ id, title, userId }`만 저장한다 → 북마크 페이지는 **서버 요청 없이** 렌더.

### 화면
- `BookmarkButton({ post })` — `.bookmark-btn` (☆ / ★, `.on`), `aria-pressed`.
  - 글 목록 · 작성자 페이지의 각 글(`PostList`)과 글 상세 제목 옆에 둔다.
- `BookmarkPage` (`/bookmarks`) — 제목 + 개수 `.badge`, "전체 해제"(확인창), `PostList`로 목록. 비면 `.empty` 안내.
- Header에 "북마크" `NavLink` + 개수 `.badge`(0이면 숨김).

### 수용 기준
- [ ] 목록에서 ☆ 클릭 → ★로 바뀌고 Header 개수 증가, 다시 클릭 → 해제
- [ ] `/bookmarks`에 선택한 글이 최근 순으로 표시, 클릭 시 상세로 이동
- [ ] `/bookmarks` 진입 시 Network 요청 없음
- [ ] 새로고침 후에도 북마크 유지
- [ ] "전체 해제" → 확인 후 빈 목록 안내

## 11. 형광펜 (글 상세 본문)

### 저장 — `useMarkStore` (북마크와 같은 스토어)

```js
highlights: { [postId]: [{ start, end, color, size }] }  // 본문 글자 위치 [start, end), start 순, 서로 겹치지 않음
paintHighlight(postId, { start, end, color, size })    // 겹치는 기존 구간은 잘라내고 새 색으로 덮어씀
eraseHighlight(postId, start, end)                     // 해당 구간만 지움
clearHighlights(postId)
```

- 색: `green` · `blue` · `yellow` · `red` (초록 · 파랑 · 노랑 · 빨강)
- 크기 3단계: 1 가늘게(글자 아래 30%) · 2 보통(60%) · 3 굵게(전체)
- 잘못된 범위(`end <= start`, 음수) · 목록에 없는 색 · 크기는 무시한다.

### 화면 — `Highlighter({ postId, text })`
- **형광펜 버튼**(노란 형광펜 아이콘 + "형광펜", `aria-expanded`)을 누르면 도구 패널이 열리고, 다시 누르면 닫힌다.
  - 패널: 색 4개(`.swatch`) · 가늘게 / 보통 / 굵게 · 지우개 · 모두 지우기(형광펜이 있을 때, 확인창).
  - 패널이 닫혀 있으면 형광펜이 동작하지 않는다(일반 텍스트 선택만).
- 패널이 열린 동안 본문 위 마우스 커서가 도구 아이콘으로 바뀐다.
  - 색 선택 시: 그 색의 형광펜 아이콘(`.tool-{color}`), 지우개 선택 시: 지우개 아이콘(`.tool-eraser`). 아이콘 끝이 클릭 지점.
- 본문을 드래그해서 손을 떼면 선택 구간에 현재 색 · 크기로 칠한다. 지우개 상태면 그 구간을 지운다.
- 선택이 본문 밖으로 넘어가면 본문 안쪽만 적용한다.
- 렌더: 본문을 일반 텍스트와 `<mark className="hl hl-{color} hl-size-{size}">` 구간으로 나눈다. 본문 길이를 넘는 저장값은 건너뛴다.

### 수용 기준
- [ ] 4색 · 3크기 각각 칠해짐
- [ ] 칠한 곳 위에 다른 색으로 덧칠 → 겹친 부분만 새 색
- [ ] 지우개로 드래그한 부분만 지워짐, "모두 지우기" → 해당 글만 전부 지워짐
- [ ] 새로고침 · 다른 글 갔다 와도 형광펜 유지, 글마다 따로 저장

## 12. 공통 전제 (§13~§17)

- 백엔드가 없다. 회원 · 게시글 · 공지는 localStorage에 저장하며 **연습용**이다(보안 로그인 아님).
- 라우터는 `createBrowserRouter` + `createRoutesFromElements`를 쓴다(이탈 경고의 `useBlocker`에 필요). §2의 라우트에 아래를 더한다.

| 경로 | 화면 | 로그인 |
| --- | --- | --- |
| `/login`, `/signup` | 로그인 · 회원가입 | - |
| `/me` | 정보 수정 · 비밀번호 변경 · 탈퇴 | 필요 |
| `/posts/new`, `/posts/:postId/edit` | 게시글 작성 · 수정 | 필요(수정은 본인) |
| `/bookmarks` | 북마크 | 필요 |
| `/notices/new`, `/notices/:noticeId`, `/notices/:noticeId/edit` | 공지 작성 · 열람 · 수정 | 필요(수정은 본인) |

- 로그인이 필요한 주소에 비회원이 오면 `/login`으로 보내고, 로그인하면 원래 주소로 돌아간다.

## 13. 회원 — `store/useAuthStore.js` (키 `react-blog-auth`)

- 로그인: 이메일 + 비밀번호. 평문 저장 금지(PBKDF2 해시 + 회원별 salt, `lib/password.js`).
- 가입 항목: 이름, 성별, 닉네임, 이메일, 전화번호, 주소(우편번호 · 주소 · 상세주소), 비밀번호, 비밀번호 확인, **개인정보 동의(필수)**.
- 정보 수정(이름 · 성별 · 닉네임 · 이메일 · 전화번호 · 주소), 비밀번호 변경(현재 비밀번호 확인).
- 탈퇴: 비밀번호 재입력 + 확인창. 그 회원의 게시글 · 공지 · 북마크 · 형광펜을 함께 삭제.
- 주소 검색: 카카오 우편번호 스크립트(`lib/postcode.js`). 불러오지 못하면 직접 입력.

### 유효성 (`utils/form.js`)

| 항목 | 규칙 |
| --- | --- |
| 이름 | 한글 · 영문 2~20자 |
| 성별 | 남성 / 여성 / 선택 안 함 |
| 닉네임 | 2~12자, 중복 불가 |
| 이메일 | 형식 확인, 중복 불가(대소문자 무시) |
| 전화번호 | 휴대전화, 하이픈 자동 입력 |
| 주소 | 필수 |
| 비밀번호 | 8자 이상, 영문 + 숫자. 확인란 일치 |
| 제목 / 본문 | 1~100자 / 1~2000자 (공백만 입력 불가) |

## 14. 공지사항

- 홈(`/`)에 위치. **로그인한 회원만** 목록 · 상세 열람. 비회원에게는 안내만 표시.
- 기본 공지 20개(`data/seedNotices.js`): 2026년 AI 기사의 직접 작성한 요약 + 출처 링크 · 날짜. 수정 · 삭제 불가.
- 회원은 공지 작성 가능, 수정 · 삭제는 본인 것만. 회원 공지 id는 101부터.

## 15. 게시글

- 목록 = 회원 게시글(최신순) + JSONPlaceholder 100개.
- 작성은 회원만. 수정 · 삭제는 본인 글만(화면과 스토어 양쪽에서 확인). 회원 글 id는 101부터, 재사용하지 않음.
- 회원 글(id > 100)은 서버 요청 없이 스토어에서 읽고 댓글이 없다. 작성자는 닉네임만 표시.
- 본문을 수정하면 그 글의 형광펜은 지워진다. 삭제하면 북마크 · 형광펜도 삭제.
- 작성 중 이탈 시 경고(화면 이동 · 새로고침 · 탭 닫기).

## 16. 검색 · 페이지 나누기

- **전체 검색창**(Header): 화면 이동용. 홈 · 공지사항 · 글 목록 · 북마크. 없는 이름이면 안내.
- **상세 검색창**: 글 목록 · 북마크(전체/제목/본문/작성자), 공지(전체/제목/본문). 결과 수 표시, 본문이 일치하면 일부 표시.
- 목록은 10개씩. 검색어 · 범위 · 페이지는 URL(`?q=&field=&page=`)에 둔다.

## 17. 북마크 · 형광펜 변경 (§10 · §11보다 우선)

- 회원별로 분리 저장, 로그인해야 사용. 비회원이 ☆를 누르면 로그인 화면으로 이동.
- 로그인 도입 전에 저장한 북마크 · 형광펜은 처음 로그인(가입)한 회원에게 옮긴다.
- 북마크 페이지는 제목만 검색할 때 서버 요청이 없고, 전체 · 본문 · 작성자 검색 때만 요청한다.
