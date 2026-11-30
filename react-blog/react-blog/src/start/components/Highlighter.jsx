import { useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import useMember from "../hooks/useMember";
import useMarkStore, { HIGHLIGHT_COLORS, HIGHLIGHT_SIZES } from "../store/useMarkStore";

const COLOR_LABELS = { green: "초록", blue: "파랑", yellow: "노랑", red: "빨강" };
const SIZE_LABELS = { 1: "가늘게", 2: "보통", 3: "굵게" };
const NO_MARKS = [];

// 버튼용 아이콘. 마우스 커서용 아이콘은 index.css의 .tool-* 에 있다.
const ERASER_ICON = (
  <svg className="icon" width="20" height="20" viewBox="0 0 32 32" aria-hidden="true">
    <g transform="rotate(-45 16 16)">
      <rect x="6" y="10" width="20" height="12" rx="2" fill="#fff" stroke="#333" strokeWidth="1.5" />
      <rect x="6" y="10" width="8" height="12" rx="2" fill="#F472B6" stroke="#333" strokeWidth="1.5" />
    </g>
  </svg>
);

const HIGHLIGHTER_ICON = (
  <svg className="icon" width="20" height="20" viewBox="0 0 32 32" aria-hidden="true">
    <g transform="rotate(45 16 16)">
      <rect x="11" y="2" width="10" height="16" rx="2" fill="#FACC15" stroke="#333" strokeWidth="1.5" />
      <rect x="11" y="18" width="10" height="4" fill="#555" stroke="#333" strokeWidth="1.5" />
      <path d="M12 22 L20 22 L18 28 L14 28 Z" fill="#FACC15" stroke="#333" strokeWidth="1.5" />
    </g>
  </svg>
);

/** 선택 지점(node, offset)이 root 텍스트의 몇 번째 글자인지. root 밖이면 처음/끝으로 맞춘다. */
function offsetWithin(root, node, offset) {
  const range = document.createRange();
  range.selectNodeContents(root);
  const position = range.comparePoint(node, offset);
  if (position < 0) return 0;
  if (position > 0) return range.toString().length;
  range.setEnd(node, offset);
  return range.toString().length;
}

/** 글 본문에 드래그로 형광펜을 칠한다. 형광펜 버튼을 눌러 도구를 열었을 때만 동작한다. */
export default function Highlighter({ postId, text }) {
  const [open, setOpen] = useState(false);
  const [tool, setTool] = useState("yellow"); // 색 이름 또는 "eraser"
  const [size, setSize] = useState(2);
  const bodyRef = useRef(null);

  const memberId = useMember()?.id;
  const location = useLocation();
  const marks = useMarkStore((s) => s.byMember[memberId]?.highlights[postId]) ?? NO_MARKS;
  const paintHighlight = useMarkStore((s) => s.paintHighlight);
  const eraseHighlight = useMarkStore((s) => s.eraseHighlight);
  const clearHighlights = useMarkStore((s) => s.clearHighlights);

  function handleSelectionEnd() {
    if (!open) return; // 도구를 닫으면 일반 텍스트 선택만 된다
    const root = bodyRef.current;
    const selection = window.getSelection();
    if (!root || !selection || selection.isCollapsed || selection.rangeCount === 0) return;

    const range = selection.getRangeAt(0);
    const start = offsetWithin(root, range.startContainer, range.startOffset);
    const end = offsetWithin(root, range.endContainer, range.endOffset);
    if (end <= start) return; // 본문 밖 선택

    selection.removeAllRanges();
    if (tool === "eraser") eraseHighlight(memberId, postId, start, end);
    else paintHighlight(memberId, postId, { start, end, color: tool, size });
  }

  function handleClear() {
    if (window.confirm("이 글의 형광펜을 모두 지울까요?")) clearHighlights(memberId, postId);
  }

  if (memberId == null) {
    return (
      <>
        <p className="muted">
          <Link to="/login" state={{ from: location }}>로그인</Link>하면 형광펜을 쓸 수 있어요.
        </p>
        <p className="highlight-body">{text}</p>
      </>
    );
  }

  // 본문을 형광펜 구간과 일반 구간으로 나눈다. (marks는 겹치지 않고 start 순으로 정렬돼 있다)
  const parts = [];
  let cursor = 0;
  for (const m of marks) {
    if (m.start < cursor || m.end > text.length) continue; // 본문이 바뀌어 맞지 않는 데이터는 건너뜀
    if (m.start > cursor) parts.push(text.slice(cursor, m.start));
    parts.push(
      <mark key={m.start} className={`hl hl-${m.color} hl-size-${m.size}`}>
        {text.slice(m.start, m.end)}
      </mark>,
    );
    cursor = m.end;
  }
  if (cursor < text.length) parts.push(text.slice(cursor));

  return (
    <div className="highlighter">
      <div className="toolbar" role="toolbar" aria-label="형광펜 도구">
        <button
          type="button"
          className={`btn tool-btn${open ? " on" : ""}`}
          aria-expanded={open}
          aria-controls={`highlighter-panel-${postId}`}
          onClick={() => setOpen((v) => !v)}
        >
          {HIGHLIGHTER_ICON}
          형광펜
        </button>

        {open && (
          <div id={`highlighter-panel-${postId}`} className="toolbar">
            {HIGHLIGHT_COLORS.map((color) => (
              <button
                key={color}
                type="button"
                className={`swatch hl-${color}${tool === color ? " on" : ""}`}
                aria-pressed={tool === color}
                aria-label={`${COLOR_LABELS[color]} 형광펜`}
                title={COLOR_LABELS[color]}
                onClick={() => setTool(color)}
              />
            ))}
            <span className="toolbar-sep" />
            {HIGHLIGHT_SIZES.map((n) => (
              <button
                key={n}
                type="button"
                className={`btn tool-btn${size === n ? " on" : ""}`}
                aria-pressed={size === n}
                onClick={() => setSize(n)}
              >
                {SIZE_LABELS[n]}
              </button>
            ))}
            <button
              type="button"
              className={`btn tool-btn${tool === "eraser" ? " on" : ""}`}
              aria-pressed={tool === "eraser"}
              aria-label="지우개"
              title="지우개"
              onClick={() => setTool("eraser")}
            >
              {ERASER_ICON}
            </button>
            {marks.length > 0 && (
              <button type="button" className="btn tool-btn" onClick={handleClear}>
                모두 지우기
              </button>
            )}
          </div>
        )}
      </div>

      {open && (
        <p className="muted">
          {tool === "eraser" ? "지울 부분을 드래그하세요." : "본문을 드래그하면 선택한 색으로 칠해져요."}
        </p>
      )}

      <p
        ref={bodyRef}
        className={`highlight-body${open ? ` painting tool-${tool}` : ""}`}
        onMouseUp={handleSelectionEnd}
        onTouchEnd={handleSelectionEnd}
        onKeyUp={handleSelectionEnd}
      >
        {parts}
      </p>
    </div>
  );
}
