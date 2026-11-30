// 입력값 검증 — 순수 함수만 둔다 (React · axios import 금지)

/**
 * 주소 파라미터(문자열)를 양의 정수 id로 변환한다.
 * 유효하지 않으면 null → 페이지는 요청 없이 404를 보여준다.
 *   parseId("3")   → 3
 *   parseId("abc") → null
 *   parseId("0")   → null
 *   parseId("1.5") → null
 */
export function parseId(raw) {
  if (typeof raw !== "string" || !/^\d+$/.test(raw)) return null;
  const id = Number(raw);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

/** 배열이고 비어 있지 않은지 — 빈 목록(.empty) 분기용 */
export function hasItems(value) {
  return Array.isArray(value) && value.length > 0;
}
