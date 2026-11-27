import { useSyncExternalStore } from 'react'

// 외부 라이브러리 없이 History API로 주소를 다룹니다.
// 화면(폴더, 파일, 게시글)마다 주소가 달라서 새로고침이나 링크 공유를 해도 같은 화면이 열립니다.
function subscribe(onChange) {
  window.addEventListener('popstate', onChange)
  return () => window.removeEventListener('popstate', onChange)
}

const currentUrl = () => window.location.pathname + window.location.search

export function navigate(path, { replace = false } = {}) {
  if (currentUrl() === path) return
  if (replace) window.history.replaceState(null, '', path)
  else window.history.pushState(null, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
  if (!replace) window.scrollTo(0, 0)
}

export function usePath() {
  return useSyncExternalStore(subscribe, () => window.location.pathname)
}

// 주소의 ?뒤 값을 읽습니다. 예: /login?next=/studio
export function useQuery(name) {
  const search = useSyncExternalStore(subscribe, () => window.location.search)
  return new URLSearchParams(search).get(name)
}

// 로그인 뒤 돌아갈 주소는 우리 사이트 안의 경로만 허용합니다.
export function safeNext(next) {
  return next && next.startsWith('/') && !next.startsWith('//') ? next : '/'
}

export function currentPathWithSearch() {
  return currentUrl()
}
