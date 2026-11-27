// =====================================================================
// 📘 08-1. Hook의 개념과 사용 규칙
//
// [개념] Hook = 함수 컴포넌트에게 "특별한 능력"을 빌려주는 함수. 이름이 use로 시작한다.
// 🧒 쉬운 예 : 게임 캐릭터의 아이템. useState는 "기억하는 수첩", useEffect는 "알람시계"
//
// [문법 한눈에]
//   const [값, set값] = useState(처음값)            // 바뀌면 화면도 바뀌는 기억
//   const 상자 = useRef(처음값)                     // 상자.current, 바꿔도 화면 그대로
//   useEffect(() => { 할 일; return 정리 }, [의존성]) // 화면을 그린 뒤에 할 일
//   const [state, dispatch] = useReducer(reducer, 처음값)  // 변경 규칙을 한곳에
//   const 값 = useContext(MyContext)                // 🧒 학교 방송: 어느 교실에서나 듣는다
//   const 결과 = useMemo(() => 계산, [의존성])      // 🧒 푼 문제의 답을 적어 두고 다시 본다
//   const 함수 = useCallback(() => {...}, [의존성]) // 🧒 같은 심부름 쪽지를 다시 쓴다
//   const 결과 = useMyHook()                        // 내가 만든 Hook
//
// [사용 규칙]
//   1) 컴포넌트나 다른 Hook의 "맨 위"에서 호출 (if, for, 중첩 함수 안 X)
//   2) 이른 return보다 앞에서 호출
//   🧒 React는 Hook을 "호출 순서(출석 번호)"로 기억한다. 한 명이 빠지면 번호가 밀린다.
//
// [코드 흐름] 표 표시 → 잘못된/올바른 예 → 버튼으로 입력창 열고 닫기
//
// [바이브코딩 지시 예시]
//   수정 지시 : "Hook이 if 안이나 return 뒤에서 호출되고 있어. 컴포넌트 맨 위로 옮겨 줘"
// =====================================================================
import { useState } from 'react'

const hooks = [
  ['useState', '컴포넌트의 기억(state)'],
  ['useRef', 'DOM 참조, 렌더링과 무관한 값 보관'],
  ['useEffect', '외부 시스템과 동기화 (타이머, 이벤트, 저장소)'],
  ['useReducer', '복잡한 state 변경 로직을 한곳에'],
  ['useContext', '전역 데이터 읽기'],
  ['useMemo / useCallback', '계산 결과 / 함수 재사용 (최적화) — AI가 넣었다면 대부분 없어도 된다'],
  ['Custom Hook', '내가 만든 use○○ — 로직 재사용'],
]

export default function HooksRules() {
  // [useState] 입력창이 열렸는지 기억. 바뀌면 화면을 다시 그려야 해서 state를 쓴다.
  const [isOpen, setIsOpen] = useState(false)
  // [useState] 입력한 이름 보관. 입력창이 사라져도 state는 부모(이 컴포넌트)에 남는다.
  const [name, setName] = useState('')

  return (
    <div className="stack">
      <table className="table">
        <thead>
          <tr>
            <th>Hook</th>
            <th>역할</th>
          </tr>
        </thead>
        <tbody>
          {hooks.map(([hook, role]) => (
            <tr key={hook}>
              <td>
                <code>{hook}</code>
              </td>
              <td>{role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="row" style={{ alignItems: 'stretch' }}>
        <div className="box" style={{ flex: 1 }}>
          <h3 className="bad">✕ 잘못된 예</h3>
          <div className="cmd">{`function Profile({ isOpen }) {
  if (isOpen) {
    const [name, setName] = useState('')
  }
  if (!isOpen) return null
  const [age, setAge] = useState(0) // early return 뒤
  ...
}`}</div>
        </div>
        <div className="box" style={{ flex: 1 }}>
          <h3 className="good">○ 올바른 예</h3>
          <div className="cmd">{`function Profile({ isOpen }) {
  const [name, setName] = useState('')
  const [age, setAge] = useState(0)

  if (!isOpen) return null  // Hook 호출 뒤에
  ...
}`}</div>
        </div>
      </div>

      <div className="box stack">
        <h3>조건은 Hook 호출이 아니라 "화면"에 건다</h3>
        <button className="btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '닫기' : '이름 입력 열기'}
        </button>
        {/* isOpen && ... : 조건은 Hook이 아니라 화면에 건다 */}
        {isOpen && (
          <input className="input" placeholder="이름" value={name} onChange={(e) => setName(e.target.value)} />
        )}
        <p className="hint">입력창을 닫았다 열어도 name state는 유지된다 (Hook은 항상 호출되고 있으니까).</p>
      </div>

      <p className="hint">
        규칙을 어기면 린터(oxlint/ESLint의 rules-of-hooks)가 에디터에서 바로 빨간 줄로 알려 준다.
      </p>
    </div>
  )
}
