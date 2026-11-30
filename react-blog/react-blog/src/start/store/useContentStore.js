import { create } from "zustand";
import { persist } from "zustand/middleware";
import useMarkStore from "./useMarkStore";
import { validateArticle } from "../utils/form";

// 회원이 쓴 게시글 · 공지. 서버가 없으므로 localStorage에 저장한다.
// 수정 · 삭제는 authorId가 일치할 때만 처리한다.

const isValid = (data) => Object.keys(validateArticle(data)).length === 0;
const clean = ({ title, body }) => ({ title: title.trim(), body: body.trim() });
const today = () => new Date().toLocaleDateString("sv-SE"); // 로컬 YYYY-MM-DD
const owns = (list, id, memberId) => list.some((a) => a.id === id && a.authorId === memberId);

const useContentStore = create(
  persist(
    (set, get) => {
      /** kind: "posts" | "notices". 성공하면 새 id, 실패하면 null */
      function add(kind, counter, memberId, data) {
        if (memberId == null || !isValid(data)) return null;
        const id = get()[counter];
        const article = { id, authorId: memberId, date: today(), ...clean(data) };
        set((s) => ({ [kind]: [article, ...s[kind]], [counter]: id + 1 }));
        return id;
      }
      function update(kind, memberId, id, data) {
        if (!owns(get()[kind], id, memberId) || !isValid(data)) return false;
        set((s) => ({ [kind]: s[kind].map((a) => (a.id === id ? { ...a, ...clean(data) } : a)) }));
        return true;
      }
      function remove(kind, memberId, id) {
        if (!owns(get()[kind], id, memberId)) return false;
        set((s) => ({ [kind]: s[kind].filter((a) => a.id !== id) }));
        return true;
      }

      return {
        posts: [], // 최신 글이 앞
        notices: [],
        nextPostId: 101, // JSONPlaceholder 글(1–100)과 겹치지 않게
        nextNoticeId: 101, // 기본 공지(1–20)와 겹치지 않게

        addPost: (memberId, data) => add("posts", "nextPostId", memberId, data),
        updatePost: (memberId, id, data) => {
          const before = get().posts.find((p) => p.id === id);
          if (!update("posts", memberId, id, data)) return false;
          const after = get().posts.find((p) => p.id === id);
          useMarkStore.getState().syncPost(after, before.body !== after.body);
          return true;
        },
        removePost: (memberId, id) => {
          if (!remove("posts", memberId, id)) return false;
          useMarkStore.getState().removePosts([id]);
          return true;
        },

        addNotice: (memberId, data) => add("notices", "nextNoticeId", memberId, data),
        updateNotice: (memberId, id, data) => update("notices", memberId, id, data),
        removeNotice: (memberId, id) => remove("notices", memberId, id),

        /** 회원 탈퇴: 그 회원의 게시글 · 공지를 모두 삭제 */
        removeByAuthor: (memberId) => {
          const postIds = get().posts.filter((p) => p.authorId === memberId).map((p) => p.id);
          set((s) => ({
            posts: s.posts.filter((p) => p.authorId !== memberId),
            notices: s.notices.filter((n) => n.authorId !== memberId),
          }));
          useMarkStore.getState().removePosts(postIds);
        },
      };
    },
    { name: "react-blog-content", version: 1 },
  ),
);

export default useContentStore;
