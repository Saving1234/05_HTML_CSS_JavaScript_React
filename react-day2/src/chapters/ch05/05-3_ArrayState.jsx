// =====================================================================
// 📘 05-3. 배열 상태 추가 · 수정 · 삭제
//
// [코드 흐름]
//   1) products(상품 목록), name(입력값), lastCode(설명 문구) 세 state를 만든다
//   2) 추가 · 찜 · 할인 · 삭제 버튼 → 해당 handle 함수 실행
//   3) 새 배열을 만들어 setProducts → 다시 렌더링 → map으로 표를 다시 그림
//
// [패턴] 추가 → spread / 수정 → map / 삭제 → filter
//
// [바이브코딩 지시 예시]
//   지시      : "id가 일치하는 항목의 liked만 map으로 뒤집어 줘"
//                "삭제는 filter로, 해당 id를 제외한 새 배열을 만들어 줘"
//   수정 지시 : "한 항목을 눌렀는데 전부 바뀌어. id를 비교해서 해당 항목만 바꿔 줘"
//                "빈 입력(공백만 포함)은 추가되지 않게 해 줘"
// =====================================================================
import { useState } from 'react'

// 처음 목록. id는 각 항목을 구별하는 고유값
const initialProducts = [
  { id: 1, name: '키보드', price: 50000, liked: false },
  { id: 2, name: '마우스', price: 30000, liked: true },
  { id: 3, name: '모니터', price: 250000, liked: false },
]

