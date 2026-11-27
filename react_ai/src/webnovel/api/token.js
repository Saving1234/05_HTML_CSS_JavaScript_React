// JWT(JSON Web Token)와 같은 모양(header.payload.signature)의 토큰을 다룹니다.
// 지금은 서버가 없어서 브라우저에서 더미 토큰을 만듭니다.
// 서버를 붙이면 createDummyToken 대신 서버가 준 accessToken을 그대로 저장하면 되고,
// decodeToken / isExpired 는 그대로 쓸 수 있습니다. (검증은 반드시 서버에서 합니다.)

export const TOKEN_KEY = 'wn-access-token'
const TOKEN_LIFETIME_SEC = 60 * 60 * 2 // 2시간

function toBase64Url(text) {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte)
  })
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(text) {
  const base64 = text.replace(/-/g, '+').replace(/_/g, '/')
  const binary = atob(base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '='))
  return new TextDecoder().decode(Uint8Array.from(binary, (char) => char.charCodeAt(0)))
}

export function createDummyToken(user) {
  const now = Math.floor(Date.now() / 1000)
  const header = { alg: 'HS256', typ: 'JWT' }
  const payload = {
    sub: user.id,
    email: user.email,
    nickname: user.nickname,
    role: user.role,
    writerType: user.writerType,
    iat: now,
    exp: now + TOKEN_LIFETIME_SEC,
  }
  return [toBase64Url(JSON.stringify(header)), toBase64Url(JSON.stringify(payload)), 'dummy-signature'].join(
    '.',
  )
}

export function decodeToken(token) {
  if (typeof token !== 'string') return null
  const parts = token.split('.')
  if (parts.length !== 3) return null
  try {
    const payload = JSON.parse(fromBase64Url(parts[1]))
    return payload && typeof payload.sub === 'string' ? payload : null
  } catch {
    return null
  }
}

export function isExpired(payload) {
  return !payload || typeof payload.exp !== 'number' || payload.exp * 1000 <= Date.now()
}
