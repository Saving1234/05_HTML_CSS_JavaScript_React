import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { postQuery, postCommentsQuery } from "../queries/posts";
import { userQuery } from "../queries/users";
import { isNotFound } from "../utils/error";
import QueryStatus from "./QueryStatus";
import BookmarkButton from "./BookmarkButton";
import Highlighter from "./Highlighter";
import NotFoundPage from "../pages/NotFoundPage";

const LAST_POST_ID = 100; // JSONPlaceholder 글 id 범위: 1–100

/** JSONPlaceholder 글 상세 */
export default function RemotePost({ id }) {
  // 1) 글
  const postQ = useQuery(postQuery(id));
  const post = postQ.data;

  // 2) 글을 받은 뒤 작성자 · 댓글
  const authorQ = useQuery({ ...userQuery(post?.userId), enabled: post != null });
  const commentsQ = useQuery({ ...postCommentsQuery(id), enabled: post != null });

  if (postQ.isError && isNotFound(postQ.error)) {
    return <NotFoundPage message="존재하지 않는 글이에요." />;
  }

  return (
    <>
      {!post && <QueryStatus query={postQ} />}

      {post && (
        <>
          <article className="card">
            <h1 className="page-title">
              {post.title} <BookmarkButton post={post} />
            </h1>
            <p className="muted">
              작성자:{" "}
              <Link to={`/users/${post.userId}`}>
                {authorQ.isSuccess ? <b>{authorQ.data.name}</b> : `사용자 #${post.userId}`}
              </Link>
            </p>
            {!authorQ.isSuccess && <QueryStatus query={authorQ} loadingText="작성자 불러오는 중…" />}
            <Highlighter postId={post.id} text={post.body} />
          </article>

          <section className="card">
            <h2 className="section-title">
              댓글
              {commentsQ.isSuccess && <span className="badge">{commentsQ.data.length}</span>}
            </h2>
            {!commentsQ.isSuccess && <QueryStatus query={commentsQ} loadingText="댓글 불러오는 중…" />}
            {commentsQ.isSuccess &&
              (commentsQ.data.length === 0 ? (
                <p className="empty">댓글이 없어요.</p>
              ) : (
                commentsQ.data.map((c) => (
                  <div key={c.id} className="comment">
                    <p>
                      <b>{c.name}</b> <span className="muted">{c.email}</span>
                    </p>
                    <p>{c.body}</p>
                  </div>
                ))
              ))}
          </section>
        </>
      )}

      <div className="actions">
        <Link to="/posts" className="btn">목록</Link>
        {id > 1 && <Link to={`/posts/${id - 1}`} className="btn">이전 글</Link>}
        {id < LAST_POST_ID && <Link to={`/posts/${id + 1}`} className="btn">다음 글</Link>}
      </div>
    </>
  );
}
