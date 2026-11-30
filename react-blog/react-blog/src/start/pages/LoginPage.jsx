import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router";
import useAuthStore from "../store/useAuthStore";
import useMember from "../hooks/useMember";
import Field from "../components/Field";

export default function LoginPage() {
  const member = useMember();
  const location = useLocation();
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  // 로그인되면 원래 보려던 화면으로
  const from = location.state?.from;
  if (member) return <Navigate to={from ? from.pathname + from.search : "/"} replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError("이메일과 비밀번호를 입력해 주세요.");
      return;
    }
    setBusy(true);
    setError(await login(email, password));
    setBusy(false);
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h1 className="page-title">로그인</h1>
      <p className="notice">연습용 로그인이에요. 회원 정보는 이 브라우저에만 저장돼요.</p>
      <Field label="이메일">
        <input className="input" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Field label="비밀번호">
        <input
          className="input"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </Field>
      {error && <p className="field-error" role="alert">{error}</p>}
      <div className="actions">
        <button type="submit" className="btn primary" disabled={busy}>로그인</button>
        <Link to="/signup" state={location.state} className="btn">회원가입</Link>
      </div>
    </form>
  );
}
