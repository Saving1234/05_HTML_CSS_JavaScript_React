import { Link, NavLink, useLocation } from "react-router";
import useMarkStore from "../store/useMarkStore";
import useAuthStore from "../store/useAuthStore";
import useMember from "../hooks/useMember";
import NavSearch from "./NavSearch";

export default function Header() {
  const member = useMember();
  const location = useLocation();
  const logout = useAuthStore((s) => s.logout);
  const bookmarkCount = useMarkStore((s) => s.byMember[member?.id]?.bookmarks.length ?? 0);
  // 로그인 후 보던 화면으로 돌아가기 위한 정보
  const onAuthPage = ["/login", "/signup"].includes(location.pathname);
  const authState = onAuthPage ? location.state : { from: location };

  return (
    <header className="header">
      <Link to="/" className="brand">
        📝 React Blog
      </Link>
      <nav className="nav">
        <NavLink to="/" end>홈</NavLink>
        <NavLink to="/posts">글 목록</NavLink>
        <NavLink to="/bookmarks">
          북마크
          {bookmarkCount > 0 && <span className="badge">{bookmarkCount}</span>}
        </NavLink>
      </nav>
      <NavSearch />
      <nav className="nav account">
        {member ? (
          <>
            <NavLink to="/me">{member.nickname}님</NavLink>
            <button type="button" className="btn" onClick={logout}>로그아웃</button>
          </>
        ) : (
          <>
            <NavLink to="/login" state={authState}>로그인</NavLink>
            <NavLink to="/signup" state={authState}>회원가입</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
