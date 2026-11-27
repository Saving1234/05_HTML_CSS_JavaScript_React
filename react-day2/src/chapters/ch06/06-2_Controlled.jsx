// =====================================================================
// 📘 06-2. 제어 컴포넌트
//
// [개념 정리]
//   - 제어 컴포넌트 : 입력창에 보이는 값을 React state가 결정하는 방식
//   - 필수 짝      : value={state} + onChange={state 갱신}
//   - 장점         : 입력값 가공, 글자 수 제한, 코드로 값 바꾸기가 쉽다
//   - value만 있고 onChange가 없으면 입력이 안 된다 (읽기 전용처럼 동작)
//
// [코드 흐름]
//   1) 전화번호 : 입력 → 숫자만 남김 → 11자리 제한 → 하이픈 삽입 → setPhone
//   2) 닉네임   : 직접 입력하거나, 버튼으로 setNickname을 호출해 값 변경
//   3) 마지막   : onChange 없이 value만 준 예
//
// [바이브코딩 지시 예시]
//   지시      : "전화번호 입력은 숫자만 받고 010-0000-0000 형식으로 자동 변환해 줘"
//   수정 지시 : "입력창에 글자가 안 써져. value만 있고 onChange가 없는지 확인해 줘"
// =====================================================================
import { useState } from 'react'

export default function Controlled() {
  const [phone, setPhone] = useState('')
  const [nickname, setNickname] = useState('')

  /**
   * 
   * 제어 컴포넌트
   * 입력창의 값을 react state가 제어하는 방식.
   */

  // 입력값을 state에 넣기 "전에" 가공하는 함수
  function handlePhoneChange(e) {
    // replace(/\D/g, '') : 정규표현식. \D = 숫자가 아닌 문자, g = 전부 → 모두 지운다
    // slice(0, 11)       : 앞에서 11글자까지만 남긴다
    // (하이픈을 넣는 것은 아래 if 부분. 이 줄은 순수한 숫자만 준비한다)
    const digits = e.target.value.replace(/\D/g, '').slice(0, 11)  //이걸로 하이폰 만드는 듯? 이벤트 발생 시, 0~11까지 자름.
    // 3자리 이하면 그대로 / 4~7자리면 3-나머지 / 8자리 이상이면 3-4-나머지
    let formatted = digits
    if (digits.length > 3 && digits.length <= 7) {   //길이에 따라서
      formatted = `${digits.slice(0, 3)}-${digits.slice(3)}` //하이폰 넣기. //3글자 - 3글자 이후 나머지.(7글자 이하일 때)
    } else if (digits.length > 7) {
      formatted = `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}` //3 - 7 - 나머지. (7글자 이상일 때)
    }
    // 가공한 값을 저장 → value={phone}이라 화면에도 가공한 값이 보인다
    setPhone(formatted)
  }

  return (
    <div className="stack">
      <div className="box stack">
        <h3>입력값 가공: 숫자만 + 자동 하이픈</h3>
        {/* value와 onChange를 함께 연결한 제어 컴포넌트 */}
        <input
          className="input"
          placeholder="01012345678"
          value={phone}
          onChange={handlePhoneChange}
        />
        <p className="hint">문자를 입력해도 들어가지 않는다. state에 넣기 전에 걸러 내기 때문이다.</p>
      </div>

      <div className="box stack">
        <h3>코드로 값 바꾸기 + 글자 수 제한</h3>
        <input
          className="input"
          placeholder="닉네임 (최대 10자)"
          value={nickname}
          // maxLength : 사용자가 타이핑할 수 있는 최대 글자 수 (HTML 기본 속성)
          maxLength={10}
          onChange={(e) => setNickname(e.target.value)}
        />
        <div className="row">
          {/* 버튼이 state를 바꾸면 입력창 값도 따라 바뀐다. 제어 컴포넌트의 장점 */}
          <button className="btn" onClick={() => setNickname('리액트왕')}>
            추천 닉네임 넣기
          </button>
          <button className="btn" onClick={() => setNickname('')}>
            지우기
          </button>
          <span className="hint">{nickname.length} / 10</span>
        </div>
      </div>

      <div className="box stack">
        <h3>✕ onChange 없이 value만 주면?</h3>
        {/* readOnly : 수정 불가 표시. value만 주고 onChange를 빼려면 readOnly를 함께 써야 경고가 없다 */}
        <input className="input" value="입력이 안 됩니다" readOnly />
        <p className="hint">
          React가 Console에 경고를 띄운다. (여기서는 readOnly를 붙여 경고를 막아 두었다)
        </p>
      </div>
    </div>
  )
}
