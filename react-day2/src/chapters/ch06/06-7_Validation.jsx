// =====================================================================
// 📘 06-7. 입력값 유효성 검사
//
// [개념 정리]
//   - 유효성 검사 : 입력값이 규칙에 맞는지 확인하는 것
//   - errors      : form으로 계산할 수 있으므로 state가 아니다 (파생 상태, 05-6)
//   - touched     : 사용자가 건드린 칸. 처음부터 에러를 보여주지 않기 위해 사용
//   - onBlur      : 입력창에서 포커스가 빠져나갈 때 발생하는 이벤트
//   - 에러 표시 조건 : "건드렸고(touched) 그리고 에러가 있을 때"
//
// [코드 흐름]
//   1) 렌더링할 때마다 validate(form)으로 errors 계산
//   2) 입력 → handleChange → form 갱신 → 다시 검사
//   3) 칸을 벗어남 → handleBlur → touched 기록 → 에러 문구 표시
//   4) 제출 → 모든 칸을 touched로 → 통과하면 done = true → 완료 화면
//   5) [다시 하기] → form, touched, done 초기화
//
// [바이브코딩 지시 예시]
//   지시      : "검사 로직은 validate(form) 함수로 분리하고, errors는 state 말고 계산해 줘"
//                "에러는 해당 칸을 벗어난 뒤나 제출했을 때만 보여 줘"
//   수정 지시 : "처음 화면부터 에러가 보여. touched를 확인해서 표시해 줘"
//                "에러가 있는데 가입돼. handleSubmit에서 isValid가 아니면 return 해 줘"
// =====================================================================
import { useState } from "react";

const initialForm = { email: "", password: "", passwordConfirm: "" };

// form을 받아 에러 객체를 돌려주는 함수. 통과하면 빈 객체 {}
function validate(form) {
  const errors = {};
  if (!form.email) errors.email = "이메일을 입력하세요.";
  // /^\S+@\S+\.\S+$/ : "공백 아닌 글자 @ 공백 아닌 글자 . 공백 아닌 글자" 형태
  // .test(문자열) : 형태에 맞으면 true
  else if (!/^\S+@\S+\.\S+$/.test(form.email)) //정규표현식으로 검사.
    errors.email = "이메일 형식이 아닙니다.";

  if (form.password.length < 8)
    errors.password = "비밀번호는 8자 이상이어야 합니다.";
  // /\d/ : 숫자가 하나라도 있으면 true
  else if (!/\d/.test(form.password))
    errors.password = "숫자를 하나 이상 포함하세요.";

  // 두 비밀번호가 다르면 에러
  if (form.passwordConfirm !== form.password)
    errors.passwordConfirm = "비밀번호가 일치하지 않습니다.";
  return errors;
}

// 입력 한 칸의 공통 틀. children : <Field> 태그 사이에 넣은 내용(input)
function Field({ label, error, children }) {
  return (
    <label className="stack" style={{ gap: 4 }}>
      <b style={{ fontSize: 14 }}>{label}</b>
      {children}
      {/*
        ↓ 아래 질문의 답 : span은 짧은 글자를 감싸 스타일(빨간색, 크기)을 주는 인라인 태그.
        <label> 안에는 div, p 같은 블록 태그를 넣지 않는 것이 HTML 규칙이라 span이 알맞다.
        넘기는 값은 에러 "코드"가 아니라 에러 "문구"(error props)
      */}
      {error && (
        // span으로 에러 코드 넘김. 왜 스팬으로?
        <span className="bad" style={{ fontSize: 13 }}>  
          {error}
        </span>
      )}
    </label>
  );
}

export default function Validation() {
  // form : 입력값 / touched : 건드린 칸 / done : 가입 완료 여부
  const [form, setForm] = useState(initialForm);
  const [touched, setTouched] = useState({});
  const [done, setDone] = useState(false);

  // 렌더링마다 다시 계산
  const errors = validate(form);
  // Object.keys(객체) : 키 목록 배열. 길이가 0이면 에러가 없다
  const isValid = Object.keys(errors).length === 0;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function handleBlur(e) {
    // 벗어난 칸의 이름을 true로 기록
    setTouched({ ...touched, [e.target.name]: true });
  }

  function handleSubmit(e) {
    // 새로고침 막기
    e.preventDefault();
    // 제출하면 건드리지 않은 칸의 에러도 모두 보이게 한다
    setTouched({ email: true, password: true, passwordConfirm: true });
    // 에러가 있으면 여기서 종료
    if (!isValid) return;
    setDone(true);
  }

  // 조건부 렌더링 : 완료했으면 완료 화면만 보여준다
  if (done) {
    return (
      <div className="box">
        <h3>🎉 가입 완료: {form.email}</h3>
        <button
          className="btn"
          onClick={() => {
            setForm(initialForm);
            setTouched({});
            setDone(false);
          }}
        >
          다시 하기
        </button>
      </div>
    );
  }

  // 세 input에 공통으로 넣을 속성을 만들어 주는 함수 (반복 줄이기)
  const inputProps = (name) => ({
    name,
    value: form[name],
    onChange: handleChange,
    onBlur: handleBlur,
    className: "input",
    style:
      // 건드렸고 에러가 있으면 테두리를 빨간색으로
      touched[name] && errors[name]
        ? { borderColor: "var(--danger)" }
        : undefined,
  });

  return (
    <form
      className="box stack"
      style={{ maxWidth: 420 }}
      onSubmit={handleSubmit}
      // noValidate : 브라우저의 기본 검사 말풍선을 끄고, 직접 만든 검사를 사용
      noValidate
    >
      <h3>회원가입</h3>
      {/* touched.email && errors.email : 건드렸을 때만 에러 문구를 전달 */}
      <Field label="이메일" error={touched.email && errors.email}>
        <input
          type="email"
          placeholder="hello@react.dev"
          // {...객체} : 객체의 속성을 태그 속성으로 펼쳐 넣는다
          {...inputProps("email")}
        />
      </Field>
      <Field label="비밀번호" error={touched.password && errors.password}>
        <input
          type="password"
          placeholder="8자 이상, 숫자 포함"
          {...inputProps("password")}
        />
      </Field>
      <Field
        label="비밀번호 확인"
        error={touched.passwordConfirm && errors.passwordConfirm}
      >
        <input type="password" {...inputProps("passwordConfirm")} />
      </Field>
      <button className="btn primary">가입하기</button>
      <p className="hint">
        현재 상태:{" "}
        {/* 통과하면 초록 문구, 아니면 에러 개수 */}
        {isValid ? (
          <span className="good">모두 통과</span>
        ) : (
          `오류 ${Object.keys(errors).length}개`
        )}
      </p>
    </form>
  );
}
