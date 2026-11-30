import { useState } from "react";
import useAuthStore from "../store/useAuthStore";
import Field from "./Field";

/** 회원 탈퇴. 성공하면 RequireAuth가 홈으로 보낸다. */
export default function WithdrawForm() {
  const withdraw = useAuthStore((s) => s.withdraw);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!password) {
      setError("비밀번호를 입력해 주세요.");
      return;
    }
    if (!window.confirm("정말 탈퇴할까요? 작성한 게시글 · 공지 · 북마크 · 형광펜이 모두 삭제돼요.")) return;
    setError(await withdraw(password));
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2 className="section-title">회원 탈퇴</h2>
      <p className="muted">탈퇴하면 작성한 게시글 · 공지 · 북마크 · 형광펜이 모두 삭제되고 되돌릴 수 없어요.</p>
      <Field label="비밀번호 확인">
        <input
          className="input"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </Field>
      {error && <p className="field-error" role="alert">{error}</p>}
      <button type="submit" className="btn danger">탈퇴하기</button>
    </form>
  );
}
