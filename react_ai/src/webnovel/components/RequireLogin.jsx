import { useAuth } from '../hooks/useAuth.js'
import { currentPathWithSearch } from '../hooks/usePath.js'
import Link from './Link.jsx'

// 로그인(또는 운영자)이 필요한 화면을 감쌉니다. 로그인 뒤 원래 주소로 돌아옵니다.
function RequireLogin({ admin = false, message, children }) {
  const { user, isAdmin } = useAuth()

  if (!user) {
    const next = encodeURIComponent(currentPathWithSearch())
    return (
      <section className="gate">
        <h2>로그인이 필요합니다</h2>
        <p>{message ?? '이 메뉴는 회원만 이용할 수 있습니다.'}</p>
        <div className="button-row">
          <Link to={`/login?next=${next}`} className="btn btn-primary">
            로그인
          </Link>
          <Link to={`/signup?next=${next}`} className="btn">
            회원가입
          </Link>
        </div>
      </section>
    )
  }

  if (admin && !isAdmin) {
    return (
      <section className="gate">
        <h2>운영자 전용 메뉴입니다</h2>
        <p>공지사항 작성은 운영자 계정으로 로그인해야 합니다.</p>
      </section>
    )
  }

  return children
}

export default RequireLogin
