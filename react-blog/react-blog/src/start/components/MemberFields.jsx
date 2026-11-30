import { useEffect, useState } from "react";
import Field from "./Field";
import { formatPhone } from "../utils/form";
import { loadPostcode, openPostcode } from "../lib/postcode";

/**
 * 회원가입 · 정보 수정이 함께 쓰는 입력 항목.
 * 한 번 벗어난 항목은 바로 오류를 보여주고, showAll이면(제출 시도 후) 전부 보여준다.
 */
export default function MemberFields({ values, errors, showAll, onChange }) {
  const [postcodeFailed, setPostcodeFailed] = useState(false);
  const [touched, setTouched] = useState({});

  useEffect(() => loadPostcode(), []);

  const errorOf = (name) => (showAll || touched[name] ? errors[name] : undefined);
  const bind = (name, format = (v) => v) => ({
    className: "input",
    value: values[name],
    onChange: (e) => onChange({ [name]: format(e.target.value) }),
    onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
  });

  function searchAddress() {
    setPostcodeFailed(!openPostcode(onChange));
  }

  return (
    <>
      <Field label="이름" error={errorOf("name")}>
        <input {...bind("name")} autoComplete="name" maxLength={20} />
      </Field>
      <Field label="성별" error={errorOf("gender")}>
        <select {...bind("gender")}>
          <option value="none">선택 안 함</option>
          <option value="male">남성</option>
          <option value="female">여성</option>
        </select>
      </Field>
      <Field label="닉네임" error={errorOf("nickname")}>
        <input {...bind("nickname")} maxLength={12} />
      </Field>
      <Field label="이메일" error={errorOf("email")}>
        <input {...bind("email")} type="email" autoComplete="email" />
      </Field>
      <Field label="전화번호" error={errorOf("phone")}>
        <input {...bind("phone", formatPhone)} inputMode="numeric" autoComplete="tel" placeholder="010-1234-5678" />
      </Field>

      <div className="actions">
        <input {...bind("zipcode")} className="input zipcode" placeholder="우편번호" aria-label="우편번호" />
        <button type="button" className="btn" onClick={searchAddress}>
          주소 검색
        </button>
      </div>
      {postcodeFailed && (
        <p className="muted">주소 검색을 아직 불러오지 못했어요. 잠시 후 다시 누르거나 직접 입력해 주세요.</p>
      )}
      <Field label="주소" error={errorOf("address")}>
        <input {...bind("address")} autoComplete="street-address" />
      </Field>
      <Field label="상세 주소 (선택)">
        <input {...bind("addressDetail")} />
      </Field>
    </>
  );
}
