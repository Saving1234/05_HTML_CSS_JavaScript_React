import { getErrorMessage } from "../utils/error";

export default function ErrorMessage({ error, onRetry }) {
  return (
    <div className="error" role="alert">
      <span>{getErrorMessage(error)}</span>
      {onRetry && (
        <button type="button" className="btn" onClick={onRetry}>
          다시 시도
        </button>
      )}
    </div>
  );
}
