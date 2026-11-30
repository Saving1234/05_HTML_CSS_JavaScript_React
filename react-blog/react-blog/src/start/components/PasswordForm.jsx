import { useState } from "react";
import useAuthStore from "../store/useAuthStore";
import Field from "./Field";
import { validateNewPassword } from "../utils/form";

const BLANK = { current: "", next: "", confirm: "" };

/** 비밀번호 변경 */
export default function PasswordForm() {
  const changePassword = useAuthStore((s) => s.changePassword);
  const [values, setValues] = useState(BLANK);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  const errors = validateNewPassword(values.next, values.confirm);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setMessage(null);
    if (Object.keys(errors).length > 0) return;
    setBusy(true);
    const error = await changePassword(values.current, values.next, values.confirm);
    setBusy(false);
    setMessage(error ?? "비밀번호를 바꿨어요.");
    if (!error) {
      setValues(BLANK);
      setSubmitted(false);
    }
  }

  const input = (name, autoComplete) => (
    <input
      className="input"
      type="password"
      autoComplete={autoComplete}
      value={values[name]}
      onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
    />
  );

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2 className="section-title">비밀번호 변경</h2>
      <Field label="현재 비밀번호">{input("current", "current-password")}</Field>
      <Field label="새 비밀번호" error={submitted ? errors.password : undefined}>
        {input("next", "new-password")}
      </Field>
      <Field label="새 비밀번호 확인" error={submitted ? errors.passwordConfirm : undefined}>
        {input("confirm", "new-password")}
      </Field>
      {message && <p className="notice" role="status">{message}</p>}
      <button type="submit" className="btn" disabled={busy}>비밀번호 바꾸기</button>
    </form>
  );
}
