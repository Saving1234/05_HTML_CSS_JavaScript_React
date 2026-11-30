// 비밀번호 해시 (PBKDF2). 연습용 — 브라우저 저장 방식이라 실제 보안 로그인을 대신하지 않는다.
const ITERATIONS = 100_000;

const toHex = (bytes) => Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
const fromHex = (hex) => Uint8Array.from(hex.match(/../g), (h) => parseInt(h, 16));

export function createSalt() {
  return toHex(crypto.getRandomValues(new Uint8Array(16)));
}

export async function hashPassword(password, salt) {
  // crypto.subtle은 https 또는 localhost에서만 쓸 수 있다.
  if (!globalThis.crypto?.subtle) throw new Error("insecure-context");
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: fromHex(salt), iterations: ITERATIONS },
    key,
    256,
  );
  return toHex(new Uint8Array(bits));
}
