import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";

/** 쿼리의 오프라인 대기 · 로딩 · 오류 화면. 성공이면 아무것도 그리지 않는다. (404 분기는 페이지에서) */
export default function QueryStatus({ query, loadingText }) {
  if (query.isPending && query.fetchStatus === "paused") {
    return <p className="notice">오프라인이에요. 연결되면 자동으로 불러와요.</p>;
  }
  if (query.isPending) return <Loading text={loadingText} />;
  if (query.isError) return <ErrorMessage error={query.error} onRetry={() => query.refetch()} />;
  return null;
}
