import { useState } from "react";
import "./App.css";

//jsx 문법.
// 브라우저에서 바로 구동이 안됨. 알아들을 수가 없음. -> 변환기가 필요(javascript로 해주는).

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button
        type="button"
        className="counter"
        onClick={() => setCount((count) => count + 1)}
      >
        Count is {count}
      </button>

      <button
        type="button"
        className="counter"
        onClick={() => setCount((count) => count - 1)}
      >
        Count is {count}
      </button>
    </>
  );
}

export default App;
