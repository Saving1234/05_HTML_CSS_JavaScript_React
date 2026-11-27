// =====================================================================
// 📘 06-4. 여러 입력값 관리
//
// [개념 정리]
//   - 입력이 여러 개면 state를 객체 하나로 묶는다
//   - 각 입력의 name을 객체의 키와 똑같이 맞춘다
//   - 핸들러 하나로 처리 : setForm({ ...form, [name]: value })
//   - [name] (계산된 속성 이름) : 변수 name에 든 문자열을 키로 사용
//
// [코드 흐름]
//   1) initialForm으로 form state 생성
//   2) 어느 입력이든 바뀌면 handleChange 실행
//   3) name으로 어느 칸인지 알아내 그 키만 새 값으로 덮어쓴 객체를 저장
//   4) [모두 지우기] → initialForm으로 되돌림
//
// [바이브코딩 지시 예시]
//   지시      : "입력마다 함수를 만들지 말고 name 속성을 이용한 handleChange 하나로 처리해 줘"
//   수정 지시 : "이메일을 입력하면 다른 칸이 지워져. 기존 form을 spread로 복사해 줘"
//                "입력해도 칸이 안 바뀌어. input의 name과 state의 키가 같은지 확인해 줘"
// =====================================================================
import { useState } from 'react'

// 키 이름(name, email...)이 아래 input의 name과 일치해야 한다
const initialForm = {
  name: '',
  email: '',
  phone: '',
  intro: '',
}

export default function MultipleInputs() {
  const [form, setForm] = useState(initialForm)

  function handleChange(e) {
    // 구조 분해 : e.target에서 name, value를 꺼내 같은 이름의 변수로 만든다
    const { name, value } = e.target
    // ↓ 아래 질문의 답 : ...form으로 기존 값을 모두 복사한 뒤 [name] 키에 value를 넣는다.
    //   같은 키가 이미 있으면 "덮어쓰고", 없으면 "새로 추가"한다
    //   예) name이 'email'이면 { ...form, email: value } 와 같다
    setForm({ ...form, [name]: value }) //키 값이 같으면 등록??
  }

  return (
    <div className="row" style={{ alignItems: 'flex-start' }}>
      <div className="box stack" style={{ flex: 1 }}>
        <h3>회원 정보</h3>
        {/* name : 어느 칸인지 구별 / value : state의 해당 키 / onChange : 모두 같은 함수 */}
        <input className="input" name="name" placeholder="이름" value={form.name} onChange={handleChange} />
        <input className="input" name="email" placeholder="이메일" value={form.email} onChange={handleChange} />
        <input className="input" name="phone" placeholder="전화번호" value={form.phone} onChange={handleChange} />
        <textarea className="input" name="intro" rows={3} placeholder="자기소개" value={form.intro} onChange={handleChange} />
        {/* 처음 객체를 다시 넣으면 모든 칸이 비워진다 */}
        <button className="btn" onClick={() => setForm(initialForm)}>
          모두 지우기
        </button>
      </div>

      <div className="box" style={{ flex: 1 }}>
        <h3>form state</h3>
        {/* JSON.stringify(form, null, 2) : form 객체를 읽기 좋은 문자열로 바꿔 출력 */}
        <div className="cmd">{JSON.stringify(form, null, 2)}</div>
      </div>
    </div>
  )
}
