// =====================================================================
// 📘 06-6. Form과 onSubmit
//
// [개념 정리]
//   - 제출 처리는 버튼의 onClick이 아니라 form의 onSubmit에 연결한다
//     → 버튼 클릭과 Enter 키를 한 곳에서 처리
//   - e.preventDefault() : 제출 때 생기는 새로고침을 막는다 (state 유지)
//   - form 안의 button    : 기본 type="submit". 제출이 아니면 type="button"
//
// [코드 흐름]
//   1) form(입력 중인 값), posts(등록된 글 목록) state 생성
//   2) 입력 → handleChange → form 갱신
//   3) 제출 → handleSubmit → 새로고침 막기 → 빈 제목 검사 → posts 맨 앞에 추가 → 입력 비우기
//   4) posts.map으로 목록 표시
//
// [바이브코딩 지시 예시]
//   지시      : "form의 onSubmit으로 처리해서 Enter로도 등록되게 해 줘"
//   수정 지시 : "등록하면 화면이 새로고침돼. handleSubmit에 e.preventDefault()를 넣어 줘"
//                "지우기 버튼을 눌렀는데 등록돼. type=\"button\"을 지정해 줘"
// =====================================================================
import { useState } from 'react'

export default function FormSubmit() {
  // form : 객체 하나로 제목과 내용 관리 / posts : 등록한 글 배열
  const [form, setForm] = useState({ title: '', content: '' })
  const [posts, setPosts] = useState([])

  function handleChange(e) {
    // name : 'title' 또는 'content'
    const { name, value } = e.target
    // 해당 키만 덮어쓴 새 객체 (06-4)
    setForm({ ...form, [name]: value })
  }

  function handleSubmit(e) {
    //form의 기본동작 때문에 submit 되었을 경우 해당 페이지를 새로고침한다.
    // 새로 고침하면...
    e.preventDefault()    //이걸 해놓아야 새로고침 되지 않고 유지. 새로고침 막음.
    // 제목이 비었거나 공백뿐이면 여기서 종료
    if (!form.title.trim()) return
    // 새 글 { id, title, content }를 맨 앞에 추가 → 최신 글이 위에 보인다
    // ...form : title과 content를 펼쳐 넣는다
    setPosts([{ id: Date.now(), ...form }, ...posts])
    // 등록 후 입력창 비우기
    setForm({ title: '', content: '' })
  }

  return (
    <div className="row" style={{ alignItems: 'flex-start' }}>
      {/* onSubmit : submit 버튼 클릭 또는 input에서 Enter를 누르면 실행 (textarea의 Enter는 줄바꿈) */}
      <form className="box stack" style={{ flex: 1 }} onSubmit={handleSubmit}>
        <h3>방명록 쓰기</h3>
        <input
          className="input"
          name="title"
          placeholder="제목 (Enter로도 제출)"
          value={form.title}
          onChange={handleChange}
        />
        <textarea
          className="input"
          name="content"
          rows={3}
          placeholder="내용"
          value={form.content}
          onChange={handleChange}
        />
        <div className="row">
          {/* type 생략 = submit */}
          <button className="btn primary">등록 (submit)</button>
          {/* type="button" : 눌러도 form을 제출하지 않는다 */}
          <button type="button" className="btn" onClick={() => setForm({ title: '', content: '' })}>
            지우기 (button)
          </button>
        </div>
      </form>

      <div className="box" style={{ flex: 1 }}>
        <h3>등록된 글 {posts.length}개</h3>
        {/* 조건 && 화면 : 글이 없을 때만 안내 문구 */}
        {posts.length === 0 && <p className="hint">아직 글이 없습니다.</p>}
        {/* map으로 글마다 화면 생성. key는 고유한 id */}
        {posts.map((post) => (
          <div key={post.id} style={{ borderTop: '1px solid var(--line)', padding: '8px 0' }}>
            <b>{post.title}</b>
            <p className="hint">{post.content}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
