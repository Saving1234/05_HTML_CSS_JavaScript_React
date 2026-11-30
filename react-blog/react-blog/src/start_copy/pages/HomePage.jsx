
import { Link } from "react-router"

export default function HomePage() {
  return (
    <>
      <h1 className="page-title">📝 React Blog</h1>
      <div className="card">
        <p>JSONPlaceholder의 글 · 댓글 · 사용자 데이터로 만드는 블로그입니다.</p>
        <p>
          <Link to="/posts" className="btn">
             link로 글 목록 보기
          </Link>
          <a href="/posts" className="btn primary">
            글 목록 보기
          </a>
        </p>
      </div>
    </>
  )
}
