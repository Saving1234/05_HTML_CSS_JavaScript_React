// =====================================================================
// 📘 07-3. 자식에서 부모 상태 변경하기
//
// [개념 정리]
//   - 자식은 부모의 state를 직접 바꿀 수 없다
//   - 부모가 "바꾸는 함수"를 props로 내려주고, 자식이 값을 담아 호출한다
//   - 관례 : props 이름은 on~ (onPick, onSubmit), 부모의 함수 이름은 handle~
//   - 부모만 알아야 하는 값은 부모에, 자식만 쓰는 값(입력 중인 글)은 자식에 둔다
//
// [코드 흐름]
//   ① 색 버튼 클릭 → onPick(color) → setBgColor → 부모 배경색 변경
//   ② 댓글 입력(자식의 text) → 제출 → handleSubmit → onSubmit(글)
//      → 부모의 handleAddComment → comments에 추가 → 목록 갱신
//
// [바이브코딩 지시 예시]
//   지시      : "자식 폼에서 등록하면 onSubmit props로 글을 넘겨 부모 목록에 추가해 줘"
//   수정 지시 : "등록을 눌러도 목록에 안 보여. 자식이 onSubmit을 호출하는지,
//                부모가 새 배열로 set 하는지 확인해 줘"
// =====================================================================
import { useState } from 'react'

// colors : 색 목록 / onPick : 색을 골랐을 때 부를 부모의 함수
function ColorPicker({ colors, onPick }) {
  return (
    <div className="row">
      {colors.map((color) => (
        <button
          key={color}
          className="btn"
          // 클릭하면 고른 색을 부모에게 전달
          onClick={() => onPick(color)}
          style={{ width: 36, height: 36, padding: 0, background: color }}
          // aria-label : 글자가 없는 버튼에 화면 낭독기가 읽을 이름을 붙인다
          aria-label={color}
        />
      ))}
    </div>
  )
}

function CommentForm({ onSubmit }) {
  // 입력 중인 글은 이 폼만 쓰므로 자식의 state
  const [text, setText] = useState('')

  function handleSubmit(e) {
    // e.preventDefault() : form 제출 시 브라우저의 새로고침을 막는다
    e.preventDefault()
    // 빈 값 · 공백만 있으면 종료
    if (!text.trim()) return
    // 부모가 준 함수에 앞뒤 공백을 뺀 글을 담아 호출
    onSubmit(text.trim())
    // 입력창 비우기
    setText('')
  }

  return (
    <form className="row" onSubmit={handleSubmit}>
      <input className="input" placeholder="댓글 입력" value={text} onChange={(e) => setText(e.target.value)} />
      <button className="btn primary">등록</button>
    </form>
  )
}

export default function ChildToParent() {
  // 배경색과 댓글 목록은 부모가 가진다
  const [bgColor, setBgColor] = useState('#ffffff')
  const [comments, setComments] = useState(['첫 댓글입니다!'])

  // 자식이 넘긴 text를 받아 새 배열로 추가 (불변성, 05-1)
  function handleAddComment(text) {
    setComments([...comments, text])
  }

  return (
    <div className="stack" style={{ background: bgColor, padding: 16, borderRadius: 12, transition: 'background 0.3s' }}>
      <div className="box">
        <h3>① 자식이 고른 색으로 부모 배경 바꾸기</h3>
        {/* set 함수를 그대로 넘길 수도 있다. onPick(color) = setBgColor(color) */}
        <ColorPicker colors={['#ffffff', '#e6f7ff', '#fff7e6', '#f6ffed', '#f9f0ff']} onPick={setBgColor} />
        <p className="hint" style={{ marginTop: 8 }}>부모 state: bgColor = {bgColor}</p>
      </div>

      <div className="box">
        <h3>② 자식 폼에서 부모 목록에 추가하기 ({comments.length}개)</h3>
        {/* onSubmit={handleAddComment} : 호출하지 않고 함수 자체를 전달 */}
        <CommentForm onSubmit={handleAddComment} />
        <ul style={{ marginBottom: 0 }}>
          {comments.map((comment, index) => (
            // key={index} : 여기서는 뒤에 추가만 해서 괜찮다. 삭제 · 정렬이 있으면 고유 id를 써야 한다
            <li key={index}>{comment}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
