import { useState } from "react";
import { Link, Navigate, useParams } from "react-router";
import seedNotices from "../data/seedNotices";
import useContentStore from "../store/useContentStore";
import useAuthStore from "../store/useAuthStore";
import useMember from "../hooks/useMember";
import { parseId } from "../utils/validate";
import NotFoundPage from "./NotFoundPage";

export default function NoticeDetailPage() {
  const id = parseId(useParams().noticeId);
  const member = useMember();
  const memberNotice = useContentStore((s) => s.notices.find((n) => n.id === id));
  const removeNotice = useContentStore((s) => s.removeNotice);
  const members = useAuthStore((s) => s.members);
  const [deleted, setDeleted] = useState(false);

  if (deleted) return <Navigate to="/" replace />;

  const notice = memberNotice ?? seedNotices.find((n) => n.id === id);
  if (!notice) return <NotFoundPage message="존재하지 않는 공지예요." />;

  const mine = memberNotice?.authorId === member.id;
  const author = memberNotice ? members.find((m) => m.id === memberNotice.authorId)?.nickname : "운영자";

  function handleDelete() {
    if (!window.confirm("이 공지를 삭제할까요?")) return;
    setDeleted(true);
    removeNotice(member.id, id);
  }

  return (
    <>
      <article className="card">
        <h1 className="page-title">{notice.title}</h1>
        <p className="muted">{author} · {notice.date}</p>
        <p className="highlight-body">{notice.body}</p>
        {notice.sourceUrl && (
          <p className="muted">
            출처: <a href={notice.sourceUrl} target="_blank" rel="noreferrer"><u>{notice.sourceName}</u></a>
          </p>
        )}
      </article>
      <div className="actions">
        <Link to="/" className="btn">목록</Link>
        {mine && (
          <>
            <Link to={`/notices/${id}/edit`} className="btn">수정</Link>
            <button type="button" className="btn danger" onClick={handleDelete}>삭제</button>
          </>
        )}
      </div>
    </>
  );
}
