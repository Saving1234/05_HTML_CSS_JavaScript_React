import { Link } from "react-router";
import useAllPosts from "../hooks/useAllPosts";
import useListParams from "../hooks/useListParams";
import QueryStatus from "../components/QueryStatus";
import SearchBox from "../components/SearchBox";
import Pagination from "../components/Pagination";
import PostList from "../components/PostList";

const FIELDS = ["all", "title", "body", "author"];

export default function PostListPage() {
  const { q, field, search, goToPage, paginate, matches, snippet } = useListParams();
  // 작성자 이름은 작성자까지 검색할 때만 필요하다
  const needUsers = q !== "" && ["all", "author"].includes(field);
  const { all, postsQ, usersQ, authorName } = useAllPosts({ users: needUsers });

  const results = all.filter((p) => matches({ title: p.title, body: p.body, author: authorName(p) }));
  const { pageItems, page, totalPages } = paginate(results);
  const ready = postsQ.isSuccess && (!needUsers || usersQ.isSuccess);

  return (
    <>
      <div className="actions">
        <h1 className="page-title">글 목록</h1>
        <Link to="/posts/new" className="btn primary push">글 쓰기</Link>
      </div>
      <SearchBox key={`${q}|${field}`} q={q} field={field} fields={FIELDS} onSearch={search} />
      {!postsQ.isSuccess && <QueryStatus query={postsQ} />}
      {needUsers && !usersQ.isSuccess && <QueryStatus query={usersQ} loadingText="작성자 불러오는 중…" />}
      {q && ready && <p className="muted">"{q}" 검색 결과 {results.length}건</p>}
      {/* 서버 글을 불러오는 중이어도 회원 글은 먼저 보여준다 */}
      {(ready || pageItems.length > 0) && (
        <PostList
          posts={pageItems}
          emptyText={q ? "검색 결과가 없어요." : "글이 없어요."}
          snippet={(p) => snippet(p.body)}
        />
      )}
      {ready && <Pagination page={page} totalPages={totalPages} onChange={goToPage} />}
    </>
  );
}
