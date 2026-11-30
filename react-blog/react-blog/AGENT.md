# AGENT.md — 공통 작업 지시

이 저장소에서 작업하는 모든 에이전트(사람 포함)가 따르는 규칙이다.
**무엇을 만들지**는 [SPEC.md](SPEC.md)에 있고, 이 파일은 **어떻게 작업할지**를 정한다.

## 1. 프로젝트 개요

- JSONPlaceholder(`https://jsonplaceholder.typicode.com`)의 실제 응답으로 동작하는 블로그 SPA.
- 페이지: 홈 · 글 목록 · 글 상세 · 작성자 · 404.
- 진입점: `src/main.jsx` → `src/start/App.jsx`.

## 2. 기술 스택 (설치된 버전 기준)

| 용도 | 패키지 | 버전 |
| --- | --- | --- |
| UI | `react`, `react-dom` | 19.3.x |
| 라우팅 | `react-router` | 8.5.x (`react-router-dom` 아님) |
| 서버 상태 | `@tanstack/react-query` | 5.x |
| 개발 도구 | `@tanstack/react-query-devtools` | 5.x (개발 서버 전용) |
| 클라이언트 상태 | `zustand` | 5.1.x |
| HTTP | `axios` | 1.21.x |
| 빌드 | `vite` + `@vitejs/plugin-react` | 8.x |
| 린트 | `oxlint` | 1.x |

- 위 표 외의 새 의존성은 추가하지 않는다. 꼭 필요하면 먼저 이유를 묻는다.
- 언어는 **JavaScript(JSX)**. TypeScript로 바꾸지 않는다.
- 라우터는 `react-router`에서 import 한다. (`import { Link } from "react-router"`)

## 3. 디렉터리 규칙

```
src/
  main.jsx
  index.css              # 전역 스타일 (기존 클래스 재사용)
  start/                 # ← 작업 대상
    App.jsx              # 라우트 정의
    api/
      client.js          # axios 인스턴스 (서버 주소는 여기에만)
      posts.js           # 글/댓글 API 함수
      users.js           # 사용자 API 함수
    queries/
      queryClient.js     # QueryClient (staleTime · retry 기본값)
      posts.js           # 글 · 댓글 쿼리 옵션 (queryKey + queryFn)
      users.js           # 사용자 쿼리 옵션
    store/
      useAuthStore.js    # 회원 · 로그인 상태
      useContentStore.js # 회원이 쓴 게시글 · 공지
      useMarkStore.js    # 회원별 북마크 · 형광펜
    hooks/               # useMember, useAllPosts, useListParams
    lib/                 # password(해시), postcode(주소 검색)
    data/                # seedNotices (기본 공지)
    utils/
      validate.js        # 입력값 검증 (parseId, hasItems)
      error.js           # 요청 오류 판별 (isNotFound, getErrorMessage)
    components/          # Header, Layout, Loading, ErrorMessage, QueryStatus, PostList, BookmarkButton, Highlighter
    pages/               # HomePage, PostListPage, PostDetailPage, UserPage, BookmarkPage, NotFoundPage
  start_copy/            # 백업. 읽기 전용 — 수정·import 금지
```

## 4. 반드시 지킬 규칙

### API / 서버 주소
- `https://jsonplaceholder.typicode.com` 문자열은 **`src/start/api/client.js` 한 곳에만** 존재해야 한다.
- 컴포넌트·훅·스토어에서 `axios`나 `fetch`를 직접 호출하지 않는다. 반드시 `src/start/api/*.js`의 함수를 거친다.
- 모든 API 함수는 `{ signal }` 옵션을 받아 axios에 그대로 넘긴다(요청 취소용).
- API 함수는 `response.data`만 반환한다.

