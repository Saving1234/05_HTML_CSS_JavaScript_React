import { create } from "zustand";
import { persist } from "zustand/middleware";
import useContentStore from "./useContentStore";
import useMarkStore from "./useMarkStore";
import { createSalt, hashPassword } from "../lib/password";
import { normalizeEmail, validateMember, validateNewPassword } from "../utils/form";

// 회원 · 로그인 상태. 비밀번호는 해시만 저장한다.
// action은 성공하면 null, 실패하면 화면에 보여줄 오류 문구를 돌려준다.

const SECURE_ERROR = "이 주소에서는 비밀번호를 처리할 수 없어요. https 또는 localhost로 접속해 주세요.";
const INVALID = "입력한 내용을 다시 확인해 주세요.";

const pickProfile = (v) => ({
  name: v.name.trim(),
  gender: v.gender,
  nickname: v.nickname.trim(),
  email: normalizeEmail(v.email),
  phone: v.phone,
  zipcode: v.zipcode.trim(),
  address: v.address.trim(),
  addressDetail: v.addressDetail.trim(),
});

const hasError = (errors) => Object.keys(errors).length > 0;

async function matches(member, password) {
  return (await hashPassword(password, member.salt)) === member.passwordHash;
}

const useAuthStore = create(
  persist(
    (set, get) => {
      const current = () => get().members.find((m) => m.id === get().currentId);

      function startSession(memberId) {
        set({ currentId: memberId });
        useMarkStore.getState().claimLegacy(memberId);
      }

      return {
        members: [],
        currentId: null,
        nextMemberId: 1,

        signup: async (values) => {
          const invalid = () =>
            !values.agreed ||
            hasError(validateMember(values, get().members)) ||
            hasError(validateNewPassword(values.password, values.passwordConfirm));
          if (invalid()) return INVALID;
          try {
            const salt = createSalt();
            const passwordHash = await hashPassword(values.password, salt);
            if (invalid()) return INVALID; // 해시하는 동안 같은 이메일이 가입됐을 수 있다
            const id = get().nextMemberId;
            const member = { id, ...pickProfile(values), salt, passwordHash, agreedAt: new Date().toISOString() };
            set((s) => ({ members: [...s.members, member], nextMemberId: id + 1 }));
            startSession(id);
            return null;
          } catch {
            return SECURE_ERROR;
          }
        },

        login: async (email, password) => {
          const member = get().members.find((m) => m.email === normalizeEmail(email));
          try {
            if (!member || !(await matches(member, password))) return "이메일 또는 비밀번호가 맞지 않아요.";
          } catch {
            return SECURE_ERROR;
          }
          startSession(member.id);
          return null;
        },

        logout: () => set({ currentId: null }),

        updateProfile: (values) => {
          const me = current();
          if (!me || hasError(validateMember(values, get().members, me.id))) return INVALID;
          set((s) => ({ members: s.members.map((m) => (m.id === me.id ? { ...m, ...pickProfile(values) } : m)) }));
          return null;
        },

        changePassword: async (oldPassword, password, passwordConfirm) => {
          const me = current();
          if (!me || hasError(validateNewPassword(password, passwordConfirm))) return INVALID;
          try {
            if (!(await matches(me, oldPassword))) return "현재 비밀번호가 맞지 않아요.";
            const salt = createSalt();
            const passwordHash = await hashPassword(password, salt);
            set((s) => ({ members: s.members.map((m) => (m.id === me.id ? { ...m, salt, passwordHash } : m)) }));
            return null;
          } catch {
            return SECURE_ERROR;
          }
        },

        withdraw: async (password) => {
          const me = current();
          if (!me) return INVALID;
          try {
            if (!(await matches(me, password))) return "비밀번호가 맞지 않아요.";
          } catch {
            return SECURE_ERROR;
          }
          useContentStore.getState().removeByAuthor(me.id);
          useMarkStore.getState().removeMember(me.id);
          set((s) => ({ members: s.members.filter((m) => m.id !== me.id), currentId: null }));
          return null;
        },
      };
    },
    { name: "react-blog-auth", version: 1 },
  ),
);

export default useAuthStore;
