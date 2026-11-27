// =====================================================================
// 📘 07-2. Lifting State Up (state 끌어올리기)
//
// [개념 정리]
//   - 여러 컴포넌트가 같은 값을 써야 하면, state를 "가장 가까운 공통 부모"로 옮긴다
//   - 내려보내기 : 값은 props로          예) keyword={keyword}
//   - 올려보내기 : 함수를 props로 내려주고 자식이 호출   예) onKeywordChange={setKeyword}
//   - 계산할 수 있는 값은 state로 만들지 않는다 (05-6)
//
// [코드 흐름] ① 과일 검색
//   입력 → onKeywordChange(값) → 부모의 setKeyword → 부모와 자식들 다시 렌더링
//   → ResultList가 새 keyword로 filter / 버튼 클릭 → onSelect → SelectedInfo에 표시
//
// [코드 흐름] ② 환율 계산기
//   한쪽 입력 → money {입력값, 통화} 저장 → 반대쪽 금액은 계산 → 두 입력창에 표시
//
// [바이브코딩 지시 예시]
//   지시      : "두 컴포넌트가 같이 쓰는 값은 부모로 끌어올리고 props로 내려 줘"
//                "원화와 달러를 각각 state로 두지 말고, 하나만 저장하고 나머지는 계산해 줘"
//   수정 지시 : "자식에서 입력해도 부모 값이 안 바뀌어. 부모가 set 함수를 props로
//                전달했는지, 자식이 그 이름으로 호출하는지 확인해 줘"
// =====================================================================
import { useState } from 'react'

const fruits = ['사과', '바나나', '포도', '복숭아', '파인애플', '바나나우유']

/**
 * 
 * 형제 컴포넌트에서 이벤트가 들어오니까 변경
 * 부모가 상태값을 만들고 자식한테 넘겨주자
 *  부모인 fruitSearch가 상태값이 바뀌면 자식의 상태값도 바뀜
 * 부모는 자식들에게 상태값을 전달.
 * 
 * 리액트에서는 데이터가 부모 -> 자식으로 흐름. 
 * props를 이용해 상태값을 전달함으로써 형제관게의 컴포넌트에서 이벤트를 줄 수 있다.
 */

// { keyword, onKeywordChange } : 부모가 준 props를 꺼내 받는다
function SearchBox({ keyword, onKeywordChange }) {
  return (
    <div className="box">
      <h3>SearchBox</h3>
      <input
        className="input"
        placeholder="과일 검색"
        value={keyword}
        // 자식은 state를 직접 갖지 않고, 입력한 값을 부모 함수에 "알려준다"
        onChange={(e) => onKeywordChange(e.target.value)}
      />
    </div>
  )
}

function ResultList({ keyword, selected, onSelect }) {
  // filter + includes : keyword가 들어 있는 과일만 남긴다. 빈 문자열이면 전부 통과
  // results는 계산할 수 있으므로 state가 아니다
  const results = fruits.filter((fruit) => fruit.includes(keyword))
  return (
    <div className="box" style={{ flex: 1 }}>
      <h3>ResultList ({results.length}개)</h3>
      <div className="row">
        {results.map((fruit) => (
          <button
            key={fruit}
            // 선택한 과일 버튼만 primary 스타일
            className={`btn ${fruit === selected ? 'primary' : ''}`}
            // () => onSelect(fruit) : 클릭했을 때 이 과일 이름을 부모에게 전달
            onClick={() => onSelect(fruit)}
          >
            {fruit}
          </button>
        ))}
      </div>
    </div>
  )
}

function SelectedInfo({ selected }) {
  return (
    <div className="box" style={{ flex: 1 }}>
      <h3>SelectedInfo</h3>
      {/* selected가 빈 문자열이면 거짓 → 안내 문구 */}
      <p>{selected ? `🛒 "${selected}"을(를) 골랐습니다.` : '아직 고르지 않았습니다.'}</p>
    </div>
  )
}

