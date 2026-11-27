// =====================================================================
// 📘 08-2. useRef와 값의 참조
//
// [개념] useRef = 화면을 다시 그려도 값이 남는 상자. 바꿔도 화면은 다시 그리지 않는다.
// 🧒 쉬운 예 : state는 모두가 보는 "점수판", ref는 내 "주머니 속 쪽지"
//
// [문법]
//   const boxRef = useRef(처음값)   // { current: 처음값 } 모양의 상자
//   boxRef.current                  // 꺼내기
//   boxRef.current = 새값           // 넣기
//
//              다시 렌더링하면    값을 바꾸면 화면이
//   일반 변수     초기화            안 바뀜
//   useRef        유지              안 바뀜
//   useState      유지              바뀜 (set 함수로 바꿀 때)
//   ※ "유지"는 렌더링 사이의 이야기. 새로고침(F5)하면 ref도 state도 사라진다.
//
// [코드 흐름]
//   ① Compare : 버튼 3개로 일반 변수 · ref · state의 차이 비교
//   ② Stopwatch : 시작 → setInterval 번호를 ref에 저장 → 정지 때 그 번호로 해제
//
// [바이브코딩 지시 예시]
//   지시      : "타이머 id는 화면에 안 보이니 useRef에 저장해 줘"
//   수정 지시 : "정지를 눌러도 타이머가 안 멈춰. interval id를 ref에 보관하는지 확인해 줘"
// =====================================================================
import { useEffect, useRef, useState } from 'react'

function Compare() {
  // [useState] 화면에 보이는 숫자. set 함수를 호출해야 새 값으로 다시 그려진다.
  const [stateCount, setStateCount] = useState(0) 
  // [useRef] 누른 횟수를 몰래 기억. 값이 바뀌어도 다시 그리지 않는다.
  const refCount = useRef(0) //일반변수에 ref를 붙이는 형태. 값을 꺼낼때는 변수명.currunt
  // 일반 변수 : 렌더링할 때마다 0부터 다시 만들어진다
  let varCount = 0
  // [useState] 안내 문구. 문구가 바뀌면 화면에 보여야 하므로 state.
  const [message, setMessage] = useState('')   // 리랜더링이 발생하는 이유. ref가 아닌, state라.

  return (
    <div className="box stack">
      <h3>① 일반 변수 vs useRef vs useState</h3>
      <div className="row">
        <button
          className="btn"
          onClick={() => {
            varCount += 1
            setMessage(`일반 변수 = ${varCount}`)
          }}
        >
          변수 +1
        </button>
        <button
          className="btn"
          onClick={() => {
            refCount.current += 1   
            setMessage(`ref.current = ${refCount.current} (화면은 그대로였지만 값은 기억하고 있다)`)
          }}
        >
          ref +1
        </button>
        <button className="btn primary" onClick={() => setStateCount(stateCount + 1)}>
          state +1 (리렌더링)
        </button>
      </div>
      <p>
        state: <b>{stateCount}</b>
      </p>
      <p className="hint">{message || '버튼을 눌러 보세요. 변수는 매번 1, ref는 계속 증가한다.'}</p>
    </div>
  )
}

function Stopwatch() {
  // [useState] 시작 시각. 지난 시간 계산에 쓰여 화면에 영향을 주므로 state.
  const [startTime, setStartTime] = useState(null)
  // [useState] 현재 시각. 계속 갱신해야 숫자가 움직이므로 state.
  const [now, setNow] = useState(null)
  // [useRef] setInterval이 준 번호 보관. 화면과 무관하지만 정지할 때까지 남아야 한다.
  const intervalRef = useRef(null)  //화면에 안보이지만 이걸 기억해야 스탑워치 저장.

  function handleStart() {
    // 이미 돌던 타이머를 먼저 끈다 (두 번 눌러도 타이머가 겹치지 않게)
    clearInterval(intervalRef.current)
    setStartTime(Date.now())
    setNow(Date.now())
    // setInterval(함수, 10) : 10밀리초 간격으로 반복 실행하고, 타이머 번호를 돌려준다
    intervalRef.current = setInterval(() => setNow(Date.now()), 10)
  }

  function handleStop() {  //스탑워치 정지하려면 id가 필요했다.
    clearInterval(intervalRef.current)
    intervalRef.current = null
  }

  //이게 stopwatch 적용시키는 문법. 
  // [useEffect] 화면에서 사라질 때만 타이머 끄기. []라서 한 번 등록하고, 돌려준 함수가 정리를 맡는다.
  useEffect(() => () => clearInterval(intervalRef.current), [])

  // 지난 시간은 두 state로 계산할 수 있으므로 state가 아니다 (toFixed(2) : 소수 둘째 자리)
  const seconds = startTime && now ? (now - startTime) / 1000 : 0

  return (
    <div className="box stack">
      <h3>② 스톱워치 — setInterval id를 useRef에 보관</h3>
      <p className="big-number">{seconds.toFixed(2)}초</p>
      <div className="row">
        <button className="btn primary" onClick={handleStart}>
          시작
        </button>
        <button className="btn" onClick={handleStop}>
          정지
        </button>
      </div>
      <p className="hint">
        id를 state에 두면 쓸데없는 리렌더링이, 일반 변수에 두면 다음 렌더링 때 잃어버린다 → ref가 정답
      </p>
    </div>
  )
}

export default function UseRefValue() {
  return (
    <div className="stack">
      <Compare />
      <Stopwatch />
    </div>
  )
}
