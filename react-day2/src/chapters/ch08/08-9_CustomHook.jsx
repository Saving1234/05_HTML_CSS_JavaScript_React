// =====================================================================
// 📘 08-9. Custom Hook
//
// [개념] 반복되는 Hook 코드를 묶어 만든 "나만의 Hook". 실제 코드는 hooks 폴더에 있다.
// 🧒 쉬운 예 : 샌드위치 만드는 법을 적은 "요리법". 요리법은 같아도 샌드위치는 각자 따로 생긴다.
//
// [문법]
//   function useXxx(필요한값) {
//     // 안에서 useState, useEffect 등을 사용
//     return 결과
//   }
//   const 결과 = useXxx(값)     // 컴포넌트 맨 위에서 호출
//   ※ 이름은 반드시 use로 시작. 로직은 공유되지만 state는 호출마다 따로.
//
// [코드 흐름] FaqItem(useToggle) / SignupForm(useInput) / ScreenInfo(useWindowWidth)
//
// [바이브코딩 지시 예시]
//   지시      : "반복되는 입력 처리 코드를 useInput Custom Hook으로 분리해 줘.
//                동작은 그대로 유지해 줘"
// =====================================================================
import useToggle from "./hooks/useToggle";
import useInput from "./hooks/useInput";
import useWindowWidth from "./hooks/useWindowWidth";

function FaqItem({ question, answer }) {
  // [useToggle] 질문마다 열림/닫힘 기억. FaqItem마다 호출해서 state가 각각 생긴다.
  const [isOpen, toggle] = useToggle(false);

  return (
    <div style={{ borderTop: "1px solid var(--line)", padding: "8px 0" }}>
      <button
        className="btn"
        style={{ border: 0, padding: 0, fontWeight: 600 }}
        onClick={toggle}
      >
        {isOpen ? "▼" : "▶"} {question}
      </button>
      {isOpen && (
        <p className="hint" style={{ marginTop: 4 }}>
          {answer}
        </p>
      )}
    </div>
  );
}

function SignupForm() {
  // [useInput] 이름 입력의 값 · 변경 · 초기화를 한 묶음으로 받는다.
  const name = useInput("");
  // [useInput] 이메일용. 같은 Hook이지만 name과 별개의 state.
  const email = useInput("");

  function handleSubmit(e) {
    e.preventDefault();
    alert(`${name.value} / ${email.value}`);
    name.reset();
    email.reset();
  }

  return (
    <form className="stack" onSubmit={handleSubmit}>
      {/* {...name.bind} : value={...} onChange={...} 를 한 번에 펼쳐 넣는다 */}
      <input className="input" placeholder="이름" {...name.bind} />
      <input className="input" placeholder="이메일" {...email.bind} />
      <button className="btn primary">제출</button>
    </form>
  );
}

function ScreenInfo() {
  // [useWindowWidth] 창 너비를 받는다. 크기가 바뀌면 Hook 속 state가 바뀌어 다시 그려진다.
  const width = useWindowWidth();
  return (
    <p>
      창 너비 <b>{width}px</b> →{" "}
      {width < 768 ? "📱 모바일 레이아웃" : "🖥️ 데스크톱 레이아웃"}
    </p>
  );
}

export default function CustomHook() {
  return (
    <div className="stack">
      <div className="box">
        <h3>① useToggle — FAQ 아코디언 (항목마다 독립된 state)</h3>
        <FaqItem
          question="Custom Hook 이름은 왜 use로 시작하나요?"
          answer="React와 린터가 Hook 규칙을 검사할 수 있도록 하기 위해서입니다."
        />
        <FaqItem
          question="두 컴포넌트가 같은 Hook을 쓰면 state도 공유되나요?"
          answer="아니요. 로직만 공유하고 state는 각자 따로 가집니다."
        />
      </div>

      <div className="row" style={{ alignItems: "stretch" }}>
        <div className="box" style={{ flex: 1 }}>
          <h3>② useInput — 입력창 코드 줄이기</h3>
          <SignupForm />
        </div>
        <div className="box" style={{ flex: 1 }}>
          <h3>③ useWindowWidth — effect 재사용</h3>
          <ScreenInfo />
          <p className="hint">
            resize 이벤트 등록 · 해제(useEffect + cleanup, 08-6) 코드가 Hook
            안으로 숨었다. 쓰는 쪽은 한 줄이면 끝.
          </p>
        </div>
      </div>

      <div className="row" style={{ alignItems: "stretch" }}>
        <div className="box" style={{ flex: 1 }}>
          <h3 className="bad">Before — 컴포넌트마다 반복</h3>
          <div className="cmd">{`const [name, setName] = useState('')
const [email, setEmail] = useState('')

<input value={name}
  onChange={e => setName(e.target.value)} />
<input value={email}
  onChange={e => setEmail(e.target.value)} />`}</div>
        </div>
        <div className="box" style={{ flex: 1 }}>
          <h3 className="good">After — Custom Hook</h3>
          <div className="cmd">{`const name = useInput('')
const email = useInput('')

<input {...name.bind} />
<input {...email.bind} />`}</div>
        </div>
      </div>
    </div>
  );
}
