import { Link } from "react-router";
import seedNotices from "../data/seedNotices";
import useContentStore from "../store/useContentStore";
import useListParams from "../hooks/useListParams";
import SearchBox from "./SearchBox";
import Pagination from "./Pagination";

const FIELDS = ["all", "title", "body"];

/** 공지 목록 (로그인한 회원에게만 렌더한다) */
export default function NoticeBoard() {
  const memberNotices = useContentStore((s) => s.notices);
  const { q, field, search, goToPage, paginate, matches, snippet } = useListParams();

  const results = [...memberNotices, ...seedNotices]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((n) => matches({ title: n.title, body: n.body }));
  const { pageItems, page, totalPages } = paginate(results);

  return (
    <>
      <div className="actions">
        <h2 className="section-title">공지사항</h2>
        <Link to="/notices/new" className="btn primary push">공지 작성</Link>
      </div>
      <SearchBox key={`${q}|${field}`} q={q} field={field} fields={FIELDS} onSearch={search} />
      {q && <p className="muted">"{q}" 검색 결과 {results.length}건</p>}
      {pageItems.length === 0 ? (
        <p className="empty">{q ? "검색 결과가 없어요." : "공지가 없어요."}</p>
      ) : (
        <ul className="post-list">
          {pageItems.map((n) => {
            const excerpt = snippet(n.body);
            return (
              <li key={n.id} className="post-item">
                <span className="muted">{n.date}</span>
                <div className="post-main">
                  <Link to={`/notices/${n.id}`}>{n.title}</Link>
                  {excerpt && <span className="muted">{excerpt}</span>}
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <Pagination page={page} totalPages={totalPages} onChange={goToPage} />
    </>
  );
}
