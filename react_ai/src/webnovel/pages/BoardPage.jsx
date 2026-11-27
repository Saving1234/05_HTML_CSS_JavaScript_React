import { useEffect } from 'react'
import Link from '../components/Link.jsx'
import PostForm from '../components/PostForm.jsx'
import RequireLogin from '../components/RequireLogin.jsx'
import { BOARD_CATEGORIES } from '../data/seedPosts.js'
import { useAuth } from '../hooks/useAuth.js'
import { navigate, useQuery } from '../hooks/usePath.js'
import { formatDate, formatDateTime } from '../lib/format.js'
import {
  addPost,
  canEditPost,
  increaseViews,
  postStore,
  removePost,
  sortPinnedFirst,
  updatePost,
} from '../stores/contentStores.js'
import NotFoundPage from './NotFoundPage.jsx'

const PAGE_SIZE = 10
const viewedThisSession = new Set() // 새로고침 전까지 같은 글 조회수는 한 번만

function boardUrl(category, page) {
  const params = new URLSearchParams()
  if (category) params.set('category', category)
  if (page > 1) params.set('page', String(page))
  const query = params.toString()
  return query ? `/board?${query}` : '/board'
}

function Author({ post }) {
  return (
    <>
      {post.authorRole === 'admin' && <span className="badge badge-admin">운영자</span>} {post.authorName}
    </>
  )
}

function BoardList() {
  const { user } = useAuth()
  const selected = useQuery('category')
  const category = BOARD_CATEGORIES.includes(selected) ? selected : null
  const posts = sortPinnedFirst(postStore.useStore()).filter((post) => !category || post.category === category)
  const pageCount = Math.max(1, Math.ceil(posts.length / PAGE_SIZE))
  const page = Math.min(Math.max(1, Number(useQuery('page')) || 1), pageCount)
  const visible = posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <>
      <div className="section-head">
        <div>
          <p className="eyebrow">COMMUNITY</p>
          <h1 className="page-title">게시판</h1>
        </div>
        <Link to={user ? '/board/new' : `/login?next=${encodeURIComponent('/board/new')}`} className="btn btn-primary">
          글쓰기
        </Link>
      </div>
      <p className="lead">작가 회원과 운영자가 함께 쓰는 게시판입니다. 질문, 합평 요청, 투고 후기를 나눠보세요.</p>

      <div className="genre-tabs" role="group" aria-label="분류">
        <Link to="/board" className={`chip ${category ? '' : 'is-current'}`}>
          전체
        </Link>
        {BOARD_CATEGORIES.map((item) => (
          <Link key={item} to={boardUrl(item, 1)} className={`chip ${item === category ? 'is-current' : ''}`}>
            {item}
          </Link>
        ))}
      </div>

      <table className="board-table">
        <thead>
          <tr>
            <th scope="col">분류</th>
            <th scope="col">제목</th>
            <th scope="col">작성자</th>
            <th scope="col">작성일</th>
            <th scope="col">조회</th>
          </tr>
        </thead>
        <tbody>
          {visible.map((post) => (
            <tr key={post.id} className={post.pinned ? 'is-pinned' : ''}>
              <td>
                <span className="badge">{post.pinned ? '고정' : post.category}</span>
              </td>
              <td className="title-cell">
                <Link to={`/board/${post.id}`}>{post.title}</Link>
              </td>
              <td>
                <Author post={post} />
              </td>
              <td>{formatDate(post.createdAt)}</td>
              <td>{post.views}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {posts.length === 0 && <p className="empty">아직 글이 없습니다. 첫 글을 남겨보세요.</p>}

      {pageCount > 1 && (
        <nav className="pagination" aria-label="페이지">
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
            <Link key={n} to={boardUrl(category, n)} className={`chip ${n === page ? 'is-current' : ''}`}>
              {n}
            </Link>
          ))}
        </nav>
      )}
    </>
  )
}

function BoardDetail({ id }) {
  const { user } = useAuth()
  const post = postStore.useStore().find((item) => item.id === id)

  useEffect(() => {
    if (viewedThisSession.has(id)) return
    viewedThisSession.add(id)
    increaseViews(id)
  }, [id])

  if (!post) return <NotFoundPage message="삭제되었거나 없는 글입니다." />

  const handleRemove = () => {
    if (!window.confirm('이 글을 삭제할까요? 되돌릴 수 없습니다.')) return
    if (removePost(user, post.id)) navigate('/board')
  }

  return (
    <article className="post-detail">
      <nav className="breadcrumb" aria-label="현재 위치">
        <Link to="/board">게시판</Link> / <span>{post.category}</span>
      </nav>
      <h1 className="page-title">{post.title}</h1>
      <p className="post-meta">
        <Author post={post} /> · {formatDateTime(post.createdAt)}
        {post.updatedAt !== post.createdAt && ' (수정됨)'} · 조회 {post.views}
      </p>
      <div className="post-body">{post.content}</div>
      <div className="button-row">
        <Link to="/board" className="btn">
          목록
        </Link>
        {canEditPost(user, post) && (
          <>
            <Link to={`/board/${post.id}/edit`} className="btn">
              수정
            </Link>
            <button type="button" className="btn danger" onClick={handleRemove}>
              삭제
            </button>
          </>
        )}
      </div>
    </article>
  )
}

function BoardWrite() {
  const { user, isAdmin } = useAuth()
  return (
    <RequireLogin message="게시판 글쓰기는 회원만 할 수 있습니다.">
      <h1 className="page-title">글쓰기</h1>
      <PostForm
        categories={BOARD_CATEGORIES}
        canPin={isAdmin}
        submitLabel="등록"
        onSubmit={(values) => {
          const post = addPost(user, values)
          if (post) navigate(`/board/${post.id}`, { replace: true })
          return !!post
        }}
        onCancel={() => navigate('/board')}
      />
    </RequireLogin>
  )
}

function BoardEdit({ id }) {
  const { user, isAdmin } = useAuth()
  const post = postStore.useStore().find((item) => item.id === id)
  if (!post) return <NotFoundPage message="삭제되었거나 없는 글입니다." />

  return (
    <RequireLogin>
      {canEditPost(user, post) ? (
        <>
          <h1 className="page-title">글 수정</h1>
          <PostForm
            categories={BOARD_CATEGORIES}
            initial={{ category: post.category, title: post.title, content: post.content, pinned: post.pinned }}
            canPin={isAdmin}
            submitLabel="수정 완료"
            onSubmit={(values) => {
              const ok = updatePost(user, post.id, values)
              if (ok) navigate(`/board/${post.id}`, { replace: true })
              return ok
            }}
            onCancel={() => navigate(`/board/${post.id}`)}
          />
        </>
      ) : (
        <section className="gate">
          <h2>수정 권한이 없습니다</h2>
          <p>글쓴이 또는 운영자만 수정할 수 있습니다.</p>
        </section>
      )}
    </RequireLogin>
  )
}

// /board, /board/new, /board/{id}, /board/{id}/edit
function BoardPage({ id, action }) {
  let content = <BoardList />
  if (id === 'new') content = <BoardWrite />
  else if (id && action === 'edit') content = <BoardEdit id={id} />
  else if (id && !action) content = <BoardDetail id={id} />
  else if (id) content = <NotFoundPage />
  return <section className="page">{content}</section>
}

export default BoardPage
