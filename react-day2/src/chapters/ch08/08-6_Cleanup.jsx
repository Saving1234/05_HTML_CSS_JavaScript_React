// =====================================================================
// 📘 08-6. Cleanup (정리 함수)
//
// [개념] effect에서 "켠 것"은 return 함수에서 "꺼야" 한다.
// 🧒 쉬운 예 : 방에 들어가며 불을 켰으면, 나갈 때 끄기. 안 끄면 불이 계속 켜져 있다.
//
// [문법]
//   useEffect(() => {
//     const id = setInterval(일, 1000)      // 켜기
//     return () => clearInterval(id)       // 끄기
//   }, [])
//   짝 : setInterval ↔ clearInterval, addEventListener ↔ removeEventListener
//   실행 시점 : 컴포넌트가 사라질 때, 그리고 effect를 다시 실행하기 직전
//
// [코드 흐름]
//   시계 버전 선택 → 켜면 나타남(mount) → 타이머 시작 → 끄면 사라짐(unmount)
//   → cleanup이 있으면 타이머 해제, 없으면 계속 남음 → 남은 개수를 화면에 표시
//
// [바이브코딩 지시 예시]
//   지시      : "타이머를 쓰는 useEffect에는 cleanup으로 clearInterval을 넣어 줘"
//   수정 지시 : "화면을 껐다 켤수록 타이머가 늘어나. cleanup이 빠졌는지 확인해 줘"
// =====================================================================
import { useEffect, useState } from 'react'
import EffectLog from '../../components/EffectLog'
import { logEffect } from '../../components/effectLogger'

// 컴포넌트 바깥의 값 : 실험용으로 돌고 있는 타이머 번호를 기록한다 (Set = 중복 없는 모음)
const runningTimers = new Set()
const leakedTimers = new Set()
let nextTimerNo = 1

function LeakyClock() {
  // [useState] 현재 시각. () => 로 넘기면 처음 한 번만 만든다 (지연 초기화).
  const [time, setTime] = useState(() => new Date())

  // [useEffect] 처음 나타날 때 타이머 시작. cleanup이 없어 사라져도 계속 돈다 (일부러 틀린 예).
  useEffect(() => {
    const no = nextTimerNo++
    const id = setInterval(() => setTime(new Date()), 1000)
    runningTimers.add(id)
    leakedTimers.add(id)
    logEffect(`✕ 타이머 #${no} 시작 — 정리 코드가 없다`)
  }, [])

  return <p className="big-number">{time.toLocaleTimeString()}</p>
}

function Clock() {
  // [useState] 현재 시각. 1초마다 set 해서 시계가 움직인다.
  const [time, setTime] = useState(() => new Date())

  // [useEffect] 나타날 때 타이머를 켜고, 돌려준 함수로 사라질 때 끈다.
  useEffect(() => {
    const no = nextTimerNo++
    const id = setInterval(() => setTime(new Date()), 1000)
    runningTimers.add(id)
    logEffect(`○ 타이머 #${no} 시작`)

    // 이 return 함수가 cleanup. React가 필요한 때에 대신 호출한다
    return () => {
      clearInterval(id)
      runningTimers.delete(id)
      logEffect(`○ 타이머 #${no} 정리 (cleanup)`)
    }
  }, [])

  return <p className="big-number">{time.toLocaleTimeString()}</p>
}

export default function Cleanup() {
  // [useState] 어떤 시계를 볼지 선택. 바뀌면 화면의 시계가 달라진다.
  const [mode, setMode] = useState('leaky')
  // [useState] 시계 켜짐 여부. false면 시계 컴포넌트가 화면에서 사라진다.
  const [isOn, setIsOn] = useState(true)
  // [useState] 돌고 있는 타이머 수. Set이 바뀌는 것은 React가 모르므로 state에 옮겨 담는다.
  const [runningCount, setRunningCount] = useState(0)

  // [useEffect] 0.3초마다 타이머 수 확인. 이 타이머도 cleanup으로 끈다.
  useEffect(() => {
    const id = setInterval(() => setRunningCount(runningTimers.size), 300)
    return () => clearInterval(id)
  }, [])

  const expected = isOn ? 1 : 0
  const leaked = runningCount - expected

  // 실험 뒤처리 : 남은 타이머를 하나씩 해제
  function handleForceClear() {
    for (const id of leakedTimers) {
      clearInterval(id)
      runningTimers.delete(id)
    }
    leakedTimers.clear()
    logEffect('🧹 남아 있던 타이머를 강제로 모두 정리 (새로고침한 것과 같은 효과)')
  }

  return (
    <div className="stack">
      <div className="box stack">
        <div className="row">
          <span>시계 버전:</span>
          <button className={`btn ${mode === 'leaky' ? 'primary' : ''}`} onClick={() => setMode('leaky')}>
            ✕ cleanup 없음
          </button>
          <button className={`btn ${mode === 'clean' ? 'primary' : ''}`} onClick={() => setMode('clean')}>
            ○ cleanup 있음
          </button>
        </div>

        <div className="row">
          <button className="btn" onClick={() => setIsOn(!isOn)}>
            {isOn ? '시계 끄기 (unmount)' : '시계 켜기 (mount)'}
          </button>
        </div>

        {/* key가 다르면 React는 다른 컴포넌트로 보고, 이전 것을 없앤 뒤 새로 만든다 */}
        {isOn ? (
          mode === 'leaky' ? <LeakyClock key="leaky" /> : <Clock key="clean" />
        ) : (
          <p className="hint">시계가 꺼져 있다 → 시계 컴포넌트가 화면에서 사라진 상태</p>
        )}

        <p style={{ fontSize: 20 }}>
          지금 돌고 있는 타이머: <b className={leaked > 0 ? 'bad' : 'good'}>{runningCount}개</b>
          {leaked > 0 && <span className="bad"> (그중 {leaked}개는 주인 없이 남은 타이머 = 메모리 누수)</span>}
        </p>
        <div>
          <button className="btn" onClick={handleForceClear} disabled={leakedTimers.size === 0}>
            남은 타이머 강제 정리
          </button>
        </div>
      </div>

      <EffectLog />

      <div className="note">
        <h3>이렇게 확인해 보자</h3>
        <ul>
          <li>✕ cleanup 없음 상태에서 [시계 끄기] → [시계 켜기]를 몇 번 반복한다 → 타이머 수가 계속 늘어난다</li>
          <li>시계를 꺼도 타이머 수가 0이 되지 않는다 → 화면에서 사라진 컴포넌트의 타이머가 계속 돈다</li>
          <li>[남은 타이머 강제 정리]를 누른 뒤 ○ cleanup 있음으로 바꿔 같은 실험 → 항상 켜면 1개, 끄면 0개</li>
          <li>남은 타이머는 다른 절로 이동해도 계속 돈다. 새로고침(F5)해야 사라진다 → 실제 앱이라면 계속 쌓인다</li>
        </ul>
      </div>
    </div>
  )
}
