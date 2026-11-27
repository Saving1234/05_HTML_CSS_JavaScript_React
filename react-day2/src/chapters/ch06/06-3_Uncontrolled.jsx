// =====================================================================
// 📘 06-3. 비제어 컴포넌트
//
// [개념 정리]
//   - 비제어 컴포넌트 : 입력값을 브라우저(DOM)가 보관하고, 필요할 때 읽는 방식
//   - defaultValue / defaultChecked : "처음 값"만 정한다 (value / checked와 다름)
//   - name 속성 : FormData로 값을 꺼낼 때의 이름표. 없으면 읽을 수 없다
//   - FormData  : form 안의 입력값을 한 번에 모아주는 브라우저 기본 객체
//
// [코드 흐름]
//   1) 처음 result는 null → "아직 제출 전" 표시
//   2) 입력 (state를 바꾸지 않으므로 다시 렌더링하지 않음)
//   3) [제출] → handleSubmit → 새로고침 막기 → FormData로 읽기 → setResult
//   4) 다시 렌더링 → 오른쪽에 읽은 값 표시
//
// [바이브코딩 지시 예시]
//   지시      : "입력마다 state를 쓰지 말고, 제출할 때 FormData로 읽어 줘"
//   수정 지시 : "제출한 값이 null로 나와. 각 입력에 name이 있는지, formData.get의 이름과
//                같은지 확인해 줘"

// 또 하나 지시 : "제출할 때만 값이 필요하니 FormData로 처리해 줘"
//"입력 중에 실시간 검사가 필요하니 제어 컴포넌트로 만들어 줘"
// =====================================================================
import { useState } from 'react'

/**
 * 
 * 비제어 컴포넌트 (formdata)
 * 입력값을 state에 넣지 않고 브라우저가 기억하게 두는 방식.
 * 제출할 때 한번에 읽음. -> 값이 제출할 때만 필요함.
 * submit 하게 되면 그때만 바꿔주겠다는 뜻.
 * 
 * 조절할 수 없기 때문에 비제어 컴포넌트.
 * 
 * 값만 제출하는건데,
 * 
 */

/**
 * 제어 컴포넌트(state) : 값을 리액트에 저장 -> 입력 때마다 읽기 -> 실시간 검사, 자종 가공, 연동 등...
 * 비제어 컴포넌트 : 값을 DOM에 저장 -> 필요할 때(submit)마다 읽기 -> 단순한 폼, 파일 업로드 등...
 */

export default function Uncontrolled() {
  // result : 제출했을 때 읽은 값. 처음에는 없으므로 null
  const [result, setResult] = useState(null)

  function handleSubmit(e) {
    // e.preventDefault() : 브라우저의 기본 동작을 취소한다. form의 기본 동작은 "전송 + 새로고침"
    e.preventDefault()  //기본동작 막기(새로고침)
    // e.currentTarget : 이 이벤트 핸들러가 붙은 요소 = <form>
    // new FormData(form) : name이 있는 입력들의 값을 모은다
    const formData = new FormData(e.currentTarget)
    // formData.get('이름') : 해당 name의 값을 꺼낸다
    setResult({
      title: formData.get('title'),
      category: formData.get('category'),
      // 체크박스는 체크되면 'on', 체크하지 않으면 값 자체가 없어 null → 비교해서 true/false로 만든다
      isPublic: formData.get('isPublic') === 'on',
    })
  }

  return (
    <div className="row" style={{ alignItems: 'flex-start' }}>
      {/* onSubmit : 버튼 클릭이나 Enter로 제출할 때 실행 */}
      <form className="box stack" style={{ flex: 1 }} onSubmit={handleSubmit}>
        <h3>게시글 작성 (state 없이)</h3>
        {/* defaultValue : 처음 값만 지정. 이후에는 사용자가 자유롭게 바꾼다 */}
        <input className="input" name="title" defaultValue="첫 번째 글" />
        <select className="input" name="category" defaultValue="study">
          <option value="free">자유</option>
          <option value="study">스터디</option>
          <option value="qna">질문</option>
        </select>
        <label className="row">
          <input type="checkbox" name="isPublic" defaultChecked /> 공개
        </label>
        {/* form 안의 button은 type을 안 쓰면 기본이 submit */}
        <button className="btn primary">제출</button>
        <p className="hint">입력하는 동안에는 리렌더링이 일어나지 않는다.</p>
      </form>

      <div className="box" style={{ flex: 1 }}>
        <h3>제출할 때 읽은 값</h3>
        {/*
          조건 ? A : B : result가 있으면 JSON으로, 없으면 안내 문구
          JSON.stringify(result, null, 2) : 객체를 들여쓰기 2칸의 JSON 문자열로 변환
        */}
        <div className="cmd">{result ? JSON.stringify(result, null, 2) : '아직 제출 전'}</div>
      </div>
    </div>
  )
}
