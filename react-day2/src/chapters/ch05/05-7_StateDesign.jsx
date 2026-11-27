// =====================================================================
// 📘 05-7. 올바른 상태 설계
//
// [코드 흐름]
//   1) 처음 status는 "typing" → 입력 화면
//   2) 글을 입력 → message 갱신 → canSend가 true가 되면 버튼 활성화
//   3) [보내기] → status "sending" → 입력창과 버튼 비활성화
//   4) 1.5초 뒤 status "sent" → 완료 화면
//   5) [새 메시지 쓰기] → message 비우고 "typing"으로 복귀
//
// [핵심] state는 최소한으로. 나머지(isSending, canSend)는 계산한다
//
// [바이브코딩 지시 예시]
//   지시      : "isSending, isSent를 따로 두지 말고 status 하나로
//                typing / sending / sent를 관리해 줘"
//   수정 지시 : "전송 중에 버튼이 또 눌려. sending일 때 disabled 처리해 줘"
//                "공백만 입력하면 보내기가 안 되게 해 줘"
// =====================================================================
import { useState } from "react";

export default function StateDesign() {
  // state 2개 : 입력한 글(message), 진행 단계(status)
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("typing");

  // 파생 값 : state로 계산할 수 있으므로 state로 만들지 않는다
  // === : 값이 같은지 비교 / && : 그리고 / ! : 아니다
  const isSending = status === "sending";
  const canSend = message.trim().length > 0 && !isSending;

  // 실제 서버 전송 대신 setTimeout으로 흉내 낸다
  // setTimeout(함수, 1500) : 1500밀리초(1.5초) 뒤에 함수를 한 번 실행
  function handleSend() {
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1500);
  }

  // 조건부 렌더링 : 전송 완료면 여기서 return → 아래 입력 화면은 그리지 않는다
  if (status === "sent") {
    return (
      <div className="box">
        <h3>✅ 전송 완료!</h3>
        <p>&quot;{message}&quot;</p>
        <button
          className="btn"
          style={{ marginTop: 8 }}
          onClick={() => {
            setMessage("");
            setStatus("typing");
          }}
        >
          새 메시지 쓰기
        </button>
      </div>
    );
  }

  return (
    <div className="stack">
      <div className="box stack">
        <h3>메시지 보내기</h3>
        {/* disabled={true}면 입력 · 클릭 불가. onChange로 글자를 message에 저장 */}
        <textarea
          className="input"
          rows={3}
          placeholder="메시지를 입력하세요"
          value={message}
          disabled={isSending}
          onChange={(e) => setMessage(e.target.value)}
        />
        <div className="row">
          <button
            className="btn primary"
            disabled={!canSend}
            onClick={handleSend}
          >
            {isSending ? "전송 중…" : "보내기"}
          </button>
          {/* 학습용 표시 : 현재 status 값을 눈으로 확인 */}
          <span className="badge">status: {status}</span>
        </div>
      </div>

      <div className="note">
        <h3>상태 설계 체크리스트</h3>
        <ul>
          <li>
            이 값은 시간이 지나며 바뀌는가? → 안 바뀌면 state가 아니다 (상수)
          </li>
          <li>부모에게서 props로 받는가? → state가 아니다</li>
          <li>다른 state나 props로 계산할 수 있는가? → state가 아니다</li>
          <li>남은 것만 state로 만든다. 그리고 "가장 적게" 만든다</li>
        </ul>
      </div>
    </div>
  );
}
