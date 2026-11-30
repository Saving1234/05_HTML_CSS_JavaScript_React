import { Link } from "react-router";
import useMember from "../hooks/useMember";
import NoticeBoard from "../components/NoticeBoard";

export default function HomePage() {
  const member = useMember();

  return (
    <>
      <h1 className="page-title">📝 React Blog</h1>
      <div className="card">
        <p>JSONPlaceholder의 글 · 댓글 · 사용자 데이터로 만드는 블로그입니다.</p>
        <div className="actions">
          <Link to="/posts" className="btn primary">글 목록 보기</Link>
        </div>
      </div>

      {member ? (
        <NoticeBoard />
      ) : (
        <p className="notice">
          공지사항은 <Link to="/login"><b>로그인</b></Link>하면 볼 수 있어요.
        </p>
      )}
    </>
  );
}
