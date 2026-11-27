export function createId(prefix) {
  const random = crypto.getRandomValues(new Uint32Array(2))
  return `${prefix}-${[...random].map((n) => n.toString(36)).join('')}`
}

export function formatDate(value) {
  const date = new Date(value)
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())}`
}

export function formatDateTime(value) {
  const date = new Date(value)
  const pad = (n) => String(n).padStart(2, '0')
  return `${formatDate(value)} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

// 줄바꿈은 글자 수에서 뺍니다.
export function countChars(text) {
  return {
    withSpaces: [...text.replace(/[\r\n]/g, '')].length,
    withoutSpaces: [...text.replace(/\s/g, '')].length,
  }
}
