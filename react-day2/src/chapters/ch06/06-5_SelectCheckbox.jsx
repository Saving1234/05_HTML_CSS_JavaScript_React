// =====================================================================
// 📘 06-5. Select와 Checkbox
//
// [개념 정리]
//   종류            화면과 연결하는 속성        바뀐 값 읽기
//   select          value={state}              e.target.value
//   radio (하나)    checked={state === 값}     선택한 값
//   checkbox 1개    checked={true/false}       e.target.checked
//   checkbox 여러개 checked={배열.includes(값)} value와 checked로 배열 추가/삭제
//
// [코드 흐름]
//   1) city, size, toppings, agree 네 state를 만든다
//   2) 선택/체크 → onChange → 해당 state 갱신
//   3) agree가 true일 때만 [주문하기] 버튼 활성화
//   4) 오른쪽에 현재 state를 JSON으로 표시
//
// [바이브코딩 지시 예시]
//   지시      : "토핑은 여러 개 선택할 수 있게 배열 state로 관리해 줘"
//                "약관에 동의해야 주문 버튼이 활성화되게 해 줘"
//   수정 지시 : "라디오가 여러 개 동시에 선택돼. 같은 name과 checked 조건을 확인해 줘"
//                "체크박스 값이 'on'으로만 들어와. checked 또는 value 사용을 확인해 줘"
// =====================================================================
import { useState } from 'react'

// 선택지 목록은 바뀌지 않으므로 state가 아니라 상수
const SIZES = ['S', 'M', 'L']
const TOPPINGS = ['치즈', '베이컨', '올리브', '버섯']

export default function SelectCheckbox() {
  // 하나 선택 → 문자열 / 여러 개 선택 → 배열 / 예·아니오 → true·false
  const [city, setCity] = useState('seoul')
  const [size, setSize] = useState('M')
  const [toppings, setToppings] = useState(['치즈'])
  const [agree, setAgree] = useState(false)

  function handleToppingChange(e) {
    //checkbox.taget.checked.
    // value : 어떤 토핑인지 / checked : 지금 체크됐는지(true/false)
    const { value, checked } = e.target
    // 체크하면 배열에 추가, 해제하면 배열에서 제거
    if (checked) {
      setToppings([...toppings, value]) //배열에 넣는다. 필터를 왜 이용하는가?
    } else {
      // ↓ filter를 쓰는 이유 : filter는 원본을 고치지 않고 "조건이 true인 것만 남긴 새 배열"을 만든다.
      //   t !== value → 해제한 토핑이 아닌 것만 남긴다 = 그 토핑만 빠진다
      //   (splice는 원본을 고쳐서 state에는 쓰지 않는다)
      setToppings(toppings.filter((t) => t !== value)) // t (배열)에서 빼겠다.
    }
  }

  return (
    <div className="row" style={{ alignItems: 'flex-start' }}>
      <div className="box stack" style={{ flex: 1 }}>
        <label className="row">
          <b style={{ width: 70 }}>배송 지역</b>
          {/* select는 <option>이 아니라 <select>에 value를 준다. 선택한 option의 value가 저장된다 */}
          <select className="input" value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="seoul">서울</option>
            <option value="busan">부산</option>
            <option value="jeju">제주 (+3,000원)</option>
          </select>
        </label>

        <div className="row">
          <b style={{ width: 70 }}>사이즈</b>
          {SIZES.map((s) => (
            <label key={s} className="row" style={{ gap: 4 }}>
              {/* 같은 name의 radio는 한 묶음 → 하나만 선택된다 */}
              <input
                type="radio"
                name="size"
                value={s}
                // 현재 size와 같은 radio만 선택 표시
                checked={size === s}
                onChange={() => setSize(s)}
              />
              {s}
            </label>
          ))}
        </div>

        <div className="row">
          <b style={{ width: 70 }}>토핑</b>
          {TOPPINGS.map((t) => (
            <label key={t} className="row" style={{ gap: 4 }}>
              <input
                type="checkbox"
                value={t}
                // includes : 배열에 값이 있으면 true
                checked={toppings.includes(t)}
                onChange={handleToppingChange}
              />
              {t}
            </label>
          ))}
        </div>

        <label className="row">
          {/* checkbox는 value가 아니라 e.target.checked를 읽는다 */}
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          주문 내용을 확인했습니다 (필수)
        </label>

        {/* !agree : 동의하지 않았으면 disabled(비활성) */}
        <button className="btn primary" disabled={!agree}>
          주문하기
        </button>
      </div>

      <div className="box" style={{ flex: 1 }}>
        <h3>state</h3>
        {/*
          { city, size, toppings, agree } : { city: city, ... }의 줄임 표현
          JSON.stringify(객체, null, 2) : 객체를 JSON 문자열로 변환 (null = 전부 포함, 2 = 들여쓰기 칸 수)
        */}
        <div className="cmd">{JSON.stringify({ city, size, toppings, agree }, null, 2)}</div>
      </div>
    </div>
  )
}
