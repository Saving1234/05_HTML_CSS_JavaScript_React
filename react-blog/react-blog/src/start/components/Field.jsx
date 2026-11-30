/** 라벨 + 입력 + 오류 문구. children으로 입력 요소를 넘긴다. */
export default function Field({ label, error, children }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {error && (
        <span className="field-error" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}
