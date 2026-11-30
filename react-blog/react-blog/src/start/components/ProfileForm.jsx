import { useState } from "react";
import useAuthStore from "../store/useAuthStore";
import MemberFields from "./MemberFields";
import { validateMember } from "../utils/form";

/** 회원 정보 수정 */
export default function ProfileForm({ member }) {
  const members = useAuthStore((s) => s.members);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const [values, setValues] = useState(member);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState(null);

  const errors = validateMember(values, members, member.id);
  const change = (patch) => {
    setValues((v) => ({ ...v, ...patch }));
    setMessage(null);
  };

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;
    setMessage(updateProfile(values) ?? "저장했어요.");
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2 className="section-title">회원 정보 수정</h2>
      <MemberFields values={values} errors={errors} showAll={submitted} onChange={change} />
      {message && <p className="notice" role="status">{message}</p>}
      <button type="submit" className="btn primary">저장</button>
    </form>
  );
}