function FruitSearch() {
  // 공통 부모가 state를 가진다
  const [keyword, setKeyword] = useState('')
  const [selected, setSelected] = useState('')

  return ( // 상태값 전달.
    <div className="stack">
      {/* setKeyword를 onKeywordChange라는 이름의 props로 전달 */}
      <SearchBox keyword={keyword} onKeywordChange={setKeyword} />
      <div className="row" style={{ alignItems: 'stretch' }}>
        <ResultList keyword={keyword} selected={selected} onSelect={setSelected} />
        <SelectedInfo selected={selected} />
      </div>
      <p className="hint">세 형제가 부모의 state 하나를 통해 서로 연결된다. (07-1과 비교해 보자)</p>
    </div>
  )
}

// 환율 (바뀌지 않으므로 상수)
const RATE = 1400

// 원 → 달러. 빈 입력은 빈 값으로. * 100 → 반올림 → / 100 : 소수 둘째 자리까지
function toDollar(won) {
  if (won === '') return ''
  return String(Math.round((Number(won) / RATE) * 100) / 100)
}

// 달러 → 원. 반올림해서 정수로. String : 입력창에 넣을 문자열로 변환
function toWon(dollar) {
  if (dollar === '') return ''
  return String(Math.round(Number(dollar) * RATE))
}

// 재사용 컴포넌트 : 원화와 달러가 같은 틀을 쓰고 props만 다르다
function MoneyInput({ label, unit, value, onChange }) {
  return (
    <label className="box stack" style={{ flex: 1 }}>
      <b>{label}</b>
      <div className="row">
        <input
          className="input"
          type="number"
          value={value}
          // 이벤트 객체가 아니라 "입력값"만 부모에게 넘긴다
          onChange={(e) => onChange(e.target.value)}
          style={{ flex: 1 }}
        />
        <span>{unit}</span>
      </div>
    </label>
  )
}

function ExchangeCalculator() {
  // 마지막으로 입력한 금액과 그 통화만 저장
  const [money, setMoney] = useState({ amount: '14000', currency: 'won' })

  // 입력한 쪽은 그대로, 반대쪽은 환산해서 보여준다 (파생 값)
  const won = money.currency === 'won' ? money.amount : toWon(money.amount)
  const dollar = money.currency === 'dollar' ? money.amount : toDollar(money.amount)

  function handleWonChange(value) {
    setMoney({ amount: value, currency: 'won' })
  }

  function handleDollarChange(value) {
    setMoney({ amount: value, currency: 'dollar' })
  }

  return (
    <div className="stack">
      <div className="row" style={{ alignItems: 'stretch' }}>
        <MoneyInput label="🇰🇷 원화" unit="원" value={won} onChange={handleWonChange} />
        <MoneyInput label="🇺🇸 달러" unit="$" value={dollar} onChange={handleDollarChange} />
      </div>
      {/*
        JSON.stringify(money) : 객체를 문자열로 바꿔 화면에 출력.
        객체를 문자열 안에 ${money}로 바로 넣으면 [object Object]로 나온다
      */}
      <div className="cmd">{`ExchangeCalculator   state: money = ${JSON.stringify(money)}
├── MoneyInput(원화)  props: value = won,    onChange = handleWonChange
└── MoneyInput(달러)  props: value = dollar, onChange = handleDollarChange`}</div>
      <p className="hint">어느 쪽에 입력해도 다른 쪽이 바로 바뀐다. 1달러 = {RATE.toLocaleString()}원</p>
    </div>
  )
}

export default function LiftingStateUp() {
  return (
    <div className="stack">
      <h3>① 과일 검색 — 07-1의 문제를 고친 버전 (쓰는 형제 · 읽는 형제)</h3>
      <FruitSearch />
      <h3 style={{ marginTop: 16 }}>② 환율 계산기 — 두 형제가 서로 값을 바꾼다</h3>
      <ExchangeCalculator />
    </div>
  )
}
