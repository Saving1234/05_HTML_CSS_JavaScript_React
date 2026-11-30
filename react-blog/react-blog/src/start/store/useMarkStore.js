import { create } from "zustand";
import { persist } from "zustand/middleware";

// 회원별 북마크 · 형광펜. localStorage에 저장한다.

export const HIGHLIGHT_COLORS = ["green", "blue", "yellow", "red"];
export const HIGHLIGHT_SIZES = [1, 2, 3];

const EMPTY = { bookmarks: [], highlights: {} };

function isValidRange(start, end) {
  return Number.isInteger(start) && Number.isInteger(end) && start >= 0 && end > start;
}

/** [start, end) 구간을 기존 형광펜들에서 잘라낸다. 겹치지 않는 부분은 남긴다. */
export function cutRange(marks, start, end) {
  const result = [];
  for (const m of marks) {
    if (m.end <= start || m.start >= end) {
      result.push(m);
      continue;
    }
    if (m.start < start) result.push({ ...m, end: start });
    if (m.end > end) result.push({ ...m, start: end });
  }
  return result;
}

/** 글 하나의 형광펜 목록을 교체한다. 비면 키를 지운다. */
function withPostMarks(highlights, postId, marks) {
  const next = { ...highlights };
  if (marks.length === 0) delete next[postId];
  else next[postId] = marks;
  return next;
}

/** 회원 한 명의 데이터를 바꾼다. */
function updateMember(state, memberId, change) {
  if (memberId == null) return state;
  const mine = state.byMember[memberId] ?? EMPTY;
  return { byMember: { ...state.byMember, [memberId]: { ...mine, ...change(mine) } } };
}

/** 모든 회원(이전 데이터 포함)에게 같은 변경을 적용한다. */
function updateAll(state, change) {
  const apply = (data) => ({ ...data, ...change(data) });
  return {
    byMember: Object.fromEntries(Object.entries(state.byMember).map(([id, data]) => [id, apply(data)])),
    legacy: state.legacy ? apply(state.legacy) : null,
  };
}

const toBookmark = ({ id, title, userId, authorId }) => ({ id, title, userId, authorId });

const useMarkStore = create(
  persist(
    (set) => ({
      byMember: {}, // { [memberId]: { bookmarks, highlights } }
      legacy: null, // 로그인 도입 전에 저장한 데이터 → 처음 로그인한 회원에게 옮긴다

      toggleBookmark: (memberId, post) => {
        if (!Number.isInteger(post?.id)) return;
        set((s) =>
          updateMember(s, memberId, ({ bookmarks }) => ({
            bookmarks: bookmarks.some((b) => b.id === post.id)
              ? bookmarks.filter((b) => b.id !== post.id)
              : [toBookmark(post), ...bookmarks],
          })),
        );
      },
      clearBookmarks: (memberId) => set((s) => updateMember(s, memberId, () => ({ bookmarks: [] }))),

      paintHighlight: (memberId, postId, { start, end, color, size }) => {
        if (!isValidRange(start, end)) return;
        if (!HIGHLIGHT_COLORS.includes(color) || !HIGHLIGHT_SIZES.includes(size)) return;
        set((s) =>
          updateMember(s, memberId, ({ highlights }) => {
            const marks = [...cutRange(highlights[postId] ?? [], start, end), { start, end, color, size }];
            marks.sort((a, b) => a.start - b.start);
            return { highlights: withPostMarks(highlights, postId, marks) };
          }),
        );
      },
      eraseHighlight: (memberId, postId, start, end) => {
        if (!isValidRange(start, end)) return;
        set((s) =>
          updateMember(s, memberId, ({ highlights }) => ({
            highlights: withPostMarks(highlights, postId, cutRange(highlights[postId] ?? [], start, end)),
          })),
        );
      },
      clearHighlights: (memberId, postId) =>
        set((s) => updateMember(s, memberId, ({ highlights }) => ({ highlights: withPostMarks(highlights, postId, []) }))),

      claimLegacy: (memberId) =>
        set((s) => (s.legacy ? { ...updateMember(s, memberId, () => s.legacy), legacy: null } : s)),

      /** 글 수정: 북마크 제목 갱신, 본문이 바뀌면 형광펜 삭제 */
      syncPost: (post, bodyChanged) =>
        set((s) =>
          updateAll(s, ({ bookmarks, highlights }) => ({
            bookmarks: bookmarks.map((b) => (b.id === post.id ? { ...b, title: post.title } : b)),
            highlights: bodyChanged ? withPostMarks(highlights, post.id, []) : highlights,
          })),
        ),
      removePosts: (postIds) =>
        set((s) =>
          updateAll(s, ({ bookmarks, highlights }) => ({
            bookmarks: bookmarks.filter((b) => !postIds.includes(b.id)),
            highlights: Object.fromEntries(Object.entries(highlights).filter(([id]) => !postIds.includes(Number(id)))),
          })),
        ),
      removeMember: (memberId) =>
        set((s) => {
          const byMember = { ...s.byMember };
          delete byMember[memberId];
          return { byMember };
        }),
    }),
    {
      name: "react-blog-marks",
      version: 2,
      migrate: (saved, version) =>
        version < 2
          ? { byMember: {}, legacy: { bookmarks: saved?.bookmarks ?? [], highlights: saved?.highlights ?? {} } }
          : saved,
      partialize: (s) => ({ byMember: s.byMember, legacy: s.legacy }),
    },
  ),
);

export default useMarkStore;