### 서버 데이터 (TanStack Query)
- 서버 데이터는 **`useQuery`로만** 가져온다. 페이지에서 `useEffect + useState`로 요청하지 않는다.
- 쿼리 키 · 요청 함수는 `src/start/queries/*.js`의 `queryOptions()` 함수로만 정의한다. 페이지에서 `queryKey`를 직접 쓰지 않는다: `useQuery({ ...postQuery(id), enabled: id !== null })`.
- `queryFn`은 `({ signal })`을 받아 API 함수에 그대로 넘긴다 → 페이지 이탈 · id 변경 시 자동 취소.
- 오프라인 · 로딩 · 오류 화면은 `<QueryStatus query={…} />`로 처리한다. 404는 페이지에서 `isNotFound(query.error)`로 분기한다.
- 요청을 건너뛸 때는 `enabled: false`를 쓴다(훅을 조건문 안에서 부르지 않는다).
- 기본값(`staleTime`, `retry`)은 `queryClient.js`에서만 바꾼다.
- React `StrictMode`의 effect 이중 실행으로 첫 요청이 취소되는 것은 정상이다. 이를 막으려고 StrictMode를 제거하지 않는다.

### 라우팅
- 내부 이동은 `<Link>` / `<NavLink>` / `useNavigate`만 쓴다. 내부 경로에 `<a href>` 금지(전체 새로고침 발생).
- `useParams()` 값은 **문자열**이다. 숫자 비교·연산 전에 `parseId()`(utils/validate.js)로 변환·검증한다.
- 자식 라우트 path는 상대 경로(`"posts"`)로 쓴다.

### Zustand
- 스토어는 `src/start/store/`에만 둔다.
- 컴포넌트에서는 selector로 필요한 값만 구독한다: `useMarkStore((s) => s.bookmarks)`. 스토어 전체 구독 금지.
- **서버 데이터를 Zustand에 복사하지 않는다**(→ TanStack Query 캐시). 로딩·오류 상태도 넣지 않는다.
- Zustand에는 사용자가 만든 데이터만 둔다: 회원 · 게시글 · 공지 · 북마크 · 형광펜, `persist`로 localStorage 저장. 저장 형식을 바꾸면 `version`을 올린다.
- selector 안에서 새 배열 · 객체를 만들지 않는다(`s.list ?? []` 금지 → 매 렌더 새 값이라 무한 렌더). 기본값은 컴포넌트 밖 상수로 둔다: `useMarkStore((s) => s.highlights[id]) ?? NO_MARKS`.

### 회원 · 권한
- 비밀번호는 평문으로 저장 · 출력하지 않는다(`lib/password.js`).
- 로그인 필요 화면은 `RequireAuth` 라우트 아래에 둔다. 수정 · 삭제 권한은 화면과 스토어 action 양쪽에서 `authorId`를 확인한다.
- 입력 검증 규칙은 `utils/form.js`에만 둔다.
- 외부 주소는 JSONPlaceholder(`api/client.js`), 우편번호 스크립트(`lib/postcode.js`), 공지 출처 링크(`data/seedNotices.js`)만 허용한다.

### 검증 utils (`src/start/utils/`)
- 페이지에서 검증할 때는 직접 정규식·`Number()` 비교를 쓰지 말고 utils 함수를 쓴다.
  - 주소 파라미터: `const id = parseId(postId); if (id === null) return <NotFoundPage />;`
  - 오류 분기: `isNotFound(err)` → 404, 그 외 → `getErrorMessage(err)` (취소는 TanStack Query가 처리)
- 순수 함수만 둔다. React · 컴포넌트 · 훅 · 스토어를 import 하지 않는다.
- named export만 사용한다(`export function`). default export · `index.js` 재수출 파일 금지 → 쓰지 않는 함수가 번들에 들어가지 않게 한다.

**용량 관리 (파일이 불어나지 않게)**
- utils 파일은 **최대 3개**(`validate.js` · `error.js` · `form.js`), 파일당 **80줄 이하**를 유지한다.
- 새 함수는 먼저 성격이 맞는 기존 파일(`validate.js` 또는 `error.js`)에 추가한다. 새 파일은 두 파일 어디에도 맞지 않을 때만 만든다.
- **두 곳 이상**에서 쓰는 검증만 utils에 둔다. 한 페이지에서만 쓰는 검사는 그 페이지 안에 둔다.
- 비슷한 함수를 새로 만들지 않는다. 추가 전에 기존 함수를 확인하고, 옵션 인자로 확장할 수 있으면 확장한다.
- 쓰는 곳이 없어진 함수는 바로 삭제한다.
- 검증용 외부 라이브러리(zod, yup, lodash 등)를 추가하지 않는다.
- 확인:
  ```bash
  wc -l src/start/utils/*.js   # 파일 3개 이하, 각 80줄 이하
  ```

