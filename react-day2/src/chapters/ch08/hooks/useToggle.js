// 🪝 useToggle : true ↔ false 스위치
// 🧒 쉬운 예 : 전등 스위치. 누를 때마다 켜짐 ↔ 꺼짐
// 문법 : const [값, 뒤집기, set값] = useToggle(처음값)
import { useState } from 'react'

export default function useToggle(initialValue = false) {
  // [useState] 스위치 상태 기억. 바뀌면 이 Hook을 쓰는 컴포넌트가 다시 그려진다.
  const [value, setValue] = useState(initialValue)

  function toggle() {
    // prev => !prev : React가 최신 값을 넣어 주므로 연속 호출에도 안전 (함수형 업데이트)
    setValue((prev) => !prev)
  }

  return [value, toggle, setValue]
}
