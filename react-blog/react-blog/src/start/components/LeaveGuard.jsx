import { useEffect } from "react";
import { useBlocker } from "react-router";

/** 작성 중인 내용이 있을 때(when) 다른 화면 이동 · 새로고침을 확인받는다. */
export default function LeaveGuard({ when }) {
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) => when && currentLocation.pathname !== nextLocation.pathname,
  );

  useEffect(() => {
    if (!when) return;
    const warn = (e) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [when]);

  if (blocker.state !== "blocked") return null;
  return (
    <div className="error" role="alertdialog">
      <span>작성 중인 내용이 있어요. 나가면 사라져요.</span>
      <span className="actions">
        <button type="button" className="btn" onClick={() => blocker.reset()}>
          계속 작성
        </button>
        <button type="button" className="btn" onClick={() => blocker.proceed()}>
          나가기
        </button>
      </span>
    </div>
  );
}
