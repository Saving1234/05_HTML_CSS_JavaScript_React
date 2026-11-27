import { useState } from 'react'
import { login } from '../api/auth.js'
import { USE_DUMMY_API } from '../api/client.js'
import FormField from '../components/FormField.jsx'
import Link from '../components/Link.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { navigate, safeNext, useQuery } from '../hooks/usePath.js'
import { validateEmail, validateLogin } from '../utils/validation.js'

function LoginPage() {
  const next = safeNext(useQuery('next'))
  const { user } = useAuth()
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (user) {
    return (
      <section className="auth-card">
        <h1 className="page-title">이미 로그인되어 있습니다</h1>
        <p>{user.nickname} 작가님, 반갑습니다.</p>
        <Link to={next} className="btn btn-primary">
          계속하기
        </Link>
      </section>
    )
  }

  const change = (name) => (event) => {
    setValues({ ...values, [name]: event.target.value })
    if (errors[name]) setErrors({ ...errors, [name]: '' })
    setFormError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const found = validateLogin(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setIsSubmitting(true)
    try {
      await login(values)
      navigate(next, { replace: true })
    } catch (error) {
      setFormError(error.message)
      setValues((prev) => ({ ...prev, password: '' }))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="auth-card">
      <p className="eyebrow">SIGN IN</p>
      <h1 className="page-title">로그인</h1>

      <form onSubmit={handleSubmit} noValidate>
        <FormField label="이메일" error={errors.email}>
          {(props) => (
            <input
              {...props}
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={change('email')}
              onBlur={() => values.email && setErrors({ ...errors, email: validateEmail(values.email) })}
            />
          )}
        </FormField>
        <FormField label="비밀번호" error={errors.password}>
          {(props) => (
            <input
              {...props}
              type="password"
              autoComplete="current-password"
              value={values.password}
              onChange={change('password')}
            />
          )}
        </FormField>

        {formError && (
          <p className="form-error" role="alert">
            {formError}
          </p>
        )}

        <button type="submit" className="btn btn-primary btn-block" disabled={isSubmitting}>
          {isSubmitting ? '확인 중…' : '로그인'}
        </button>
      </form>

      <p className="auth-switch">
        아직 회원이 아니신가요? <Link to={`/signup?next=${encodeURIComponent(next)}`}>회원가입</Link>
      </p>
      {USE_DUMMY_API && (
        <p className="muted small">
          서버 연동 전 더미 모드입니다. 테스트 계정은 src/webnovel/data/seedUsers.js 에 있습니다.
        </p>
      )}
    </section>
  )
}

export default LoginPage
