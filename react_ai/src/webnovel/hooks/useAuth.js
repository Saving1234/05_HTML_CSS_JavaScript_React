import { useEffect, useMemo } from 'react'
import { logout, sessionStore, userFromToken } from '../api/auth.js'

// 현재 로그인한 사용자. 토큰이 없거나 만료되었으면 null.
export function useAuth() {
  const token = sessionStore.useStore()
  // 만료 시각이 지나면 아래 effect가 토큰을 지우므로, 토큰이 바뀔 때만 다시 계산합니다.
  const user = useMemo(() => userFromToken(token), [token])

  useEffect(() => {
    if (!token) return
    if (!user) {
      logout() // 만료되었거나 망가진 토큰
      return
    }
    const id = setTimeout(logout, user.exp * 1000 - Date.now())
    return () => clearTimeout(id)
  }, [token, user])

  return { user, isAdmin: user?.role === 'admin' }
}

export const WRITER_TYPES = {
  aspiring: '작가지망생',
  pro: '기성작가',
}
