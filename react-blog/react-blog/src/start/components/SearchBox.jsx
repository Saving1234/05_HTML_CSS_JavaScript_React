import { useState } from "react";

const LABELS = { all: "전체", title: "제목", body: "본문", author: "작성자" };

/** 상세 검색창. 부모에서 key를 q · field로 주면 뒤로가기 때도 값이 맞는다. */
export default function SearchBox({ q, field, fields, onSearch }) {
  const [text, setText] = useState(q);
  const [scope, setScope] = useState(fields.includes(field) ? field : "all");

  function handleSubmit(e) {
    e.preventDefault();
    onSearch(text, scope);
  }

  function handleReset() {
    setText("");
    onSearch("", "all");
  }

  return (
    <form className="search-box" role="search" onSubmit={handleSubmit}>
      <select className="input" value={scope} onChange={(e) => setScope(e.target.value)} aria-label="검색 범위">
        {fields.map((f) => (
          <option key={f} value={f}>{LABELS[f]}</option>
        ))}
      </select>
      <input
        className="input"
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="상세 검색"
        aria-label="검색어"
      />
      <button type="submit" className="btn primary">검색</button>
      {q && (
        <button type="button" className="btn" onClick={handleReset}>초기화</button>
      )}
    </form>
  );
}
