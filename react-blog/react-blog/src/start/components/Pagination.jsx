export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  return (
    <nav className="pagination" aria-label="페이지">
      <button type="button" className="btn" disabled={page === 1} onClick={() => onChange(page - 1)}>이전</button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          className={`btn${n === page ? " primary" : ""}`}
          aria-current={n === page ? "page" : undefined}
          onClick={() => onChange(n)}
        >
          {n}
        </button>
      ))}
      <button type="button" className="btn" disabled={page === totalPages} onClick={() => onChange(page + 1)}>다음</button>
    </nav>
  );
}
