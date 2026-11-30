// 카카오(다음) 우편번호 서비스. 필요할 때 스크립트를 한 번만 불러온다.
const SRC = "https://t1.kakaocdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js";

export function loadPostcode() {
  if (window.daum?.Postcode || document.querySelector(`script[src="${SRC}"]`)) return;
  const script = document.createElement("script");
  script.src = SRC;
  script.async = true;
  script.onerror = () => script.remove(); // 다음에 다시 시도할 수 있게
  document.head.appendChild(script);
}

/** 검색 창을 연다. 아직 불러오지 못했으면 false (팝업 차단을 피하려고 클릭 즉시 열어야 한다) */
export function openPostcode(onSelect) {
  if (!window.daum?.Postcode) {
    loadPostcode();
    return false;
  }
  new window.daum.Postcode({
    oncomplete: (data) => onSelect({ zipcode: data.zonecode, address: data.roadAddress || data.jibunAddress }),
  }).open();
  return true;
}
