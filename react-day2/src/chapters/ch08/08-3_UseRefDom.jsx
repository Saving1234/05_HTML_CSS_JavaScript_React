// =====================================================================
// 📘 08-3. useRef와 DOM 접근
//
// [개념] ref를 태그에 붙이면 실제 화면 요소(DOM)를 손에 쥘 수 있다.
// 🧒 쉬운 예 : 물건에 "이름표"를 붙여 두고, 나중에 "이름표 붙은 거 가져와!" 하기
//
// [문법]
//   const inputRef = useRef(null)    // 1) 빈 상자 만들기
//   <input ref={inputRef} />         // 2) 태그에 붙이기
//   inputRef.current.focus()         // 3) 이벤트에서 사용 (화면에 나타난 뒤에)
//
// [자주 쓰는 DOM 기능]
//   focus() 커서 옮기기 / select() 글자 전체 선택
//   scrollIntoView() 그 요소가 보이게 스크롤 / scrollTo() 위치로 스크롤
//
// [코드 흐름] 검색 제출 → 기록 추가 → 입력창에 다시 커서 / 버튼으로 목록 위·아래 이동
//
// [바이브코딩 지시 예시]
//   지시      : "등록한 뒤 입력창에 다시 포커스되게 useRef를 써 줘"
//   수정 지시 : "inputRef.current가 null이라는 에러가 나. 태그에 ref가 연결됐는지 확인해 줘"
// =====================================================================
import { useRef, useState } from 'react'

//ref는 돔에 접근할 때도 사용할 수 있다.
//스크롤 이동, 텍스트 선택, 동영상 재생 등, 돔을 가져와야 함? 이때 ref를 이용해서 dom 요소를 가지고 옴.

export default function UseRefDom() {
  // [useRef] 검색 입력창을 가리킨다. 커서 이동은 React 화면 값이 아니라 DOM 기능이 필요하다.
  const inputRef = useRef(null)
  // [useRef] 목록(ul)을 가리킨다. 스크롤을 직접 움직이기 위해 요소가 필요하다.
  const listRef = useRef(null)
  // [useRef] 첫 번째 항목을 가리킨다. "맨 위로"의 도착 지점이다.
  const firstRef = useRef(null)

  // [useState] 검색어. 입력창에 보이는 값이라 state.
  const [keyword, setKeyword] = useState('')
  // [useState] 검색 기록. 화면에 목록으로 보여야 해서 state.
  const [history, setHistory] = useState([])

  function handleSearch(e) {
    e.preventDefault()
    if (!keyword.trim()) {
      // .current에 실제 input 요소가 들어 있다
      inputRef.current.focus()
      return
    }
    setHistory([keyword, ...history])
    setKeyword('')
    inputRef.current.focus()
  }

  return (
    <div className="stack">
      <form className="box stack" onSubmit={handleSearch}>
        <h3>① 포커스 제어</h3>
        <div className="row">
          <input
            ref={inputRef}  // 이 input 태그에 랜더링이 되면 inputRef.current에 요소를 넣어줘' 라는 표시.
            className="input"
            placeholder="검색어"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button className="btn primary">검색</button>
          {/* focus : 브라우저 dom api = 커서를 입력창으로 옮긴다. */}
          <button type="button" className="btn" onClick={() => inputRef.current.focus()}> 
            입력창 포커스
          </button>
          <button type="button" className="btn" onClick={() => inputRef.current.select()}>
            전체 선택
          </button>
        </div>
        <p className="hint">최근 검색: {history.join(', ') || '-'}</p>
      </form>

      <div className="box stack">
        <h3>② 스크롤 이동</h3>
        {/* 목표 요소를 잡고 그 요소가 보이도록 스크롤. 어떻게? 어떤게? */}
        <div className="row">
          {/*
            ↓ 아래 "어떻게? 어떤게?"의 답
            어떤 요소 : ref를 붙인 첫 번째 <li>(firstRef), 목록 <ul>(listRef)
            어떻게    : scrollIntoView = "이 요소가 보이게", scrollTo = "이 위치로"
            scrollHeight : 목록 내용 전체의 높이 → 그 위치로 가면 맨 아래
          */}
          <button className="btn" onClick={() => firstRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' })}>
            맨 위로
            {/* scrollHeight : ... */}
          </button>
          <button
            className="btn"
            onClick={() => listRef.current.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })}
          >
            맨 아래로
          </button>
        </div>
        <ul
          // ref={listRef} : 화면에 나타나면 React가 listRef.current에 이 <ul>을 넣는다
          ref={listRef}
          style={{ height: 160, overflowY: 'auto', margin: 0, border: '1px solid var(--line)', borderRadius: 8 }}
        >
          {/* Array.from({ length: 30 }, 함수) : 항목 30개짜리 배열 만들기 */}
          {Array.from({ length: 30 }, (_, i) => (
            <li key={i} ref={i === 0 ? firstRef : undefined} style={{ padding: '2px 0' }}>
              메시지 {i + 1}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
