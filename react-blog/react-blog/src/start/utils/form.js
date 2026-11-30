// 입력 폼 유효성 검증 — 순수 함수. 오류가 있는 항목만 { 항목: 문구 }로 돌려준다.

/** 숫자만 남겨 휴대전화 형식으로 하이픈을 넣는다 */
export function formatPhone(value) {
  const d = String(value).replace(/\D/g, "").slice(0, 11);
  if (d.length <= 3) return d;
  if (d.length <= 7) return `${d.slice(0, 3)}-${d.slice(3)}`;
  const middle = d.length === 11 ? 7 : 6;
  return `${d.slice(0, 3)}-${d.slice(3, middle)}-${d.slice(middle)}`;
}

export function normalizeEmail(value) {
  return value.trim().toLowerCase();
}

/** members: 중복 확인 대상, selfId: 정보 수정 중인 본인(중복에서 제외) */
export function validateMember(v, members, selfId = null) {
  const errors = {};
  const others = members.filter((m) => m.id !== selfId);
  const nickname = v.nickname.trim();
  const email = normalizeEmail(v.email);

  if (!/^[가-힣a-zA-Z]{2,20}$/.test(v.name.trim())) errors.name = "한글 또는 영문 2~20자로 입력해 주세요.";
  if (!["male", "female", "none"].includes(v.gender)) errors.gender = "성별을 선택해 주세요.";

  if (nickname.length < 2 || nickname.length > 12) errors.nickname = "닉네임은 2~12자예요.";
  else if (others.some((m) => m.nickname.toLowerCase() === nickname.toLowerCase())) errors.nickname = "이미 사용 중인 닉네임이에요.";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "이메일 형식이 올바르지 않아요.";
  else if (others.some((m) => m.email === email)) errors.email = "이미 가입된 이메일이에요.";

  if (!/^01[016789]-\d{3,4}-\d{4}$/.test(v.phone)) errors.phone = "휴대전화 번호를 확인해 주세요. (예: 010-1234-5678)";
  if (!v.address.trim()) errors.address = "주소를 입력해 주세요.";
  return errors;
}

export function validateNewPassword(password, confirm) {
  const errors = {};
  if (password.length < 8 || !/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
    errors.password = "8자 이상, 영문과 숫자를 포함해 주세요.";
  }
  if (password !== confirm) errors.passwordConfirm = "비밀번호가 서로 달라요.";
  return errors;
}

export function validateArticle({ title, body }) {
  const errors = {};
  const t = title.trim();
  const b = body.trim();
  if (!t || t.length > 100) errors.title = "제목은 1~100자로 입력해 주세요.";
  if (!b || b.length > 2000) errors.body = "본문은 1~2000자로 입력해 주세요.";
  return errors;
}
