import { createStore } from '../lib/createStore.js'
import { readJSON, writeJSON } from '../lib/storage.js'
import { SEED_USERS } from '../data/seedUsers.js'
import { request, USE_DUMMY_API, ApiError } from './client.js'
import { createDummyToken, decodeToken, isExpired, TOKEN_KEY } from './token.js'

// 로그인 상태 = localStorage에 저장된 액세스 토큰(JWT 모양) 하나.
export const sessionStore = createStore(TOKEN_KEY, null)

// 더미 회원 목록 (서버를 붙이면 쓰지 않습니다)
const usersStore = createStore('wn-users', SEED_USERS)

const ATTEMPT_KEY = 'wn-login-attempts'
const MAX_ATTEMPTS = 5
const LOCK_MS = 30 * 1000

async function hashPassword(salt, password) {
  const bytes = new TextEncoder().encode(`${salt}:${password}`)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

const normalizeEmail = (email) => email.trim().toLowerCase()

// 같은 이메일로 5번 틀리면 30초 동안 로그인을 막습니다.
function checkLock(email) {
  const attempt = readJSON(ATTEMPT_KEY, {})[email]
  if (attempt?.lockedUntil > Date.now()) {
    const seconds = Math.ceil((attempt.lockedUntil - Date.now()) / 1000)
    throw new ApiError(`로그인 시도가 너무 많습니다. ${seconds}초 뒤에 다시 시도해주세요.`, 429)
  }
}

function recordFailure(email) {
  const attempts = readJSON(ATTEMPT_KEY, {})
  const count = (attempts[email]?.lockedUntil > Date.now() ? 0 : (attempts[email]?.count ?? 0)) + 1
  attempts[email] = count >= MAX_ATTEMPTS ? { count: 0, lockedUntil: Date.now() + LOCK_MS } : { count }
  writeJSON(ATTEMPT_KEY, attempts)
  return MAX_ATTEMPTS - count
}

function clearFailures(email) {
  const attempts = readJSON(ATTEMPT_KEY, {})
  delete attempts[email]
  writeJSON(ATTEMPT_KEY, attempts)
}

function saveToken(token) {
  if (!sessionStore.set(token)) throw new ApiError('브라우저에 로그인 정보를 저장하지 못했습니다.', 500)
}

export async function signup({ email, nickname, password, writerType }) {
  if (!USE_DUMMY_API) {
    // 서버 응답 예: { accessToken, user }
    const data = await request('/api/auth/signup', {
      method: 'POST',
      auth: false,
      body: { email, nickname, password, writerType },
    })
    saveToken(data.accessToken)
    return data.user
  }

  const users = usersStore.get()
  const cleanEmail = normalizeEmail(email)
  if (users.some((user) => user.email === cleanEmail)) {
    throw new ApiError('이미 가입된 이메일입니다.', 409, 'email')
  }
  if (users.some((user) => user.nickname === nickname.trim())) {
    throw new ApiError('이미 사용 중인 필명입니다.', 409, 'nickname')
  }

  const salt = crypto.randomUUID()
  const user = {
    id: `u-${crypto.randomUUID()}`,
    email: cleanEmail,
    nickname: nickname.trim(),
    role: 'user', // 운영자 권한은 서버(관리자)만 부여합니다.
    writerType,
    salt,
    passwordHash: await hashPassword(salt, password),
    createdAt: new Date().toISOString(),
  }
  if (!usersStore.set([...users, user])) throw new ApiError('회원 정보를 저장하지 못했습니다.', 500)
  saveToken(createDummyToken(user))
  return user
}

export async function login({ email, password }) {
  const cleanEmail = normalizeEmail(email)
  checkLock(cleanEmail)

  if (!USE_DUMMY_API) {
    try {
      const data = await request('/api/auth/login', {
        method: 'POST',
        auth: false,
        body: { email: cleanEmail, password },
      })
      clearFailures(cleanEmail)
      saveToken(data.accessToken)
      return data.user
    } catch (error) {
      if (error.status === 401) recordFailure(cleanEmail)
      throw error
    }
  }

  const user = usersStore.get().find((item) => item.email === cleanEmail)
  const hash = user ? await hashPassword(user.salt, password) : null
  if (!user || hash !== user.passwordHash) {
    const left = recordFailure(cleanEmail)
    // 이메일이 있는지 없는지 알려주지 않도록 같은 문구를 씁니다.
    throw new ApiError(
      left > 0
        ? `이메일 또는 비밀번호가 올바르지 않습니다. (남은 시도 ${left}회)`
        : '로그인 시도가 너무 많습니다. 30초 뒤에 다시 시도해주세요.',
      401,
    )
  }

  clearFailures(cleanEmail)
  saveToken(createDummyToken(user))
  return user
}

export function logout() {
  if (!USE_DUMMY_API) {
    // 서버에 토큰 폐기를 알리지만, 실패해도 브라우저에서는 로그아웃합니다.
    request('/api/auth/logout', { method: 'POST' }).catch(() => {})
  }
  sessionStore.set(null)
}

// 토큰을 해석해 현재 사용자를 돌려줍니다. 만료되었으면 null.
export function userFromToken(token) {
  const payload = decodeToken(token)
  if (isExpired(payload)) return null
  return {
    id: payload.sub,
    email: payload.email,
    nickname: payload.nickname,
    role: payload.role,
    writerType: payload.writerType,
    exp: payload.exp,
  }
}
