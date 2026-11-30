// 요청 오류 판별 — 순수 함수만 둔다 (요청 취소는 TanStack Query가 처리)

/** 서버가 404를 돌려준 경우 */
export function isNotFound(err) {
  return err?.response?.status === 404;
}

/** 사용자에게 보여줄 한국어 오류 문구 */
export function getErrorMessage(err) {
  if (err?.code === "ECONNABORTED") return "응답이 너무 늦어요. 잠시 후 다시 시도해 주세요.";
  if (!err?.response) return "네트워크에 연결할 수 없어요.";
  if (err.response.status >= 500) return "서버에 문제가 생겼어요.";
  return "데이터를 불러오지 못했어요.";
}
