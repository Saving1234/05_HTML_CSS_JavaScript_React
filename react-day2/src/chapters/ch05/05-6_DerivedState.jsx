// =====================================================================
// 📘 05-6. 파생 상태와 중복 상태
//
// [코드 흐름]
//   1) DerivedState(맨 아래)가 BadCart, GoodCart, SelectById를 화면에 배치
//   2) BadCart · GoodCart : 데이터와 함수를 만들고, 화면은 CartView에 props로 맡긴다
//   3) CartView의 +/- 클릭 → onAdd/onRemove → 부모의 함수 실행 → 다시 렌더링
//   4) SelectById : 선택한 id만 기억하고, 선택한 객체는 렌더링할 때 찾는다
//
// [바이브코딩 지시 예시]
//   지시      : "합계는 state로 두지 말고 렌더링 중에 reduce로 계산해 줘 (파생 상태)"
//                "선택한 객체 대신 selectedId만 state로 저장해 줘"
//   수정 지시 : "수량을 줄여도 합계가 안 맞아. total state를 없애고 cart에서 계산해 줘"
//                "제목을 수정해도 선택한 글 표시가 옛날 값이야. 중복 상태를 제거해 줘"
// =====================================================================
import { useState } from 'react'


/**
 * 파생 상태의 개념. 
 * 다른 state로 계산할 수 있는 값
 * 상태값을 만들어놓았다면 그것으로 계산할 수 있다. 예: 합계, 갯수, 필터링 목록 등으로.
 * 
 * 파생상태는 state를 따로 만들지 말고, 랜더링 할 때 계산하게끔 만들어야 한다. --> 상수처럼.
 */

const initialCart = [
  { id: 1, name: '노트북', price: 1200000, qty: 1 },
  { id: 2, name: '마우스', price: 30000, qty: 2 },
]

// ✕ 틀린 예 : cart로 계산할 수 있는 total을 따로 state로 둔다
//파생상태는 따로 관리한다.
function BadCart() {
  const [cart, setCart] = useState(initialCart)
  const [total, setTotal] = useState(1260000)  //파생상태.

  function handleAdd(id) {
    // find : 조건에 맞는 첫 항목 하나를 돌려준다
    const item = cart.find((c) => c.id === id)
    setCart(cart.map((c) => (c.id === id ? { ...c, qty: c.qty + 1 } : c)))
    // cart와 total을 "둘 다" 직접 맞춰줘야 한다
    setTotal(total + item.price)
  }

  // 🐞 의도된 버그 : cart만 바꾸고 setTotal을 빠뜨려 합계가 틀어진다
  // Math.max(수량 - 1, 0) : 수량이 0 아래로 내려가지 않게 한다
  function handleRemove(id) {
    setCart(cart.map((c) => (c.id === id ? { ...c, qty: Math.max(c.qty - 1, 0) } : c)))
  }

  // 자식에게 값(cart, total)과 함수(onAdd, onRemove)를 props로 전달
  return <CartView title="✕ total을 state로 관리" titleClass="bad" cart={cart} total={total} onAdd={handleAdd} onRemove={handleRemove} />
}

// ○ 맞는 예 : state는 cart 하나
function GoodCart() {  //토탈은 관리 안하지만 total을 계싼.
  const [cart, setCart] = useState(initialCart)

  // reduce((누적값, 현재항목) => 다음 누적값, 시작값) : 배열을 값 하나로 합친다
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)  //카트가 변경되면 컴포넌트를 다시 그리면서 계산도 다시함.
  //reduce. 배열의 함수. (누적값, 현재요소 )

  function handleAdd(id) {
    setCart(cart.map((c) => (c.id === id ? { ...c, qty: c.qty + 1 } : c)))
  }

  function handleRemove(id) {
    setCart(cart.map((c) => (c.id === id ? { ...c, qty: Math.max(c.qty - 1, 0) } : c)))
  }   //상품 제거. setTotal(total - item);이라고 해도 되지만  그러면 너무 파생이 너무 많아짐.

  return <CartView title="○ total은 계산" titleClass="good" cart={cart} total={total} onAdd={handleAdd} onRemove={handleRemove} />
}

