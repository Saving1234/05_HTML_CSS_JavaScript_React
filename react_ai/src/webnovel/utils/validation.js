// 회원가입 / 로그인 / 글쓰기 입력값 검사. 오류가 없으면 빈 객체를 돌려줍니다.
// 서버를 붙여도 같은 규칙을 서버에서 한 번 더 검사해야 합니다.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const NICKNAME_RE = /^[가-힣a-zA-Z0-9]{2,12}$/

export const PASSWORD_RULE = '8~20자, 영문·숫자·특수문자를 모두 포함'

export function validateEmail(email) {
  if (!email.trim()) return '이메일을 입력해주세요.'
  if (!EMAIL_RE.test(email.trim())) return '이메일 형식이 올바르지 않습니다. (예: name@example.com)'
  return ''
}

export function validatePassword(password) {
  if (!password) return '비밀번호를 입력해주세요.'
  if (password.length < 8 || password.length > 20) return '비밀번호는 8~20자로 입력해주세요.'
  if (/\s/.test(password)) return '비밀번호에 공백을 넣을 수 없습니다.'
  if (!/[a-zA-Z]/.test(password) || !/\d/.test(password) || !/[^a-zA-Z0-9]/.test(password)) {
    return '영문, 숫자, 특수문자를 모두 포함해주세요.'
  }
  return ''
}

export function validateSignup(values) {
  const errors = {}
  const email = validateEmail(values.email)
  if (email) errors.email = email

  if (!values.nickname.trim()) errors.nickname = '필명을 입력해주세요.'
  else if (!NICKNAME_RE.test(values.nickname.trim())) {
    errors.nickname = '필명은 한글·영문·숫자 2~12자로 입력해주세요.'
  }

  const password = validatePassword(values.password)
  if (password) errors.password = password

  if (!values.passwordConfirm) errors.passwordConfirm = '비밀번호를 한 번 더 입력해주세요.'
  else if (values.password !== values.passwordConfirm) errors.passwordConfirm = '비밀번호가 일치하지 않습니다.'

  if (!values.writerType) errors.writerType = '작가 유형을 선택해주세요.'
  if (!values.agree) errors.agree = '이용약관 및 개인정보 처리에 동의해주세요.'
  return errors
}

export function validateLogin(values) {
  const errors = {}
  const email = validateEmail(values.email)
  if (email) errors.email = email
  if (!values.password) errors.password = '비밀번호를 입력해주세요.'
  return errors
}

export function validatePost(values) {
  const errors = {}
  const title = values.title.trim()
  const content = values.content.trim()
  if (!title) errors.title = '제목을 입력해주세요.'
  else if (title.length < 2 || title.length > 60) errors.title = '제목은 2~60자로 입력해주세요.'
  if (!content) errors.content = '내용을 입력해주세요.'
  else if (content.length < 10) errors.content = '내용은 10자 이상 입력해주세요.'
  else if (content.length > 5000) errors.content = '내용은 5,000자까지 입력할 수 있습니다.'
  return errors
}
