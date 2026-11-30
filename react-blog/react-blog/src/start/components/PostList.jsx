import { Link } from "react-router";
import { hasItems } from "../utils/validate";
import BookmarkButton from "./BookmarkButton";

// 글 목록 · 작성자 · 북마크 페이지가 함께 쓴다. snippet(post)는 검색 결과의 본문 일부.
export default function PostList({ posts, emptyText = "글이 없어요.", snippet }) {
  if (!hasItems(posts)) return <p className="empty">{emptyText}</p>;

  return (
    <ul className="post-list">
      {posts.map((post) => {
        const excerpt = snippet?.(post);
        return (
          <li key={post.id} className="post-item">
            <span className="muted">#{post.id}</span>
            <div className="post-main">
              <Link to={`/posts/${post.id}`}>{post.title}</Link>
              {excerpt && <span className="muted">{excerpt}</span>}
            </div>
            <BookmarkButton post={post} />
          </li>
        );
      })}
    </ul>
  );
}
