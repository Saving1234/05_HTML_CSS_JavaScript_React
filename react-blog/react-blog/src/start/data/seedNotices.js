// 기본 공지: 2026년 AI 관련 소식 요약(직접 작성). 원문은 출처 링크에서 확인한다.
const rows = [
  ["2026-01-12", "Anthropic, 비개발자용 에이전트 'Claude Cowork' 공개", "코딩을 모르는 사용자를 위한 데스크톱 에이전트가 연구 프리뷰로 나왔다. 사용자가 허용한 로컬 폴더에 접근해 작업하며, 출시 당시에는 macOS의 Max 구독자가 대상이었다.", "Aragon Research", "https://aragonresearch.com/anthropic-claude-cowork/"],
  ["2026-01-22", "국내 'AI 기본법' 시행, 생성형 AI 결과물 표시 의무", "인공지능기본법이 시행됐다. 생성형 AI 결과물은 AI가 만들었음을 알려야 하며, 정부는 최소 1년 이상의 과태료 계도기간을 두기로 했다.", "대한민국 정책브리핑", "https://www.korea.kr/news/policyNewsView.do?newsId=148958380"],
  ["2026-02-02", "오픈소스 에이전트 'OpenClaw' 돌풍과 보안 우려", "Clawdbot·Moltbot을 거쳐 이름을 바꾼 OpenClaw가 빠르게 확산됐다. 보안 업체들은 위험성을 경고했고, 개발자도 아직 비전문가용은 아니라고 밝혔다.", "CNBC", "https://www.cnbc.com/2026/02/02/openclaw-open-source-ai-agent-rise-controversy-clawdbot-moltbot-moltbook.html"],
  ["2026-02-05", "OpenAI, 에이전트 코딩 모델 'GPT-5.3-Codex' 출시", "코딩 성능과 추론 능력을 합친 모델로, OpenAI는 이전보다 약 25% 빨라졌다고 밝혔다. 유료 ChatGPT 요금제의 Codex 도구에서 쓸 수 있게 됐다.", "OpenAI", "https://openai.com/index/introducing-gpt-5-3-codex/"],
  ["2026-02-12", "실시간 코딩용 'GPT-5.3-Codex-Spark' 연구 프리뷰", "응답 속도에 초점을 둔 작은 코딩 모델이 공개됐다. OpenAI에 따르면 Cerebras 하드웨어에서 초당 1,000토큰 이상을 생성한다.", "OpenAI", "https://openai.com/index/introducing-gpt-5-3-codex-spark/"],
  ["2026-02", "Google 2월 AI 소식: Gemini 3.1 Pro와 Nano Banana 2", "Google의 2월 정리 글에는 Gemini 3.1 Pro 출시, 이미지 모델 Nano Banana 2, 음악 생성 모델 Lyria 3 등이 담겼다.", "Google 블로그", "https://blog.google/innovation-and-ai/products/google-ai-updates-february-2026/"],
  ["2026-03-10", "Meta, AI 에이전트 전용 SNS 'Moltbook' 인수", "Meta가 에이전트끼리 글을 주고받는 플랫폼 Moltbook의 인수를 확인했다. 공동 운영진은 Meta Superintelligence Labs에 합류한다.", "CNBC", "https://www.cnbc.com/2026/03/10/meta-social-networks-ai-agents-moltbook-acquisition.html"],
  ["2026-05-19", "Google I/O 2026: '에이전트 Gemini 시대' 선언", "기조연설에서 Gemini 3.5 Flash, Gemini Omni Flash, 상시 동작하는 개인 에이전트 Gemini Spark가 소개됐다.", "Google 블로그", "https://blog.google/innovation-and-ai/sundar-pichai-io-2026/"],
  ["2026-05-19", "Google, 개발자용 'Antigravity 2.0'과 Managed Agents 발표", "Antigravity 2.0 데스크톱 앱, Gemini API의 Managed Agents, AI Studio의 안드로이드 앱 제작 기능이 발표됐다.", "Google 블로그", "https://blog.google/innovation-and-ai/technology/developers-tools/google-io-2026-developer-highlights/"],
  ["2026-05-19", "Google 검색에 AI 에이전트 도입", "AI 모드의 기본 모델이 Gemini 3.5 Flash로 바뀌고 검색창이 AI 중심으로 개편된다. 정보 수집 에이전트는 유료 구독자부터 제공한다고 했다.", "Google 블로그", "https://blog.google/products-and-platforms/products/search/search-io-2026/"],
  ["2026-05-28", "Anthropic, 'Claude Opus 4.8' 출시", "Opus 4.7과 같은 가격의 상위 버전이다. Claude Code의 동적 워크플로 연구 프리뷰와 작업 강도 조절 기능이 함께 나왔다.", "Anthropic", "https://www.anthropic.com/news/claude-opus-4-8"],
  ["2026-06-04", "정부, 무료 한국형 AI 서비스 '모두의 AI' 추진", "과기정통부는 독자 AI 파운데이션 모델을 바탕으로 국민이 무료로 쓰는 대화형 AI 서비스를 내놓겠다고 밝혔다.", "ZDNet Korea", "https://zdnet.co.kr/view/?no=20260604170500"],
  ["2026-09-03", "SK텔레콤 \"차기 독자 모델의 핵심은 에이전트\"", "SK텔레콤은 차기 파운데이션 모델을 장시간·다중 에이전트 작업이 가능하도록 설계하고 있다고 설명했다.", "ZDNet Korea", "https://zdnet.co.kr/view/?no=20260903110401"],
  ["2026-09-22", "Anthropic, 'Claude Opus 5.5' 공개", "Claude 5.5 제품군의 첫 모델이다. Anthropic은 대부분의 작업에서 Fable 5.1에 근접하면서 Opus 5보다 운영 비용이 약 40% 낮다고 밝혔다.", "Anthropic", "https://www.anthropic.com/claude-opus-5-5"],
  ["2026-09-29", "OpenAI DevDay 2026: 20건이 넘는 발표", "GPT-6.1 Sol, 새 Pro 요금제, 'Dots' 에이전트, Agents API의 컴퓨터 사용 기능 등이 소개됐다.", "OpenAI", "https://openai.com/index/devday-2026-recap/"],
  ["2026-10-07", "Anthropic, 저비용 소형 모델 'Claude Haiku 5.5' 출시", "요약·분류처럼 대량으로 처리하는 작업용 모델이다. Anthropic은 Haiku 4.5보다 평균 약 75% 저렴하다고 밝혔다.", "Anthropic", "https://www.anthropic.com/claude-haiku-5-5"],
  ["2026-11-06", "\"'모두의 AI'는 에이전트 시대의 출발점\"", "배경훈 부총리는 공공·민간 서비스를 연결해 국민이 AI 에이전트를 쓰게 하겠다고 말했다. 3개 컨소시엄이 12월 중순 출시를 준비 중이다.", "ZDNet Korea", "https://zdnet.co.kr/view/?no=20261106152827"],
  ["2026-11-09", "Anthropic, 'Claude Fable 5.2'와 'Mythos 5.2' 공개", "두 모델은 같은 기반 모델을 쓴다. Fable은 안전장치를 두고 일반에 제공하며, Mythos는 검증된 조직에만 제공한다.", "Anthropic", "https://www.anthropic.com/claude-fable-and-mythos-5-2"],
  ["2026-11-16", "정부 \"AI 기본법, 혁신을 뒷받침하도록 보완\"", "과기정통부는 하위 법령을 보완하겠다고 밝혔다. 에이전트 AI, 피지컬 AI, AI 글래스 관련 쟁점도 검토한다.", "ZDNet Korea", "https://zdnet.co.kr/view/?no=20261116144303"],
  ["2026-11-17", "OpenAI, 'GPT-6.2 Astra·Sol' API 제공 시작", "Astra는 고난도 추론과 코딩용, Sol은 속도와 비용 효율 및 여러 단계 작업용으로 안내됐다.", "OpenAI 도움말", "https://help.openai.com/en/articles/9624314-model-release-notes"],
];

const seedNotices = rows.map(([date, title, body, sourceName, sourceUrl], i) => ({
  id: i + 1,
  date,
  title,
  body,
  sourceName,
  sourceUrl,
}));

export default seedNotices;
