// =====================================================================
// 📘 07-5. Props Drilling과 문제점
//
// [개념 정리]
//   - Props Drilling : 값을 쓰지 않는 중간 컴포넌트가 아래로 전달하려고 props를 받는 것
//   - 문제 : 중간 컴포넌트 수정이 늘고, 값의 출처를 따라가기 어렵다
//   - 해결 방법 : Context API(useContext), 컴포넌트 구조 바꾸기(children), 상태 관리 라이브러리
//   - 한두 단계의 props 전달은 정상. 무조건 없앨 대상은 아니다
//
// [코드 흐름]
//   1) PropsDrilling(App 역할)이 user, theme state를 가진다
//   2) Layout → Sidebar → UserMenu 순서로 props 전달
//   3) UserMenu만 실제로 사용해 화면 표시
//   4) [로그아웃] → onLogout → 맨 위의 setUser(null) → 다시 렌더링
//
// [바이브코딩 지시 예시]
//   지시      : "user와 theme은 여러 곳에서 쓰니까 Context API로 전달해 줘"
//   수정 지시 : "중간 컴포넌트가 쓰지도 않는 props를 계속 넘기고 있어.
//                Context로 바꿔 줘. 동작은 그대로 유지해 줘"
// =====================================================================
import { useState } from 'react'

/**
 * props Drilling
 * state를 위로 끌어올리다보면 깊은 곳의 자식에게 값을 전달하기 위해 중간 컴포넌트들이 props를 계속 받아서 넘기는 문제가 발생함<div className="
 * 
 * 문제점 
 * 중간 컴포넌트들이 props에 의존한다. 재사용이 어려움.
 * props가 변경되면 모든 컴포넌트 수정이 필요.
 * 데이터가 어디서 오는지 찾기 어려움
 * 
 * 라이브러리 contextAPI, useContext
 * 
 *\
ㅇ 
 */

// children : <Tag>와 </Tag> 사이에 넣은 내용
function Tag({ children }) {
  return (
    <span className="badge" style={{ marginLeft: 6, background: '#fff1f0', color: 'var(--danger)' }}>
      {children}
    </span>
  )
}

// Layout : props 3개를 받지만 직접 쓰지 않고 Sidebar에 넘기기만 한다
function Layout({ user, theme, onLogout }) {
  return (
    <div className="box" style={{ borderStyle: 'dashed' }}>
      <b>Layout</b>
      <Tag>user, theme, onLogout 전달만</Tag>
      <div style={{ marginTop: 12 }}>
        <Sidebar user={user} theme={theme} onLogout={onLogout} />
      </div>
    </div>
  )
}

// Sidebar : 역시 전달만 한다
function Sidebar({ user, theme, onLogout }) {
  return (
    <div className="box" style={{ borderStyle: 'dashed' }}>
      <b>Sidebar</b>
      <Tag>user, theme, onLogout 전달만</Tag>
      <div style={{ marginTop: 12 }}>
        <UserMenu user={user} theme={theme} onLogout={onLogout} />
      </div>
    </div>
  )
}

// UserMenu : 여기서 비로소 실제로 사용
function UserMenu({ user, theme, onLogout }) {
  const dark = theme === 'dark'
  return (
    <div
      className="box row"
      style={{ justifyContent: 'space-between', background: dark ? '#23272f' : '#fff', color: dark ? '#fff' : undefined }}
    >
      {/* user가 있으면 이름, null이면 '로그인 필요' (삼항 연산자) */}
      <span>
        <b>UserMenu</b> <span className="badge">실제로 사용</span> &nbsp; 👤 {user ? user.name : '로그인 필요'}
      </span>
      {/* user && ... : 로그인 상태일 때만 로그아웃 버튼 표시 */}
      {user && (
        <button className="btn" onClick={onLogout}>
          로그아웃
        </button>
      )}
    </div>
  )
}

export default function PropsDrilling() {
  // user가 null이면 로그아웃 상태
  const [user, setUser] = useState({ name: '김리액트' })
  const [theme, setTheme] = useState('light')

  return (
    <div className="stack">
      <div className="box row">
        <b>App (state 보유)</b>
        {/* 누를 때마다 light ↔ dark 전환 */}
        <button className="btn" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          테마: {theme}
        </button>
        {/* !!user : 값을 true/false로 변환. 로그인 상태면 로그인 버튼 비활성화 */}
        <button className="btn" onClick={() => setUser({ name: '김리액트' })} disabled={!!user}>
          로그인
        </button>
      </div>
      {/* () => setUser(null) : 로그아웃 함수를 만들어 내려보낸다 */}
      <Layout user={user} theme={theme} onLogout={() => setUser(null)} />
      <p className="hint">
        UserMenu 하나를 위해 Layout, Sidebar가 props 3개를 받아 넘기고 있다. 단계가 10개라면? →
        3일차 Context API
      </p>
    </div>
  )
}
