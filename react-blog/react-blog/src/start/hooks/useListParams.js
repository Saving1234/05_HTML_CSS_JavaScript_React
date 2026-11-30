import { useSearchParams } from "react-router";
import { parseId } from "../utils/validate";

const PAGE_SIZE = 10;

/** 목록의 검색어 · 범위 · 페이지를 URL(?q=&field=&page=)에서 읽고 쓴다. */
export default function useListParams() {
  const [params, setParams] = useSearchParams();
  const q = (params.get("q") ?? "").trim();
  const field = params.get("field") ?? "all";
  const requested = parseId(params.get("page") ?? "1") ?? 1;

  function search(nextQ, nextField) {
    setParams(nextQ.trim() ? { q: nextQ.trim(), field: nextField } : {}, { replace: true });
  }

  function goToPage(page) {
    const next = new URLSearchParams(params);
    next.set("page", String(page));
    setParams(next);
  }

  /** 범위를 벗어난 페이지는 마지막 페이지로 맞춘다 */
  function paginate(items) {
    const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
    const page = Math.min(requested, totalPages);
    return { pageItems: items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), page, totalPages };
  }

  /** 대상 중 검색어를 포함한 것이 있으면 true. targets: { title, body, author } */
  function matches(targets) {
    if (!q) return true;
    const keys = field in targets ? [field] : Object.keys(targets);
    return keys.some((k) => String(targets[k] ?? "").toLowerCase().includes(q.toLowerCase()));
  }

  /** 본문에 검색어가 있으면 앞뒤를 잘라 보여준다 */
  function snippet(body) {
    if (!q || !body || !["all", "body"].includes(field)) return null;
    const at = body.toLowerCase().indexOf(q.toLowerCase());
    if (at < 0) return null;
    const from = Math.max(0, at - 20);
    return `${from > 0 ? "…" : ""}${body.slice(from, at + q.length + 40)}…`;
  }

  return { q, field, search, goToPage, paginate, matches, snippet };
}
