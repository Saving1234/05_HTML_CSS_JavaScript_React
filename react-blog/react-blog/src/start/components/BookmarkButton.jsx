import { useLocation, useNavigate } from "react-router";
import useMarkStore from "../store/useMarkStore";
import useMember from "../hooks/useMember";

export default function BookmarkButton({ post }) {
  const member = useMember();
  const navigate = useNavigate();
  const location = useLocation();
  const on = useMarkStore((s) => Boolean(s.byMember[member?.id]?.bookmarks.some((b) => b.id === post.id)));
  const toggleBookmark = useMarkStore((s) => s.toggleBookmark);
  const label = on ? "북마크 해제" : "북마크 추가";

  function handleClick() {
    if (!member) navigate("/login", { state: { from: location } });
    else toggleBookmark(member.id, post);
  }

  return (
    <button
      type="button"
      className={`bookmark-btn${on ? " on" : ""}`}
      aria-pressed={on}
      aria-label={label}
      title={label}
      onClick={handleClick}
    >
      {on ? "★" : "☆"}
    </button>
  );
}
