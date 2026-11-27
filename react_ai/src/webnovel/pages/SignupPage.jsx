import { useState } from 'react'
import { signup } from '../api/auth.js'
import FormField from '../components/FormField.jsx'
import Link from '../components/Link.jsx'
import { useAuth, WRITER_TYPES } from '../hooks/useAuth.js'
import { navigate, safeNext, useQuery } from '../hooks/usePath.js'
import { PASSWORD_RULE, validateSignup } from '../utils/validation.js'

const EMPTY = { email: '', nickname: '', password: '', passwordConfirm: '', writerType: '', agree: false }

function SignupPage() {
  const next = safeNext(useQuery('next'))
  const { user } = useAuth()
  const [values, setValues] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  const [serverErrors, setServerErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (user) {
    return (
      <section className="auth-card">
        <h1 className="page-title">이미 로그인되어 있습니다</h1>
        <Link to={next} className="btn btn-primary">
          계속하기
        </Link>
      </section>
    )
  }

  // 입력칸을 한 번 벗어난 뒤부터 실시간으로 오류를 보여줍니다.
  const allErrors = { ...validateSignup(values), ...serverErrors }
  const errorOf = (name) => (touched[name] ? allErrors[name] : '')

  const change = (name) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value
    setValues({ ...values, [name]: value })
    if (serverErrors[name]) setServerErrors({ ...serverErrors, [name]: '' })
    setFormError('')
  }

  const blur = (name) => () => setTouched({ ...touched, [name]: true })

  const handleSubmit = async (event) => {
    event.preventDefault()
    setTouched(Object.fromEntries(Object.keys(EMPTY).map((key) => [key, true])))
    const found = validateSignup(values)
    if (Object.keys(found).length > 0) return

    setIsSubmitting(true)
    try {
      await signup(values)
      navigate(next, { replace: true })
    } catch (error) {
      if (error.field) setServerErrors({ [error.field]: error.message })
      else setFormError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="auth-card">
      <p className="eyebrow">JOIN</p>
      <h1 className="page-title">작가 회원가입</h1>

      <form onSubmit={handleSubmit} noValidate>
        <FormField label="이메일" error={errorOf('email')}>
          {(props) => (
            <input
              {...props}
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={change('email')}
              onBlur={blur('email')}
            />
          )}
        </FormField>

        <FormField label="필명" error={errorOf('nickname')} hint="한글·영문·숫자 2~12자">
          {(props) => (
            <input
              {...props}
              autoComplete="nickname"
              value={values.nickname}
              onChange={change('nickname')}
              onBlur={blur('nickname')}
            />
          )}
        </FormField>

        <FormField label="비밀번호" error={errorOf('password')} hint={PASSWORD_RULE}>
          {(props) => (
            <input
              {...props}
              type="password"
              autoComplete="new-password"
              value={values.password}
              onChange={change('password')}
              onBlur={blur('password')}
            />
          )}
        </FormField>

        <FormField label="비밀번호 확인" error={errorOf('passwordConfirm')}>
          {(props) => (
            <input
              {...props}
              type="password"
              autoComplete="new-password"
              value={values.passwordConfirm}
              onChange={change('passwordConfirm')}
              onBlur={blur('passwordConfirm')}
            />
          )}
        </FormField>

        <fieldset className={`field ${errorOf('writerType') ? 'has-error' : ''}`}>
          <legend>작가 유형</legend>
          <div className="radio-row">
            {Object.entries(WRITER_TYPES).map(([value, label]) => (
              <label key={value} className="radio">
                <input
                  type="radio"
                  name="writerType"
                  value={value}
                  checked={values.writerType === value}
                  onChange={change('writerType')}
                  onBlur={blur('writerType')}
                />
                {label}
              </label>
            ))}
          </div>
          {errorOf('writerType') && (
            <p className="field-error" role="alert">
              {errorOf('writerType')}
            </p>
          )}
        </fieldset>

        <label className="checkbox">
          <input type="checkbox" checked={values.agree} onChange={change('agree')} onBlur={blur('agree')} />
          이용약관 및 개인정보 처리방침에 동의합니다. (필수)
        </label>
        {errorOf('agree') && (
          <p className="field-error" role="alert">
            {errorOf('agree')}
          </p>
        )}

        {formError && (
          <p className="form-error" role="alert">
            {formError}
          </p>
        )}

        <button type="submit" className="btn btn-primary btn-block" disabled={isSubmitting}>
          {isSubmitting ? '가입 중…' : '가입하기'}
        </button>
      </form>

      <p className="auth-switch">
        이미 회원이신가요? <Link to={`/login?next=${encodeURIComponent(next)}`}>로그인</Link>
      </p>
    </section>
  )
}

export default SignupPage
