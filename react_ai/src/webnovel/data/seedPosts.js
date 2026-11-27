// 게시판 더미 글. role이 admin이면 '운영자' 표시가 붙습니다.
export const BOARD_CATEGORIES = ['자유', '질문', '합평 요청', '투고 후기']

export const SEED_POSTS = [
  {
    id: 'p-2001',
    category: '자유',
    title: '게시판 이용 안내 (필독)',
    content:
      '작가님들이 서로 정보를 나누는 공간입니다.\n\n1. 다른 작가의 원고를 허락 없이 옮기지 마세요.\n2. 출판사 비방 대신 사실 위주의 후기를 남겨주세요.\n3. 합평 요청 글에는 장르와 원하는 피드백을 함께 적어주세요.',
    authorId: 'u-admin',
    authorName: '편집장',
    authorRole: 'admin',
    pinned: true,
    views: 412,
    createdAt: '2026-11-01T09:00:00.000Z',
    updatedAt: '2026-11-01T09:00:00.000Z',
  },
  {
    id: 'p-2002',
    category: '질문',
    title: '로판 1화에 남주가 꼭 나와야 할까요?',
    content:
      '빙의 로판을 준비 중인데 1화는 여주가 상황을 파악하는 장면만으로 끝납니다. 남주 등장을 3화로 미뤄도 괜찮을까요?',
    authorId: 'u-writer',
    authorName: '새벽연재',
    authorRole: 'user',
    pinned: false,
    views: 87,
    createdAt: '2026-11-24T13:20:00.000Z',
    updatedAt: '2026-11-24T13:20:00.000Z',
  },
  {
    id: 'p-2003',
    category: '투고 후기',
    title: '현판 원고 투고 3주 만에 회신 받았어요',
    content:
      '시놉시스 2장과 원고 15화를 보냈습니다. 피드백으로 초반 고구마 구간을 줄여달라는 이야기를 들었어요. 투고 준비하시는 분들께 참고가 되길 바랍니다.',
    authorId: 'u-guest-1',
    authorName: '달빛타자기',
    authorRole: 'user',
    pinned: false,
    views: 153,
    createdAt: '2026-11-22T21:05:00.000Z',
    updatedAt: '2026-11-22T21:05:00.000Z',
  },
  {
    id: 'p-2004',
    category: '합평 요청',
    title: '[무협] 1화 도입부 합평 부탁드립니다',
    content:
      '회귀 무협입니다. 첫 문단에서 주인공이 죽는 장면을 너무 길게 쓴 것 같아요. 분량을 어디까지 줄이면 좋을지 의견 부탁드립니다.',
    authorId: 'u-guest-2',
    authorName: '청운검',
    authorRole: 'user',
    pinned: false,
    views: 64,
    createdAt: '2026-11-26T08:40:00.000Z',
    updatedAt: '2026-11-26T08:40:00.000Z',
  },
  {
    id: 'p-2005',
    category: '자유',
    title: '[운영] 연말 공모전 일정을 공지사항에 정리했습니다',
    content: '공지사항 메뉴에서 출판사별 공모전·투고 일정을 확인해주세요.',
    authorId: 'u-admin',
    authorName: '편집장',
    authorRole: 'admin',
    pinned: false,
    views: 98,
    createdAt: '2026-11-25T11:00:00.000Z',
    updatedAt: '2026-11-25T11:00:00.000Z',
  },
]
