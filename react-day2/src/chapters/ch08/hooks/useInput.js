// 🪝 useInput : 입력창의 값 + 변경 + 초기화를 한 묶음으로
// 🧒 쉬운 예 : 연필, 지우개, 종이가 든 필통 하나
// 문법 : const name = useInput('') → <input {...name.bind} /> , name.value, name.reset()
import { useState } from 'react'

export default function useInput(initialValue = '') {
  // [useState] 입력값 보관. 호출할 때마다 별도의 state가 생긴다.
  const [value, setValue] = useState(initialValue)

  function handleChange(e) {
    setValue(e.target.value)
  }

  function reset() {
    setValue(initialValue)
  }

  return {
    value,
    setValue,
    reset,
    bind: { value, onChange: handleChange },
  }
}


// ※ 아래 학습 메모 보충
//   - useRef 값은 "다시 렌더링"해도 유지되지만, "새로고침(F5)"하면 사라진다.
//     새로고침 뒤에도 남기려면 localStorage를 쓴다 (08-10).
//   - ref는 "바뀌면 안 되는 값"이 아니라, 바뀔 수 있지만 "화면을 다시 그릴 필요가 없는 값"에 쓴다.
/**
 * USE REF : 새로 고침하면 화면이 다시 그려져도 useRef 등록하면 유지.
 * -> 컴포넌트가 생기고 사라져ㄷ, 다시그리게 되도 사라지지 않는 공간.
 * -> state와는 다름. state은 값이 변경되면 화면이 다시 그려졌지만, useRef는 화면을 다시 그리지 않는다.
 * 
 * 일반 변수 : 리랜더링하면 초기화     / 값을 바꾸면 화면 변화 x
 * useRef : 리랜더링하면 유지.         /   값을 바꾸면 화면 변화 x 타이머의 id, 이전 값, 외부 객체를 보관할 때 등. 값이 바뀌면 안되는 것들 관련하여 사용.
 * use State : 리랜더링하면 값을 유지.   / 값을 바꾸면 화면 변화 o
 * 
 * useEffect : 외부 시스템과 동기화(타이머, 이벤트, 저장소)
 * -> 컴포넌트를 reactd 바깥의 시스템과 동기화하는 훅.
 * -> 브라우저 탭, 제목, 타이머, window 이벤트, localstroge, 서버 등등.
 * 
 * 
 * 리액트는 훅에 규칙을 정해놨다.
 * 커스텀 훅.
 * 
 * -- 여러 컴포넌트에서 같은 hook 조합 + 같은 로직이 반복되면 함수로 뽑아내서 사용.
 * use+훅 이름 등.
 * 
 * 
 * 문법 :
 * useEffect(()=> {
 *     //특정 잡업 : 화면이 그려진 뒤에 실행할 코드.
 * return () => {...}  정리할 코드.
 * }, [의존성]) 배열 형태로 의존성 주입.
 * 
 * 화면이 그려진 이후에 동작. 
 * 
 * 
 * useReducer : 다양한 state를 한 곳에 모아놓고 싶을 때. 복잡한 state 변경을 한곳에 모아둠.
 * action, dispatch가 있다.
 */