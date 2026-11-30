import { useState } from "react";
import { useNavigate } from "react-router";

// 전체 검색창: 화면 이동용
const DESTINATIONS = [
  { label: "홈", to: "/" },
  { label: "공지사항", to: "/" },
  { label: "글 목록", to: "/posts" },
  { label: "북마크", to: "/bookmarks" },
];

const squash = (s) => s.replace(/\s/g, "");

export default function NavSearch() {
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const [notFound, setNotFound] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const word = squash(text);
    if (!word) return;
    const target =
      DESTINATIONS.find((d) => squash(d.label) === word) ?? DESTINATIONS.find((d) => squash(d.label).includes(word));
    setNotFound(!target);
    if (target) {
      setText("");
      navigate(target.to);
    }
  }

  return (
    <form className="nav-search" role="search" onSubmit={handleSubmit}>
      <input
        className="input"
        list="nav-destinations"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setNotFound(false);
        }}
        placeholder="화면 이동 (예: 북마크)"
        aria-label="화면 이동 검색"
      />
      <datalist id="nav-destinations">
        {DESTINATIONS.map((d) => (
          <option key={d.label} value={d.label} />
        ))}
      </datalist>
      <button type="submit" className="btn">이동</button>
      {notFound && <span className="field-error" role="alert">그런 화면이 없어요.</span>}
    </form>
  );
}
