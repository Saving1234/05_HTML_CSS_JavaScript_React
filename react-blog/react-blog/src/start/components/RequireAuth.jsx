import { useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import useMember from "../hooks/useMember";

export default function RequireAuth() {
  const member = useMember();
  const location = useLocation();
  // 이 화면을 보던 중 로그아웃 · 탈퇴했으면 홈으로, 처음부터 비회원이면 로그인 화면으로
  const [wasMember] = useState(() => member != null);

  if (member) return <Outlet />;
  if (wasMember) return <Navigate to="/" replace />;
  return <Navigate to="/login" replace state={{ from: location }} />;
}
