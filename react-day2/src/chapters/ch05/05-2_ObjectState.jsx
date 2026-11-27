// =====================================================================
// 📘 05-2. 객체 상태 업데이트
//
// [코드 흐름]
//   1) initialUser(처음 값)를 user state에 넣는다
//   2) 입력 · 버튼 클릭 → 각 handle 함수 실행
//   3) 기존 객체를 펼치고(...user) 바꿀 값만 덮어쓴 "새 객체"를 setUser에 전달
//   4) 다시 렌더링 → 왼쪽 문장과 오른쪽 JSON 표시가 함께 갱신
//
// [바이브코딩 지시 예시]
//   지시      : "user 객체에서 age만 바꾸고 나머지 속성은 유지해 줘 (spread 사용)"
//   수정 지시 : "이름을 바꾸면 나이와 주소가 사라져. setUser에서 기존 객체를
//                ...user로 복사하도록 고쳐 줘"
//   중첩 객체 : "address.city를 바꿀 때 address도 새 객체로 만들어 줘"
// =====================================================================
import { useState } from 'react'

// 컴포넌트 바깥의 상수 : 렌더링마다 다시 만들지 않고, [처음으로] 버튼에서 재사용
const initialUser = {
  name: '김리액트',
  age: 27,
  address: {
    city: '서울',
    zip: '04524',
  },
}
//객체의 프로퍼티가 변경되었을 때 화면을 리랜더링 하려면,
// 기존 객체의 내용을 꺼내서 새로운 객체를 만들어 set으로 변경해주어야 한다. -> 주소값을 변경해줘야한다.

export default function ObjectState() {
  const [user, setUser] = useState(initialUser)   // initialUser를 초기값(기본값)으로 넣음.

  // 나이 +1 : ...user 뒤에 적은 age가 기존 age를 덮어쓴다 (순서가 중요)
  function handleBirthday() {
    setUser({ ...user, age: user.age + 1 })  //스프레드로 가지고 와서 꺼낸 후, 새 객체를 변경. +1.
  }

  // e : 이벤트 객체. e.target은 이벤트가 난 입력창, e.target.value는 입력창의 현재 글자
  function handleNameChange(e) {
    setUser({ ...user, name: e.target.value })
  }

  // 중첩 객체 : 바깥(user)과 안쪽(address)을 각각 펼쳐서 새로 만든다
  // ?. (옵셔널 체이닝) : address가 없어도 에러 대신 undefined를 돌려준다
  // 조건 ? A : B (삼항 연산자) : 서울이면 부산, 아니면 서울
  function handleMove() {
    setUser({
      ...user,
      address: { ...user.address, city: user.address?.city === '서울' ? '부산' : '서울' },  //중첩객체라면, 안에 있는 내용도 다 바꿔줘야함. //기존값을 변경하게 되면 리랜더링이 안알어남.
    })
  }

  // ✕ 일부러 틀린 예 : set 함수는 객체를 합쳐주지 않고 "통째로 교체"한다 → age, address가 사라진다
  // (이 상태에서 나이 +1을 누르면 undefined + 1 = NaN 이 된다)
  function handleWrong() {
    setUser({ name: '이름만 남음' })
  }

  return (
    <div className="row" style={{ alignItems: 'flex-start' }}>
      <div className="box stack" style={{ flex: 1 }}>
        <h3>user 객체 바꾸기</h3>
        <label className="row">
          이름
          {/* value={user.name} + onChange : 입력창의 값을 state가 관리한다 (제어 컴포넌트, 06-2) */}
          <input className="input" value={user.name} onChange={handleNameChange} />
        </label>
        <div className="row">
          <button className="btn" onClick={handleBirthday}>
            🎂 나이 +1
          </button>
          <button className="btn" onClick={handleMove}>
            🚚 이사 (중첩 객체)
          </button>
          <button className="btn" onClick={handleWrong}>
            ✕ 잘못된 업데이트
          </button>
          {/* () => setUser(initialUser) : 인자를 넘겨야 할 때는 화살표 함수로 감싼다 */}
          <button className="btn" onClick={() => setUser(initialUser)}>
            처음으로
          </button>
        </div>
        {/* ?? (널 병합) : 왼쪽이 null 또는 undefined일 때만 '?'를 보여준다. 0이나 ''는 그대로 보여준다 */}
        <p>
          {user.name} · {user.age ?? '?'}세 · {user.address?.city ?? '?'}
        </p>
      </div>

      <div className="box" style={{ flex: 1 }}>
        <h3>현재 state</h3>
        {/*
          JSON.stringify(값, replacer, space) : 객체 · 배열을 JSON 문자열로 바꾼다
            user : 바꿀 값
            null : replacer. 특정 속성만 고르거나 값을 바꿀 때 쓰며, null이면 전부 그대로
            2    : 들여쓰기 칸 수. 생략하면 한 줄로 나온다
          쓰는 이유 : JSX에는 객체를 {user}처럼 바로 출력할 수 없다 (에러 발생)
          주의 : 값이 undefined이거나 함수인 속성은 결과에서 빠진다
          반대 작업은 JSON.parse(문자열). localStorage 저장이나 서버 전송에도 자주 쓴다
          지시 예 : "현재 state를 JSON.stringify로 화면에 출력해서 확인할 수 있게 해 줘"
        */}
        <div className="cmd">{JSON.stringify(user, null, 2)}</div>
      </div>
    </div>
  )
}
