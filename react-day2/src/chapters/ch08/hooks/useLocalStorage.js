// 🪝 useLocalStorage : 새로고침해도 남는 useState
// 🧒 쉬운 예 : 칠판에 쓰는 동시에 일기장에도 베껴 두기
// 문법 : const [값, set값] = useLocalStorage('저장 이름', 처음값)
import { useEffect, useState } from 'react'

export default function useLocalStorage(key, initialValue) {
  // [useState] 처음 한 번만 저장소를 읽는다. () => 로 넘겨 렌더링마다 읽지 않게 한다.
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved !== null ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  // [useEffect] 저장소는 React 바깥이라 effect에서 저장. key나 value가 바뀔 때만 실행.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    // 저장이 실패해도(용량 초과, 저장 차단 등) 앱이 멈추지 않게 아무것도 하지 않는다
    } catch {
    }
  }, [key, value])

  // useState와 같은 모양으로 돌려준다
  return [value, setValue]
}
