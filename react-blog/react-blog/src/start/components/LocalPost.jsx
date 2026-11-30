import { useState } from "react";
import { Link, Navigate } from "react-router";
import useContentStore from "../store/useContentStore";
import useAuthStore from "../store/useAuthStore";
import useMember from "../hooks/useMember";
import BookmarkButton from "./BookmarkButton";
import Highlighter from "./Highlighter";
import NotFoundPage from "../pages/NotFoundPage";

/** 회원이 쓴 글 상세. 서버 요청 없이 스토어에서 읽는다. */
export default function LocalPost({ id }) {
  const member = useMember();
  const post = useContentStore((s) => s.posts.find((p) => p.id === id));
  const removePost = useContentStore((s) => s.removePost);
  const author = useAuthStore((s) => s.members.find((m) => m.id === post?.authorId)?.nickname);
  const [deleted, setDeleted] = useState(false);

  if (deleted) return <Navigate to="/posts" replace />;
  if (!post) return <NotFoundPage message="존재하지 않는 글이에요." />;

  const mine = member?.id === post.authorId;

  function handleDelete() {
    if (!window.confirm("이 글을 삭제할까요?")) return;
    setDeleted(true);
    removePost(member.id, id);
  }

  return (
    <>
      <article className="card">
        <h1 className="page-title">
          {post.title} <BookmarkButton post={post} />
        </h1>
        <p className="muted">작성자: <b>{author}</b> · {post.date}</p>
        <Highlighter postId={post.id} text={post.body} />
      </article>
      <div className="actions">
        <Link to="/posts" className="btn">목록</Link>
        {mine && (
          <>
            <Link to={`/posts/${id}/edit`} className="btn">수정</Link>
            <button type="button" className="btn danger" onClick={handleDelete}>삭제</button>
          </>
        )}
      </div>
    </>
  );
}