// 화면만 담당하는 컴포넌트. { } 로 props를 꺼내 받는다(구조 분해)
function CartView({ title, titleClass, cart, total, onAdd, onRemove }) {
  return (
    <div className="box" style={{ flex: 1, minWidth: 280 }}>
      <h3 className={titleClass}>{title}</h3>
      {cart.map((item) => (
        <div key={item.id} className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
          <span>
            {item.name} × {item.qty}
          </span>
          <span className="row">
            {/* 자식은 state를 직접 바꾸지 않고, 부모가 준 함수에 id를 넘겨 호출한다 */}
            <button className="btn" onClick={() => onRemove(item.id)}>
              -
            </button>
            <button className="btn" onClick={() => onAdd(item.id)}>
              +
            </button>
          </span>
        </div>
      ))}
      <p style={{ marginTop: 8 }}>
        합계: <b>{total.toLocaleString()}원</b>
      </p>
    </div>
  )
}

/**
 * 상태 설계 체크리스트<div className="
 * 
 * 이 값은 시간이 지나며 바뀌는가? 안바뀌면 state가 아니다.
 * 부모에게서 props로 받는가? 그럼 state가 아니다. props로 전달받은 것을 내 컴포넌트에서 상태로 놓을 필요가 없다.
 * 다른state나 props로 계산할 수 있는가? state가 아니다.
 * 남은 것만 state로 만든다. 그리고 가장 적게 만들어야한다.
 * 
 */

// 중복 상태 피하기
function SelectById() {        //
  const [items, setItems] = useState([
    { id: 1, title: '첫 번째 글' },
    { id: 2, title: '두 번째 글' },
  ])
  const [selectedId, setSelectedId] = useState(1) //선택된 아이디. 어떤 아이디를 선택했는지 알아야하니, 계산하려고 하는건 아님. 다만, id만 담아야함. 객체형태로 썼다면, 객체된
  const selectedItem = items.find((item) => item.id === selectedId) // 사용자에게 보여줄 객체는 계산해서 보여줘야한다. state가 변경되었으르 때, item의 정보를 최신상태로 가져오도록.

  function handleRename(id) {
    setItems(items.map((item) => (item.id === id ? { ...item, title: item.title + ' (수정)' } : item)))
  }

  return (
    <div className="box">
      <h3>중복 상태 피하기 — selectedItem 대신 selectedId</h3>
      {items.map((item) => (
        <div key={item.id} className="row" style={{ marginBottom: 6 }}>
          {/* 선택된 버튼에만 primary 클래스를 붙인다 (백틱 문자열 + 삼항 연산자) */}
          <button className={`btn ${item.id === selectedId ? 'primary' : ''}`} onClick={() => setSelectedId(item.id)}>
            {item.title}
          </button>
          <button className="btn" onClick={() => handleRename(item.id)}>
            제목 수정
          </button>
        </div>
      ))}
      {/* selectedItem은 위에서 find로 찾은 값. 못 찾으면 undefined라 에러가 나므로, 삭제 기능을 추가할 때는 주의 */}
      <p>
        선택한 글: <b>{selectedItem.title}</b>
      </p>
      <p className="hint">
        선택한 "객체"를 state에 따로 복사해 두면, 제목을 수정해도 위 문구는 옛 제목으로 남는다.
      </p>
    </div>
  )
}

// 화면 조립 담당
export default function DerivedState() {
  return (
    <div className="stack">
      <p className="hint">양쪽에서 [-] 버튼을 눌러 보세요. 왼쪽 합계만 틀려진다.</p>
      <div className="row" style={{ alignItems: 'stretch' }}>
        <BadCart />
        <GoodCart />
      </div>
      <SelectById />
    </div>
  )
}
