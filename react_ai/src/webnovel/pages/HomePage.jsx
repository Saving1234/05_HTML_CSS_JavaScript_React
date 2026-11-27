import { useEffect, useRef, useState } from 'react'
import BookCharacter from '../components/BookCharacter.jsx'
import Link from '../components/Link.jsx'
import PromptForm from '../components/PromptForm.jsx'
import { GENRE_GUIDES } from '../data/genreGuides.js'
import { PUBLISHERS } from '../data/publishers.js'
import { navigate } from '../hooks/usePath.js'
import { formatDate } from '../lib/format.js'
import { noticeStore, postStore, sortPinnedFirst } from '../stores/contentStores.js'
import { matchGenres } from '../utils/matchGenres.js'

const WAVE_MS = 900

function HomePage() {
  const [isWaving, setIsWaving] = useState(false)
  const timerRef = useRef(null)
  const notices = sortPinnedFirst(noticeStore.useStore()).slice(0, 5)
  const posts = sortPinnedFirst(postStore.useStore()).slice(0, 5)

  // 다른 화면으로 이동하면 예약해 둔 이동을 취소합니다.
  useEffect(() => () => clearTimeout(timerRef.current), [])

  // 키워드에 맞는 장르가 있으면 책 캐릭터가 손을 흔든 뒤 리포트로 이동합니다.
  const handleSearch = (prompt) => {
    const [genre] = matchGenres(prompt)
    if (!genre) return '맞는 장르가 없습니다. 아래 장르 카드에서 골라보세요.'
    if (timerRef.current !== null) return ''
    setIsWaving(true)
    timerRef.current = setTimeout(() => {
      timerRef.current = null
      setIsWaving(false)
      navigate(`/genres/${genre.id}`)
    }, WAVE_MS)
    return ''
  }

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">2026 WEBNOVEL MARKET REPORT</p>
          <h1>
            지금 팔리는 이야기의
            <br />
            설계도를 펼쳐보세요
          </h1>
          <p className="lead">
            장르별 캐릭터성·에피소드·전체 플롯·전개방식을 정리한 리포트와, 설정을 정리하는 집필실, 투고
            출판사 정보를 한곳에서.
          </p>
          <PromptForm onSubmit={handleSearch} />
        </div>
        <BookCharacter isWaving={isWaving} />
      </section>

      <section className="section">
        <div className="section-head">
          <h2>장르 리포트</h2>
          <Link to="/genres">전체 보기 →</Link>
        </div>
        <ul className="genre-grid">
          {GENRE_GUIDES.map((genre) => (
            <li key={genre.id}>
              <Link to={`/genres/${genre.id}`} className="genre-card">
                <strong>{genre.name}</strong>
                <span>{genre.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="split">
        <section className="section board-box">
          <div className="section-head">
            <h2>공지사항</h2>
            <Link to="/notice">더보기 →</Link>
          </div>
          <ul className="line-list">
            {notices.map((notice) => (
              <li key={notice.id}>
                <span className="badge">{notice.category}</span>
                <Link to={`/notice/${notice.id}`}>{notice.title}</Link>
                <time>{formatDate(notice.createdAt)}</time>
              </li>
            ))}
          </ul>
        </section>

        <section className="section board-box">
          <div className="section-head">
            <h2>게시판</h2>
            <Link to="/board">더보기 →</Link>
          </div>
          <ul className="line-list">
            {posts.map((post) => (
              <li key={post.id}>
                {post.authorRole === 'admin' ? (
                  <span className="badge badge-admin">운영자</span>
                ) : (
                  <span className="badge">{post.category}</span>
                )}
                <Link to={`/board/${post.id}`}>{post.title}</Link>
                <time>{formatDate(post.createdAt)}</time>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="section">
        <div className="section-head">
          <h2>투고 받는 출판사</h2>
          <Link to="/publishers">전체 {PUBLISHERS.length}곳 →</Link>
        </div>
        <ul className="publisher-strip">
          {PUBLISHERS.slice(0, 8).map((publisher) => (
            <li key={publisher.id}>
              <a href={publisher.url} target="_blank" rel="noreferrer">
                {publisher.name}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default HomePage
