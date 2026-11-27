// =====================================================================
// 📘 08-5. 의존성 배열
//
// [개념] 의존성 배열 = "이 값이 바뀌면 다시 해 줘"라고 적는 목록
// 🧒 쉬운 예
//   [없음]  : 숨 쉴 때마다 인사 (매번)
//   []      : 학교에 처음 도착했을 때 한 번 인사
//   [날씨]  : 날씨가 바뀔 때만 옷 갈아입기
//   [a, b]  : 둘 중 하나라도 바뀌면
//
// [문법]
//   useEffect(fn)          // 매 렌더링
//   useEffect(fn, [])      // 처음 한 번
//   useEffect(fn, [a, b])  // 처음 + a 또는 b가 바뀔 때
//   규칙 : effect 안에서 쓰는 props · state는 배열에 모두 적는다
//
// [코드 흐름] 버튼 → state 변경 → 부모와 Watcher 렌더링 → 조건에 맞는 effect만 실행 → 기록
//
// [바이브코딩 지시 예시]
//   수정 지시 : "effect가 매번 실행돼. 필요한 값만 의존성 배열에 넣어 줘"
//                "값이 옛날 것으로 보여. 의존성 배열에 빠진 값이 없는지 확인해 줘"
// =====================================================================
import { useEffect, useState } from 'react'
import EffectLog from '../../components/EffectLog'
import { logEffect } from '../../components/effectLogger'

function Watcher({ a, b }) {
  // [useEffect] 배열이 없다. "무엇이 바뀌었는지" 비교할 기준이 없어 렌더링마다 실행.
  useEffect(() => {
    logEffect('[없음]   매 렌더링마다 실행')
  })

  // [useEffect] 빈 배열. 바뀔 값이 없으므로 처음 나타날 때만 실행.
  useEffect(() => {
    logEffect('[ ]      처음 한 번만 실행')
  }, [])

  // [useEffect] React가 a의 이전 값과 새 값을 비교해, 달라졌을 때만 실행.
  useEffect(() => {
    logEffect(`[a]      a가 바뀜 → a = ${a}`)   //랜더링 될 때마다 a가 동작하니까 a가 실행.
  }, [a])

  // [useEffect] a, b 중 하나라도 달라지면 실행.
  useEffect(() => {
    logEffect(`[a, b]   a 또는 b가 바뀜 → a = ${a}, b = ${b}`)
  }, [a, b])

  // 화면에 그릴 것은 없고 effect만 관찰하는 컴포넌트
  return null
}

export default function Dependencies() {
  // [useState] a. 바뀌면 렌더링이 일어나 effect가 비교할 기회가 생긴다.
  const [a, setA] = useState(0)
  // [useState] b. [a, b] effect의 비교 대상이다.
  const [b, setB] = useState(0)
  // [useState] 어떤 effect의 목록에도 없는 값. 비교용 실험 대상이다.
  const [other, setOther] = useState(0)

  return (
    <div className="stack">
      <Watcher a={a} b={b} />
      <div className="box">
        <div className="row">
          {/* 밑은 state라고 해놓은 이유는? 화면에 리랜더링을 해야, useEffect가 동작하니까??? */}
          {/*
            ↓ 위 질문의 답 : 네, 맞습니다. set 함수 → 다시 렌더링 → 렌더링 뒤에 의존성을 비교해 effect 실행.
            일반 변수를 바꾸면 렌더링이 일어나지 않아 effect도 실행되지 않습니다.
          */}
          <button className="btn primary" onClick={() => setA(a + 1)}>  
            a + 1 (지금 {a})
          </button>
          <button className="btn primary" onClick={() => setB(b + 1)}>
            b + 1 (지금 {b})
          </button>
          <button className="btn" onClick={() => setOther(other + 1)}>
            상관없는 state + 1 (지금 {other})
          </button>
        </div>
        <p className="hint" style={{ marginTop: 8 }}>
          버튼마다 어떤 effect가 실행되는지 아래 기록으로 확인하세요. (처음 기록이 두 번씩인 것은 StrictMode 때문)
        </p>
      </div>
      <EffectLog />
      <table className="table">
        <thead>
          <tr>
            <th>버튼</th>
            <th>[없음]</th>
            <th>[ ]</th>
            <th>[a]</th>
            <th>[a, b]</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>a + 1</td>
            <td>○</td>
            <td>✕</td>
            <td>○</td>
            <td>○</td>
          </tr>
          <tr>
            <td>b + 1</td>
            <td>○</td>
            <td>✕</td>
            <td>✕</td>
            <td>○</td>
          </tr>
          <tr>
            <td>상관없는 state</td>
            <td>○</td>
            <td>✕</td>
            <td>✕</td>
            <td>✕</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
