// =====================================================================
// 📘 07-1. 단방향 데이터 흐름
//
// [개념 정리]
//   - 단방향 데이터 흐름 : 데이터는 부모 → 자식 방향으로만 전달된다 (props)
//   - props : 부모가 자식에게 넘기는 값. 자식은 읽기만 하고 고치지 않는다
//   - state는 만든 컴포넌트가 가진다. 형제 컴포넌트는 그 값을 알 수 없다
//
// [코드 흐름]
//   1) OneWayFlow가 SearchBox와 ResultList를 나란히 배치
//   2) 입력 → SearchBox의 keyword만 변경 → SearchBox만 다시 렌더링
//   3) ResultList는 keyword를 받지 않으므로 목록이 그대로 (의도된 문제 상황)
//   4) 해결은 07-2 : state를 공통 부모로 끌어올리기
//
// [바이브코딩 지시 예시]
//   지시      : "검색창과 목록이 같은 검색어를 쓰도록 state를 공통 부모에 둬 줘"
//   수정 지시 : "검색어를 입력해도 목록이 안 걸러져. keyword state가 어디 있고
//                목록에 props로 전달되는지 확인해 줘"
// =====================================================================
import { useState } from 'react'

//훅이란??
// ↳ 위 질문의 답 : 훅(Hook)은 함수 컴포넌트에서 React 기능(state 등)을 쓰게 해 주는 함수.
//   이름이 use로 시작한다 (useState, useRef, useEffect ...).
//   컴포넌트(또는 다른 훅)의 맨 위에서만 호출하고, if나 반복문 안에서는 호출하지 않는다 (08-1)

const fruits = ['사과', '바나나', '포도', '복숭아', '파인애플', '바나나우유']

function SearchBox() {
  // keyword는 SearchBox "안"에 있어서 바깥에서는 읽을 수 없다
  const [keyword, setKeyword] = useState('')
  return (
    <div className="box" style={{ flex: 1 }}>
      <h3>SearchBox (keyword state 보유)</h3>
      {/* value + onChange : 제어 컴포넌트 (06-2) */}
      <input className="input" placeholder="과일 검색" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
      {/* keyword || '-' : 빈 문자열이면 '-'를 보여준다 */}
      <p className="hint">입력값: {keyword || '-'}</p>
    </div>
  )
}

// props를 받지 않으므로 항상 전체 과일을 보여준다
function ResultList() {
  return (
    <div className="box" style={{ flex: 1 }}>
      <h3>ResultList (keyword를 모름)</h3>
      <ul style={{ margin: 0 }}>
        {/* map : 과일마다 <li> 생성. 과일 이름이 겹치지 않아 key로 사용 */}
        {fruits.map((fruit) => (
          <li key={fruit}>{fruit}</li>
        ))}
      </ul>
    </div>
  )
}

export default function OneWayFlow() {
  return (
    <div className="stack">
      <div className="row" style={{ alignItems: 'stretch' }}>
        {/* 두 컴포넌트는 서로 "형제". 형제끼리 직접 값을 주고받는 통로는 없다 */}
        <SearchBox />
        <ResultList />
      </div>
      <div className="note">
        <h3>문제</h3>
        <ul>
          <li>검색어를 입력해도 오른쪽 목록이 걸러지지 않는다</li>
          <li>React에는 자식 → 부모, 형제 → 형제로 값을 "직접" 보내는 통로가 없다</li>
          <li>
            해결: 두 컴포넌트가 함께 쓰는 state를 <b>공통 부모로 끌어올린다</b> → 07-2
          </li>
        </ul>
      </div>
    </div>
  )
}
