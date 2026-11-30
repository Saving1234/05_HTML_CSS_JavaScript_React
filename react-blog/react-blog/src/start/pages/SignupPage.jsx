import { useState } from "react";
import { Navigate, useLocation } from "react-router";
import useAuthStore from "../store/useAuthStore";
import useMember from "../hooks/useMember";
import Field from "../components/Field";
import MemberFields from "../components/MemberFields";
import { validateMember, validateNewPassword } from "../utils/form";

const BLANK = {
  name: "",
  gender: "none",
  nickname: "",
  email: "",
  phone: "",
  zipcode: "",
  address: "",
  addressDetail: "",
  password: "",
  passwordConfirm: "",
  agreed: false,
};

export default function SignupPage() {
  const member = useMember();
  const location = useLocation();
  const members = useAuthStore((s) => s.members);
  const signup = useAuthStore((s) => s.signup);
  const [values, setValues] = useState(BLANK);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const from = location.state?.from;
  if (member) return <Navigate to={from ? from.pathname + from.search : "/"} replace />;

  // 가입 처리 중에는 방금 추가된 본인 때문에 "중복" 오류가 보이지 않게 한다
  const errors = busy
    ? {}
    : { ...validateMember(values, members), ...validateNewPassword(values.password, values.passwordConfirm) };
  const change = (patch) => setValues((v) => ({ ...v, ...patch }));

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setError(null);
    if (Object.keys(errors).length > 0 || !values.agreed) return;
    setBusy(true);
    setError(await signup(values));
    setBusy(false);
  }

  const passwordInput = (name) => (
    <input
      className="input"
      type="password"
      autoComplete="new-password"
      value={values[name]}
      onChange={(e) => change({ [name]: e.target.value })}
    />
  );

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h1 className="page-title">회원가입</h1>
      <p className="notice">연습용이에요. 실제 개인정보 대신 가짜 정보를 입력해 주세요.</p>
      <MemberFields values={values} errors={errors} showAll={submitted} onChange={change} />
      <Field label="비밀번호 (8자 이상, 영문 + 숫자)" error={submitted ? errors.password : undefined}>
        {passwordInput("password")}
      </Field>
      <Field label="비밀번호 확인" error={submitted || values.passwordConfirm ? errors.passwordConfirm : undefined}>
        {passwordInput("passwordConfirm")}
      </Field>

      <fieldset className="consent">
        <legend>개인정보 수집 · 이용 동의 (필수)</legend>
        <ul className="muted">
          <li>항목: 이름, 성별, 닉네임, 이메일, 전화번호, 주소</li>
          <li>목적: 회원 식별과 게시판 이용</li>
          <li>보관: 회원 탈퇴 시까지, 이 브라우저(localStorage)에만 저장</li>
          <li>동의하지 않으면 가입할 수 없어요.</li>
        </ul>
        <label>
          <input type="checkbox" checked={values.agreed} onChange={(e) => change({ agreed: e.target.checked })} />{" "}
          위 내용에 동의합니다.
        </label>
        {submitted && !values.agreed && <p className="field-error" role="alert">동의가 필요해요.</p>}
      </fieldset>

      {error && <p className="field-error" role="alert">{error}</p>}
      <button type="submit" className="btn primary" disabled={busy}>가입하기</button>
    </form>
  );
}
