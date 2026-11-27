import { createStore } from '../lib/createStore.js'
import { createId } from '../lib/format.js'
import { SEED_NOTICES } from '../data/seedNotices.js'
import { SEED_POSTS } from '../data/seedPosts.js'

// 공지사항·게시판 저장소. 지금은 localStorage에 더미 데이터를 넣어 씁니다.
// 서버를 붙이면 각 함수 안을 request('/api/notices', ...) 호출로 바꾸면 됩니다.
export const noticeStore = createStore('wn-notices', SEED_NOTICES)
export const postStore = createStore('wn-posts', SEED_POSTS)

// 고정 글이 먼저, 그다음 최신순
export function sortPinnedFirst(items) {
  return [...items].sort(
    (a, b) => Number(b.pinned) - Number(a.pinned) || b.createdAt.localeCompare(a.createdAt),
  )
}

export function addNotice(user, values) {
  if (user?.role !== 'admin') return null
  const notice = {
    id: createId('n'),
    category: values.category,
    publisher: values.publisher.trim() || '웹소설 저장소 운영팀',
    title: values.title.trim(),
    content: values.content.trim(),
    pinned: values.pinned,
    createdAt: new Date().toISOString(),
  }
  return noticeStore.set((list) => [notice, ...list]) ? notice : null
}

export function removeNotice(user, id) {
  if (user?.role !== 'admin') return false
  return noticeStore.set((list) => list.filter((notice) => notice.id !== id))
}

export function addPost(user, values) {
  if (!user) return null
  const now = new Date().toISOString()
  const post = {
    id: createId('p'),
    category: values.category,
    title: values.title.trim(),
    content: values.content.trim(),
    authorId: user.id,
    authorName: user.nickname,
    authorRole: user.role,
    pinned: user.role === 'admin' && values.pinned, // 고정은 운영자만
    views: 0,
    createdAt: now,
    updatedAt: now,
  }
  return postStore.set((list) => [post, ...list]) ? post : null
}

export const canEditPost = (user, post) => !!user && (user.id === post.authorId || user.role === 'admin')

export function updatePost(user, id, values) {
  const post = postStore.get().find((item) => item.id === id)
  if (!post || !canEditPost(user, post)) return false
  return postStore.set((list) =>
    list.map((item) =>
      item.id === id
        ? {
            ...item,
            category: values.category,
            title: values.title.trim(),
            content: values.content.trim(),
            pinned: user.role === 'admin' ? values.pinned : item.pinned,
            updatedAt: new Date().toISOString(),
          }
        : item,
    ),
  )
}

export function removePost(user, id) {
  const post = postStore.get().find((item) => item.id === id)
  if (!post || !canEditPost(user, post)) return false
  return postStore.set((list) => list.filter((item) => item.id !== id))
}

export function increaseViews(id) {
  postStore.set((list) => list.map((item) => (item.id === id ? { ...item, views: item.views + 1 } : item)))
}
