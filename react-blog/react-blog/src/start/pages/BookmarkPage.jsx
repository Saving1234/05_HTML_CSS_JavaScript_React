import useMarkStore from "../store/useMarkStore";
import useMember from "../hooks/useMember";
import useAllPosts from "../hooks/useAllPosts";
import useListParams from "../hooks/useListParams";
import QueryStatus from "../components/QueryStatus";
import SearchBox from "../components/SearchBox";
import Pagination from "../components/Pagination";
import PostList from "../components/PostList";

const FIELDS = ["all", "title", "body", "author"];
const NO_BOOKMARKS = [];

export default function BookmarkPage() {
  const member = useMember();
  const bookmarks = useMarkStore((s) => s.byMember[member.id]?.bookmarks) ?? NO_BOOKMARKS;
  const clearBookmarks = useMarkStore((s) => s.clearBookmarks);
  const { q, field, search, goToPage, paginate, matches, snippet } = useListParams();

  // 북마크에는 제목만 저장돼 있다. 본문 · 작성자를 찾을 때만 서버에 요청한다.
  const needPosts = q !== "" && field !== "title";
  const needUsers = q !== "" && ["all", "author"].includes(field);
  const { all, postsQ, usersQ, authorName } = useAllPosts({ posts: needPosts, users: needUsers });
  const bodyOf = (b) => all.find((p) => p.id === b.id)?.body ?? "";

  const results = bookmarks.filter((b) => matches({ title: b.title, body: bodyOf(b), author: authorName(b) }));
  const { pageItems, page, totalPages } = paginate(results);
  const ready = (!needPosts || postsQ.isSuccess) && (!needUsers || usersQ.isSuccess);

  function handleClear() {
    if (window.confirm("북마크를 모두 해제할까요?")) clearBookmarks(member.id);
  }

  return (
    <>
      <div className="actions">
        <h1 className="page-title">
          북마크
          {bookmarks.length > 0 && <span className="badge">{bookmarks.length}</span>}
        </h1>
        {bookmarks.length > 0 && (
          <button type="button" className="btn push" onClick={handleClear}>전체 해제</button>
        )}
      </div>
      <SearchBox key={`${q}|${field}`} q={q} field={field} fields={FIELDS} onSearch={search} />
      {needPosts && !postsQ.isSuccess && <QueryStatus query={postsQ} />}
      {needUsers && !usersQ.isSuccess && <QueryStatus query={usersQ} loadingText="작성자 불러오는 중…" />}
      {ready && (
        <>
          {q && <p className="muted">"{q}" 검색 결과 {results.length}건</p>}
          <PostList
            posts={pageItems}
            emptyText={q ? "검색 결과가 없어요." : "북마크한 글이 없어요. 글 목록에서 ☆를 눌러 추가하세요."}
            snippet={(b) => snippet(bodyOf(b))}
          />
          <Pagination page={page} totalPages={totalPages} onChange={goToPage} />
        </>
      )}
    </>
  );
}
