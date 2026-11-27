// =====================================================================
// 📘 06-1. Input과 onChange
//
// [개념 정리]
//   - onChange   : 입력값이 바뀔 때마다 실행되는 이벤트 (글자 하나마다)
//   - e          : 이벤트 정보를 담은 객체
//   - e.target   : 이벤트가 일어난 요소(입력창)
//   - e.target.value : 입력창의 현재 값. type="number"여도 항상 "문자열"
//   - 흐름 공식  : 입력 → onChange → set 함수 → 다시 렌더링 → 화면에 반영
// -
//   
//
// [코드 흐름]
//   1) text, age, log 세 state를 만든다
//   2) 첫 번째 입력창에 입력 → handleTextChange → text와 log 갱신
//   3) 숫자 입력창에 입력 → age 갱신 → 문자열 덧셈과 숫자 덧셈 결과 비교
//
// [바이브코딩 지시 예시]
//   지시      : "입력할 때마다 글자 수를 보여줘. 글자 수는 state 말고 계산해 줘"
//   수정 지시 : "나이에 1을 더하면 201처럼 붙어서 나와. Number로 변환해서 계산해 줘"
// =====================================================================
import { useState } from 'react'

export default function InputOnChange() {
  // text : 입력한 글 / age : 나이(문자열) / log : 입력 기록 배열
  const [text, setText] = useState('')
  const [age, setAge] = useState('')
  const [log, setLog] = useState([])

  // onChange가 발생할 때 React가 e(이벤트 객체)를 넣어 호출한다
  function handleTextChange(e) {
    setText(e.target.value)
    // 새 값을 맨 앞에 넣고 slice(0, 5)로 앞에서 5개만 남긴다 (새 배열이라 불변성 유지)
    setLog([e.target.value, ...log].slice(0, 5))
  }

  return (
    <div className="stack">
      <div className="box stack">
        <h3>글자 입력</h3>
        {/* value={text} : 화면의 값 = state / onChange : state를 갱신. 둘이 짝이다 */}
        {/* // onchage변할 때마다 text 넣음 */}
        <input className="input" placeholder="입력해 보세요" value={text} onChange={handleTextChange} />   
        {/* length : 글자 수 / toUpperCase() : 대문자로 바꾼 새 문자열. 둘 다 text로 계산하는 값 */}
        <p>
          입력값: <b>{text}</b> · 글자 수: {text.length} · 대문자: {text.toUpperCase()}
        </p>
        <div>
          <p className="hint">onChange 발생 기록 (최근 5회)</p>
          {/*
            log.map(v => JSON.stringify(v)) : 각 기록을 따옴표가 붙은 문자열로 바꾼다 → 공백까지 눈에 보인다
            .join('\n') : 줄바꿈으로 이어 붙인다
            || ' '      : 결과가 빈 문자열이면 공백 한 칸을 대신 보여준다
          */}
          <div className="cmd">{log.map((v) => JSON.stringify(v)).join('\n') || ' '}</div>
        </div>
      </div>

      <div className="box stack">
        <h3>숫자 입력 — 값은 문자열로 들어온다</h3>
        {/* type이 number */}
        <input
          className="input"
          // type="number" : 숫자 키패드 · 숫자 입력용. 그래도 value는 문자열
          type="number"
          placeholder="나이"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        {/* typeof 값 : 값의 자료형을 문자열로 알려준다. 여기서는 "string" */}
        <p>
          typeof e.target.value → <code>{typeof age}</code>
        </p>
        <p>
          {/* 숫자만 입력받을 수 있고, 상태값을 숫자로 놓아도 문자열로 state에 적용. */}
          {/* "20" + 1 = "201" (문자열 이어 붙이기) / Number("20") + 1 = 21. 빈 문자열은 Number('') = 0 */}
          <span className="bad">age + 1 = {age + 1}</span> &nbsp;/&nbsp;    
            {/*상태를 문자열로 받아도 넘버로 전환해줘야 함.  */}
          <span className="good">Number(age) + 1 = {Number(age) + 1}</span>
        </p>
      </div>
    </div>
  )
}
