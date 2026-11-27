// =====================================================================
// 📘 08-8. useReducer
//
// [개념] state를 바꾸는 방법을 reducer 함수 한곳에 모아 두는 Hook
// 🧒 쉬운 예 : 은행 창구. 나는 신청서(action)를 내고(dispatch),
//              직원(reducer)이 규칙대로 새 통장 내역(새 state)을 만들어 준다.
//
// [문법]
//   const [state, dispatch] = useReducer(reducer, 처음state)
//   dispatch({ type: '할 일 이름', 필요한값 })
//   function reducer(state, action) {
//     switch (action.type) {
//       case '이름': return 새state     // 기존 state는 직접 고치지 않는다
//       default: throw new Error('모르는 action')
//     }
//   }
//
// [코드 흐름] 버튼 → dispatch(action) → cartReducer 실행 → 새 state → 다시 렌더링
//
// [바이브코딩 지시 예시]
//   지시      : "장바구니는 useReducer로 만들고 add, decrease, remove, clear를 지원해 줘"
//   수정 지시 : "담기를 눌러도 화면이 안 바뀌어. reducer가 state를 직접 고치지 않고
//                새 객체를 return 하는지 확인해 줘"
// =====================================================================
import { useReducer } from 'react'

const products = [
  { id: 1, name: '키보드', price: 50000 },
  { id: 2, name: '마우스', price: 30000 },
  { id: 3, name: '모니터', price: 250000 },
]

const initialState = {
  items: [],
  lastAction: null,
}

// reducer : (지금 state, action) → 다음 state. 타이머 · 서버 요청 없이 계산만 한다
function cartReducer(state, action) {
  // switch : action.type 값에 맞는 case로 이동
  switch (action.type) {
    // add : 이미 담긴 상품이면 수량 +1 (map), 없으면 맨 뒤에 추가 (spread)
    case 'add': {
      const exists = state.items.find((item) => item.id === action.product.id)
      const items = exists
        ? state.items.map((item) =>
            item.id === action.product.id ? { ...item, qty: item.qty + 1 } : item,
          )
        : [...state.items, { ...action.product, qty: 1 }]
      return { items, lastAction: action }
    }
    // decrease : 수량 -1 한 뒤, 0개가 된 상품은 filter로 제거
    case 'decrease': {
      const items = state.items
        .map((item) => (item.id === action.id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0)
      return { items, lastAction: action }
    }
    // remove / clear : 해당 상품 제거 / 전부 비우기
    case 'remove':
      return { items: state.items.filter((item) => item.id !== action.id), lastAction: action }
    case 'clear':
      return { items: [], lastAction: action }
    // 오타 난 type을 바로 알아차리도록 에러를 낸다
    default:
      throw new Error(`알 수 없는 action: ${action.type}`)
  }
}

/**
 * UseReducer :
 * state를 바꾸는 방법이 여러가지일 때 로직이 복잡해지면 이걸 한 곳에 모으는 역할.
 * action
 * - 무슨 일이 일어났는지를 적은 객체.
 * - type : 일의 이름(문자열). reducer가 switch로 나누는 기준.
 * - 그 외 필드 : 처리를 하기 위해 필요한 데이터(payload) -> 사용자가 넣음.
 * dispatch
 * - useReducer가 돌려주는 함수. action을 reducer에게 전달하는 역할.
 * - 컴포넌트가 state를 직접 안바꾸고 dispatch를 부름.
 *  
 * dispatch -> reducer(현재 state, action)호출 -> action에서 반환되는 값으로 state 변경 -> 리렌더리.
 * 
 * reducer 규칙
 * 순수 함수 : 같은 입력이면 같은 결과.
 * state를 고치지 말고 새배열/새 객체를 반환.
 * 컴포넌트 밖에서 reducer를 재배열한다.
 * 
 */

export default function UseReducer() {
  // [useReducer] 장바구니는 바꾸는 방법이 여러 가지라, 규칙을 cartReducer 한곳에 모았다.
  const [state, dispatch] = useReducer(cartReducer, initialState)   //dispatch는 호출할 때 사용.

  // 합계는 계산할 수 있으므로 state가 아니다
  const total = state.items.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <div className="stack">
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div className="box" style={{ flex: 1 }}>
          <h3>상품</h3>
          {products.map((product) => (
            <div key={product.id} className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
              <span>
                {product.name} · {product.price.toLocaleString()}원
              </span>
              {/* dispatch : "무엇을 해 달라"는 action 객체를 보낸다. 방법은 reducer가 안다 */}
              <button className="btn" onClick={() => dispatch({ type: 'add', product })}>
                담기
              </button>
            </div>
          ))}
        </div>

        <div className="box" style={{ flex: 1 }}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <h3 style={{ margin: 0 }}>장바구니</h3>
            <button className="btn" onClick={() => dispatch({ type: 'clear' })} disabled={state.items.length === 0}>
              비우기
            </button>
          </div>
          {state.items.length === 0 && <p className="hint">비어 있습니다.</p>}
          {state.items.map((item) => (
            <div key={item.id} className="row" style={{ justifyContent: 'space-between', margin: '6px 0' }}>
              <span>
                {item.name} × {item.qty}
              </span>
              <span className="row">
                <button className="btn" onClick={() => dispatch({ type: 'decrease', id: item.id })}>
                  -
                </button>
                <button className="btn" onClick={() => dispatch({ type: 'add', product: item })}>
                  +
                </button>
                <button className="btn" onClick={() => dispatch({ type: 'remove', id: item.id })}>
                  삭제
                </button>
              </span>
            </div>
          ))}
          <p style={{ marginTop: 8 }}>
            합계 <b>{total.toLocaleString()}원</b>
          </p>
        </div>
      </div>

      <div className="box">
        <h3>마지막으로 dispatch된 action</h3>
        <div className="cmd">{state.lastAction ? JSON.stringify(state.lastAction) : '아직 없음'}</div>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th></th>
            <th>useState</th>
            <th>useReducer</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>어울리는 state</td>
            <td>단순한 값 (숫자, 문자열, 토글)</td>
            <td>여러 방식으로 바뀌는 객체·배열</td>
          </tr>
          <tr>
            <td>변경 로직 위치</td>
            <td>이벤트 핸들러 곳곳</td>
            <td>reducer 한곳</td>
          </tr>
          <tr>
            <td>디버깅</td>
            <td>어디서 바꿨는지 찾아야 함</td>
            <td>action을 보면 무슨 일이 있었는지 보인다</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
