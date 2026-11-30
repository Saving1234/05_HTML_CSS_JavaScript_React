import useAuthStore from "../store/useAuthStore";

/** 로그인한 회원. 비로그인이면 undefined */
export default function useMember() {
  return useAuthStore((s) => s.members.find((m) => m.id === s.currentId));
}
