// =====================================================================
// 📘 08-4. useEffect
//
// [개념] 화면을 그린 "뒤에" React 바깥의 것(탭 제목, 타이머, 서버, 저장소)을 맞춰 주는 Hook
// 🧒 쉬운 예 : "점수판이 바뀌면, 그다음에 교실 칠판에도 똑같이 적어 줘"
//
// [문법]
//   useEffect(() => {
//     // 화면을 그린 뒤 할 일
//     return () => { /* 정리할 일 (선택) */ }
//   }, [의존성])
//
// [의존성 배열]
//   [count] : 처음 + count가 바뀔 때
//   []      : 처음 나타날 때만
//   생략     : 렌더링할 때마다
//   (개발 중 StrictMode에서는 처음에 두 번 실행될 수 있다)
//
// [코드 흐름] 클릭 → setCount → 다시 렌더링(①) → 화면 반영 → effect 실행(②) → 탭 제목 변경
//
// [바이브코딩 지시 예시]
//   지시      : "count가 바뀔 때 브라우저 탭 제목도 바뀌게 useEffect를 써 줘"
//   수정 지시 : "값이 바뀌어도 제목이 그대로야. 의존성 배열에 count가 있는지 확인해 줘"
// =====================================================================
import { useEffect, useState } from 'react'
import EffectLog from '../../components/EffectLog'
import { logEffect } from '../../components/effectLogger'

export default function UseEffect() {
  // [useState] 클릭 횟수. 바뀌면 다시 렌더링되고, 그 뒤 effect가 새 값을 본다.
  const [count, setCount] = useState(0)

  console.log(`① 렌더링 (count = ${count})`)

  //화면을 그린 다음에, count가 지난번과 달라졌다면 함수를 실행해줘' 라는 표시.
  //의존성 배열에 들어가는 내용 :
  // [count]   : 해당 +count가 동작.
  // []      : 아무것도 안넣게되면, 처음 한번만 동작한다는 의미.
  // 아무것도 안넣는다면   -> 랜더링이 될 때마다 동작한다는 의미.
  // [useEffect] 탭 제목은 React 화면 바깥이라 effect에서 바꾼다. [count]라 count가 바뀔 때만 실행.
  useEffect(() => {
    logEffect(`② effect 실행: document.title = "클릭 ${count}회"`)
    document.title = `클릭 ${count}회`
  }, [count])

  return (
    <div className="stack">
      <div className="box stack">
        <h3>브라우저 탭 제목을 count와 동기화</h3>
        <p className="big-number">{count}</p>
        <div className="row">
          <button className="btn primary" onClick={() => setCount(count + 1)}>
            클릭
          </button>
          <span className="hint">👆 누르고 브라우저 탭 제목을 보세요</span>
        </div>
      </div>
      <EffectLog />
      <div className="note">
        <h3>effect에 들어갈 코드 vs 들어가면 안 될 코드</h3>
        <ul>
          <li>○ 렌더링 결과를 바깥 세계에 반영: 탭 제목, 타이머 시작, 이벤트 구독, 데이터 요청</li>
          <li>✕ 다른 state로 계산할 수 있는 값 만들기 → 그냥 계산한다 (08-7)</li>
          <li>✕ 버튼 클릭에 대한 반응 → 이벤트 핸들러에 쓴다 (08-7)</li>
        </ul>
      </div>
    </div>
  )
}
