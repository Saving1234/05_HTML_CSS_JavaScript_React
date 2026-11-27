// =====================================================================
// 📘 05-1. State의 불변성
//
// [코드 흐름]
//   1) Immutability(맨 아래)가 화면 전체를 만든다
//   2) MutateList(틀린 예)와 ImmutableList(맞는 예)를 나란히 보여준다
//   3) 버튼 클릭 → handleAdd 실행 → setItems 호출
//   4) React가 이전 state와 새 state를 비교 → 다르면 다시 렌더링(화면 갱신)
//
// [핵심] state는 직접 고치지 말고, 새 값을 만들어 set 함수에 넘긴다
//
// [바이브코딩 지시 예시]
//   지시      : "목록에 항목을 추가할 때 원본 배열은 두고 새 배열을 만들어 set 해 줘"
//   수정 지시 : "버튼을 눌러도 화면이 안 바뀌어. state를 직접 수정(push 등)하는 곳을
//                찾아서 불변성을 지키도록 고쳐 줘"
// =====================================================================
// useState : 컴포넌트가 기억해야 하는 값(state)을 만드는 React 훅
import { useState } from 'react'

// ✕ 틀린 예 : 원본 배열을 고친 뒤 같은 배열을 다시 set
function MutateList() {
  // [현재 값, 값을 바꾸는 함수] = useState(처음 값)
  const [items, setItems] = useState(['🍎'])

  function handleAdd() {
    // push : 원본 배열 끝에 추가한다. 배열 안의 내용만 늘고 주소는 그대로
    items.push('🍌') //기존 배열에 추가.
    // React는 Object.is(이전, 새 값)로 비교한다. 같은 주소라서 "안 바뀜"으로 보고 화면을 다시 그리지 않는다
    setItems(items)
    console.log('items 실제 내용:', items)
  }   

  /**값이 안바뀐다. 왜??? 
   * 
   * 지금 어디를 탐지하고 있을까?
   * object 이전값과 새 값을 비교. 
   * items.push.주소값을 넣는다. 그런데 add로 다른 값을 넣어봤자 동일한 주소값만 넣는 것이기에 바뀌지 않는다.
   */

  // return 아래는 JSX : 화면에 그릴 모양
  return (
    <div className="box" style={{ flex: 1 }}>
      <h3 className="bad">✕ push 후 같은 배열을 set</h3>
      {/* join(' ') : 배열을 공백으로 이어 붙인 문자열로 만든다. ['🍎','🍌'] → "🍎 🍌" */}
      <p style={{ fontSize: 28, minHeight: 44 }}>{items.join(' ')}</p>
      {/* onClick={handleAdd} : 함수를 "전달"한다. handleAdd()라고 쓰면 렌더링할 때 바로 실행돼 버린다 */}
      <button className="btn" onClick={handleAdd}>
        바나나 추가
      </button>
      <p className="hint">화면이 안 바뀐다. Console에는 배열이 길어지는 게 보인다.</p>
    </div>
  )
}



// ○ 맞는 예 : 새 배열을 만들어 set
function ImmutableList() {
  const [items, setItems] = useState(['🍎'])

  function handleAdd() {
    // ...items (spread) : 기존 배열의 항목을 펼쳐 놓는다. 바깥 [ ] 가 새 배열(새 주소)을 만든다
    setItems([...items, '🍌'])   
    //얘는 왜 바낄까? 스프레드 사용한다. -> 기존 배열을 스프레드해서 넣어주고, 뒤에 새로운 것 추가해서 배열을 만들어 줌.
    // 새 배열 즉, 새 주소로 만들어주기에 화면이 바뀜.
  }

  return (
    <div className="box" style={{ flex: 1 }}>
      <h3 className="good">○ 새 배열을 만들어 set</h3>
      <p style={{ fontSize: 28, minHeight: 44 }}>{items.join(' ')}</p>
      {/* //버튼이 클릭되면 넣는다. */}
      <button className="btn primary" onClick={handleAdd}> 
        바나나 추가
      </button>
      <p className="hint">[...items, &apos;🍌&apos;] → 기존 배열은 그대로, 새 배열 생성</p>
    </div>
  )
}

// export default : 다른 파일(lessons.js)에서 import 해서 쓸 수 있게 내보낸다
export default function Immutability() {
  const a = [1, 2]
  // b = a      : 복사가 아니라 같은 배열을 가리키는 이름이 하나 더 생김
  // c = [...a] : 내용을 복사한 새 배열 (얕은 복사: 안쪽 객체까지 복사하지는 않는다)
  const b = a
  const c = [...a]

  return (
    <div className="stack">
      <div className="row" style={{ alignItems: 'stretch' }}>
        <MutateList />
        <ImmutableList />
      </div>

      <div className="box">
        <h3>참조(주소) 비교 실험</h3>
        {/* Object.is(x, y) : 두 값이 같은지 비교. 배열·객체는 내용이 아니라 주소(참조)를 비교한다 */}
        {/* 백틱 문자열의 ${ } 자리에는 계산 결과가 들어간다 */}
        <div className="cmd">{`const a = [1, 2]
const b = a        // 같은 배열을 가리킨다
const c = [...a]   // 내용은 같지만 새 배열

Object.is(a, b)  →  ${Object.is(a, b)}
Object.is(a, c)  →  ${Object.is(a, c)}`}</div>
      </div>

      <div className="note">
        <h3>왜 불변성을 지킬까?</h3>
        <ul>
          <li>React가 변경을 빠르게 감지한다 (주소만 비교하면 끝)</li>
          <li>이전 상태가 보존된다 → 되돌리기(undo), 비교, 디버깅이 쉽다</li>
          <li>AI가 만든 코드에서 "화면이 안 바뀌는" 버그의 대표 원인이다 → 가장 먼저 의심할 곳</li>
        </ul>
      </div>
    </div>
  )
}
