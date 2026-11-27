// 🪝 useWindowWidth : 지금 창 너비를 알려주는 Hook
// 🧒 쉬운 예 : 창문 크기가 바뀔 때마다 알려주는 알림 벨
// 문법 : const width = useWindowWidth()
import { useEffect, useState } from 'react'

export default function useWindowWidth() {
  // [useState] 현재 너비. 바뀌면 화면 문구도 바뀌어야 해서 state.
  const [width, setWidth] = useState(window.innerWidth)

  // [useEffect] window는 React 바깥이라 effect에서 등록. 처음 한 번 등록하고 사라질 때 해제.
  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth)
    }
    // resize 이벤트(창 크기 변경)가 생기면 handleResize 실행
    window.addEventListener('resize', handleResize)
    // cleanup : 같은 함수를 해제해야 남지 않는다
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return width
}