export default function ArrayState() {
  const [products, setProducts] = useState(initialProducts)
  const [name, setName] = useState('')
  const [lastCode, setLastCode] = useState('// 버튼을 누르면 실행된 코드가 여기에 나온다')

  // 새 상품 객체를 만들어 돌려준다
  // Date.now() : 현재 시각(밀리초 숫자). 간단한 id로 사용
  // trim() : 문자열 앞뒤 공백 제거
  function createProduct() {  //이걸로 변경.
    return { id: Date.now(), name: name.trim(), price: 10000, liked: false }
  }

  function handleAddLast() {
    // 빈 값이면 여기서 함수 종료 (""는 거짓 → !"" 는 true)
    if (!name.trim()) return
    setProducts([...products, createProduct()])  //product 배열 꺼내와서 새 객체로 변경하겠다. 추가된게 뒤로.  product도 객체 배열이다보니, 주소값을 변경해야한다.
    // 입력창 비우기 (input의 value가 name이므로 화면도 비워진다)
    setName('')
    setLastCode('setProducts([...products, newProduct])  // 추가: 맨 뒤')
  }

  function handleAddFirst() {   
    if (!name.trim()) return
    setProducts([createProduct(), ...products])  //추가한 걸 앞(행들 중 맨 앞)에 놓는다. 추가된게 앞으로 온다.
    setName('')
    setLastCode('setProducts([newProduct, ...products])  // 추가: 맨 앞')
  }

  // 수정(한 항목) : map은 같은 길이의 새 배열을 만든다
  // id가 같으면 liked를 뒤집은 새 객체, 다르면 원래 객체 그대로
  // !값 : true ↔ false 뒤집기
  function handleToggleLike(id) {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, liked: !product.liked } : product,
      ),
    )
    setLastCode(`setProducts(products.map(p =>
  p.id === ${id} ? { ...p, liked: !p.liked } : p
))  // 수정: 한 항목`)
  }

  // 수정(모든 항목) : 0.9를 곱해 10% 할인, Math.round로 반올림
  // ({ ... }) : 화살표 함수에서 객체를 바로 돌려줄 때는 괄호로 감싼다
  function handleSale() {
    setProducts(products.map((product) => ({ ...product, price: Math.round(product.price * 0.9) })))
    setLastCode(`setProducts(products.map(p =>
  ({ ...p, price: p.price * 0.9 })
))  // 수정: 모든 항목`)
  }

  // 삭제(한 항목) : filter는 조건이 true인 항목만 남긴 새 배열을 만든다
  function handleDelete(id) {
    setProducts(products.filter((product) => product.id !== id))
    setLastCode(`setProducts(products.filter(p => p.id !== ${id}))  // 삭제: 한 항목`)
  }

  // 삭제(조건) : liked가 true인 상품만 남긴다
  function handleClearUnliked() {
    setProducts(products.filter((product) => product.liked))
    setLastCode('setProducts(products.filter(p => p.liked))  // 삭제: 조건에 맞는 것 모두')
  }

  function handleReset() {
    setProducts(initialProducts)
    setLastCode('setProducts(initialProducts)  // 원본을 한 번도 고치지 않았으니 되돌릴 수 있다')
  }

  return (
    <div className="stack">
      <div className="box stack">
        <div className="row">
          {/*
            참고 : e.preventDefault()
              이 파일은 <form>을 쓰지 않아서 필요 없다.
              이 입력창과 버튼을 <form onSubmit={함수}>로 감싸면, 제출할 때 브라우저가
              페이지를 새로고침해 state가 초기화된다. 그 기본 동작을 취소하는 것이 e.preventDefault()
              지시 예 : "Enter로도 추가되게 form onSubmit으로 바꾸고, 새로고침은 preventDefault로 막아 줘"
          */}
          {/* onChange : 글자를 칠 때마다 name state를 갱신 */}
          <input
            className="input"
            placeholder="상품 이름"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className="btn" onClick={handleAddFirst}>
            맨 앞에 추가
          </button>
          <button className="btn primary" onClick={handleAddLast}>
            맨 뒤에 추가
          </button>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>상품</th>
              <th>가격</th>
              <th>찜 (수정)</th>
              <th>삭제</th>
            </tr>
          </thead>
          <tbody>
            {/* map : 배열의 각 항목을 화면 요소(<tr>)로 바꾼다 */}
            {/* key : React가 항목을 구별하는 고유값. 배열 순번보다 id를 쓴다 */}
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                {/* toLocaleString() : 숫자에 지역 형식 적용. 50000 → "50,000" (한국어 환경 기준) */}
                <td>{product.price.toLocaleString()}원</td>
                <td>
                  {/* () => handleToggleLike(product.id) : 클릭했을 때 이 상품의 id를 넘겨 실행 */}
                  <button className="btn" onClick={() => handleToggleLike(product.id)}>
                    {product.liked ? '❤️' : '🤍'}
                  </button>
                </td>
                <td>
                  <button className="btn" onClick={() => handleDelete(product.id)}>
                    ×
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* 조건 && 화면 : 조건이 true일 때만 보여준다 */}
        {products.length === 0 && <p className="hint">상품이 없습니다.</p>}

        <div className="row">
          <button className="btn" onClick={handleSale}>
            전체 10% 할인 (모두 수정)
          </button>
          <button className="btn" onClick={handleClearUnliked}>
            찜 안 한 상품 모두 삭제
          </button>
          <button className="btn" onClick={handleReset}>
            처음으로
          </button>
        </div>
      </div>

      <div className="box">
        <h3>방금 실행된 코드</h3>
        <div className="cmd">{lastCode}</div>
      </div>

      {/* 정리표 : 원본을 바꾸는 메서드 대신 새 배열을 만드는 방법을 쓴다 */}
      <table className="table">
        <thead>
          <tr>
            <th>하고 싶은 일</th>
            <th>✕ 원본을 바꾸는 메서드</th>
            <th>○ 새 배열을 만드는 방법</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>추가</td>
            <td>push, unshift</td>
            <td>[...arr, item], [item, ...arr]</td>
          </tr>
          <tr>
            <td>수정</td>
            <td>arr[i] = x, arr[i].x = y, splice</td>
            <td>map</td>
          </tr>
          <tr>
            <td>삭제</td>
            <td>pop, shift, splice</td>
            <td>filter</td>
          </tr>
          <tr>
            <td>정렬</td>
            <td>sort, reverse</td>
            <td>[...arr].sort(), arr.toSorted()</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
