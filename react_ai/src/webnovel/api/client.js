import { readJSON } from '../lib/storage.js'
import { TOKEN_KEY } from './token.js'

// 서버 주소를 .env 파일에 VITE_API_BASE_URL=http://localhost:8080 처럼 적으면
// 더미 대신 실제 서버(예: Spring Boot)로 요청을 보냅니다.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''
export const USE_DUMMY_API = API_BASE_URL === ''

export class ApiError extends Error {
  // field: 오류를 보여줄 입력칸 이름 (예: 'email')
  constructor(message, status, field) {
    super(message)
    this.status = status
    this.field = field
  }
}

// 저장된 토큰을 Authorization: Bearer 헤더로 붙여 요청합니다.
export async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  const token = readJSON(TOKEN_KEY, null)
  if (auth && token) headers.Authorization = `Bearer ${token}`

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  const data = await response.json().catch(() => null)
  if (!response.ok) {
    throw new ApiError(data?.message ?? '요청을 처리하지 못했습니다.', response.status)
  }
  return data
}
