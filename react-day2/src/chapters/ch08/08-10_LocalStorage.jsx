// =====================================================================
// 📘 08-10. localStorage에 저장하기
//
// [개념] localStorage = 브라우저에 !!문자열!!을 보관하는 곳. 새로고침해도 남는다.
// 🧒 쉬운 예 : state는 칠판(지우면 끝), localStorage는 서랍 속 일기장

// JSON.stringfy로 저장하고, JSON.parse로 꺼낸다.

// 어떤 브라우저에서든지 사용 가능하게끔 해놓은 것.
//단, 같은 사이트, 같은 브라우저에서만 적용되고. 저장 데이터(localStorage.setItem) 삭제하면 적용 안됨.
//
//어떨 때 사용하나? 다크 모드 설정, 글자 크기 설정 등.

// [문법]
//   localStorage.setItem('이름', JSON.stringify(값))    // 저장 (문자열로)
//   const 글 = localStorage.getItem('이름')             // 읽기 (없으면 null)
//   JSON.parse(글)                                     // 원래 모양으로
//   const [값, set값] = useLocalStorage('이름', 처음값)  // useState처럼 사용
//   ※ 비밀번호 · API 키 같은 비밀 값은 저장하지 않는다
//
// [코드 흐름] 처음 : 저장된 값 읽기 → 입력 → state 변경 → effect가 저장 → F5 후 다시 읽기
//
// [바이브코딩 지시 예시]
//   지시      : "메모가 새로고침해도 남게 useLocalStorage Hook을 만들어 줘"
//   수정 지시 : "저장한 값이 [object Object]로 보여. JSON.stringify와 parse를 써 줘"
// =====================================================================
import useLocalStorage from './hooks/useLocalStorage'

const MEMO_KEY = 'day2-memo'
const SETTINGS_KEY = 'day2-settings'

export default function LocalStorage() {
  // [useLocalStorage] 메모. useState처럼 쓰지만 변할 때마다 브라우저에 저장된다.
  // 지연초기화 : 함수르르 넘기게 되면 '첫 랜더린 떄 한번만 실행됨'
  // localstroge를 매 랜더링마다 실행시키지 않기 위해.
  const [memo, setMemo] = useLocalStorage(MEMO_KEY, '')
  // [useLocalStorage] 설정 객체. key가 달라 메모와 따로 저장된다.
  const [settings, setSettings] = useLocalStorage(SETTINGS_KEY, { fontSize: 16, dark: false })

  function handleClear() {
    setMemo('')
    setSettings({ fontSize: 16, dark: false })
  }

  return (
    <div className="stack">
      <div className="note">
        <h3>👉 메모를 쓰고 설정을 바꾼 다음, 새로고침(F5)해 보세요</h3>
        <ul>
          <li>일반 useState였다면 새로고침하면 모두 사라진다</li>
          <li>useLocalStorage는 값을 저장해 두었다가 다시 불러온다</li>
        </ul>
      </div>

      <div
        className="box stack"
        style={{
          background: settings.dark ? '#23272f' : '#fff',
          color: settings.dark ? '#fff' : undefined,
        }}
      >
        <div className="row">
          <label className="row">
            글자 크기
            <input
              type="range"
              min={12}
              max={28}
              value={settings.fontSize}
              // ...settings로 복사하고 fontSize만 덮어쓴다. range의 값은 문자열이라 Number로 변환
              onChange={(e) => setSettings({ ...settings, fontSize: Number(e.target.value) })}
            />
            {settings.fontSize}px
          </label>
          <label className="row">
            <input
              type="checkbox"
              checked={settings.dark}
              onChange={(e) => setSettings({ ...settings, dark: e.target.checked })}
            />
            다크 모드
          </label>
        </div>
        <textarea
          className="input"
          rows={5}
          placeholder="메모를 입력하세요. 자동 저장됩니다."
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          style={{ fontSize: settings.fontSize }}
        />
        <div>
          <button className="btn" onClick={handleClear}>
            초기화
          </button>
        </div>
      </div>

      <div className="box">
        <h3>localStorage에 실제로 저장된 문자열</h3>
        <div className="cmd">{`${MEMO_KEY}     = ${JSON.stringify(memo)}
${SETTINGS_KEY} = ${JSON.stringify(settings)}`}</div>
      </div>
    </div>
  )
}