### 스타일
- `src/index.css`의 기존 클래스(`.card`, `.btn`, `.btn.primary`, `.page-title`, `.post-list`, `.post-item`, `.muted`, `.loading`, `.error`, `.empty`, `.comment`, `.badge`, `.notice`)를 우선 사용한다.
- 인라인 스타일과 새 CSS 파일 추가는 피한다. 필요한 클래스는 `index.css`에 추가한다.

### 코드 스타일
- 함수 컴포넌트 + `export default function 컴포넌트명()`.
- 파일당 컴포넌트 하나. 파일명 = 컴포넌트명(PascalCase), 훅은 `useXxx.js`.
- 화면 문구는 한국어.
- 사용하지 않는 import·변수를 남기지 않는다.

## 5. 작업 절차

### 요청이 SPEC · PROGRESS와 어긋날 때

작업 전에 요청을 [SPEC.md](SPEC.md) · [PROGRESS.md](PROGRESS.md)와 대조한다. 아래에 해당하면 **구현하기 전에 먼저 사용자에게 알린다.**

- SPEC에 정한 동작 · 구조 · 이름과 다른 것 (예: 라우트 경로, API 함수 이름, 스토어 필드, 404 처리 방식)
- SPEC §9 "범위 밖" 항목이나 SPEC에 없는 기능 추가
- PROGRESS 순서를 건너뛰는 것 (예: 1부 세팅이 끝나기 전에 2부 기능 구현)
- 이 파일(AGENT.md)의 규칙과 충돌하는 것

알릴 때는 다음을 짧게 쓴다.
1. 어긋나는 부분 — 요청 내용 vs SPEC/PROGRESS 해당 위치(섹션 · 단계)
2. 선택지 — ① 요청대로 진행하고 SPEC/PROGRESS를 함께 수정 ② SPEC/PROGRESS대로 진행
3. 추천과 이유 한 줄

사용자가 고르기 전에는 어긋나는 부분을 구현하지 않는다. 요청대로 진행하기로 하면 SPEC.md · PROGRESS.md를 같은 작업에서 함께 고쳐 문서와 코드가 어긋나지 않게 한다.

### 순서

1. [PROGRESS.md](PROGRESS.md)에서 다음 단계를 고르고, [SPEC.md](SPEC.md)의 해당 항목을 확인한다.
2. 구현한다. 범위 밖 리팩터링은 하지 않는다.
3. 아래 검증과 그 단계의 **확인** 항목을 통과시킨다.
4. PROGRESS.md 체크박스와 "진행 기록"을 갱신하고, 확인한 항목을 보고한다.

## 6. 검증 명령

```bash
npm run lint     # oxlint — 오류 0개
npm run build    # vite build — 성공해야 함
npm run dev      # 브라우저에서 SPEC.md 수용 기준 수동 확인
```

- 테스트 프레임워크는 설치되어 있지 않다. 동작 확인은 수동 + DevTools Network 탭(취소 요청은 `(canceled)`로 표시)으로 한다.
- 서버 주소 단일화 확인:
  ```bash
  grep -rn "jsonplaceholder.typicode.com" src/start   # client.js 한 줄만 나와야 함
  ```

## 7. 하지 말 것

- `src/start_copy/` 수정 또는 import
- `package.json` 의존성 추가/버전 변경
- 서버 주소를 `client.js` 밖에 쓰기
- 취소된 요청을 오류 화면으로 보여주기
- StrictMode 제거
- utils 파일을 3개 넘게 만들거나, 한 곳에서만 쓰는 함수를 utils에 두기
- SPEC · PROGRESS와 어긋나는 요청을 알리지 않고 구현하기
