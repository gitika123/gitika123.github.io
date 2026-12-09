// Presentation copy and diagram data for the dark version. Every fact comes from site.ts.
import { profile, projects } from './site';

export const nav = [
  { href: '#ask', label: 'Ask' },
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#stack', label: 'Stack' },
  { href: '#research', label: 'Research' },
  { href: '#contact', label: 'Contact' },
];

export const hero = {
  chip: 'currently · software engineer @ fetch.ai',
  lines: [
    { cls: 'l1', html: 'AI agents in <em>production</em>.' },
    { cls: 'l3', html: 'Backends under load.' },
    { cls: 'l4', html: 'Research in print.' },
  ],
  status: 'Open to full-time roles',
  // The hero panel is one project: LifeLink. Every cell below describes it.
  cells: [
    { k: 'Project', v: 'LifeLink · blood coordination' },
    { k: 'Award', v: '1st place · UC Berkeley AI Hackathon' },
    { k: 'Stack', v: 'Python · Fetch.ai uAgents · MCP · MongoDB' },
    { k: 'Guarantee', v: 'Double allocation impossible' },
  ],
  chips: ['1st of 400+ projects', 'Deterministic rules, not LLM guesses'],
  stats: [
    { value: 20, suffix: '+', label: 'production AI agent services' },
    { text: '1st', label: 'UC Berkeley AI Hackathon' },
    { value: 4, suffix: '', label: 'hackathon wins and finals' },
    { value: 20, suffix: '+', label: 'projects built' },
  ],
};

export const sections = {
  ask: { eyebrow: 'Ask', title: 'Ask my <em>profile</em> anything.', lede: 'A small retriever over the facts on this page. Pick a question or type one.' },
  work: { eyebrow: 'Selected work', title: 'Projects that <em>hold</em> up under load.', lede: `${projects.length} projects up front, each with its architecture drawn beside it.` },
  patterns: { eyebrow: 'Reliability patterns', title: 'What I reach for when <em>things</em> break.', lede: 'Six small loops, each one a failure mode I have handled in a real service.' },
  experience: { eyebrow: 'Experience · Education', title: 'Where I have <em>shipped</em>.', lede: 'Two jobs, one research role and two degrees, newest first.' },
  awards: { eyebrow: 'Awards · Certifications', title: 'Wins and <em>credentials</em>.', lede: 'Placements and certifications, in case they matter to you.' },
  stack: { eyebrow: 'Stack', title: 'Tools I build <em>with</em>.', lede: 'Grouped by what each one is for.' },
  research: { eyebrow: 'Research', title: 'Research, <em>written</em> down.', lede: 'Two IEEE papers and my master\'s project on bilingual video captioning, which I am extending for a journal.' },
  contact: {
    eyebrow: 'Contact',
    title: 'Let\'s fix something <em>hard</em>.',
    lede: 'Hiring for software engineering, backend, AI/ML, SDET or data engineering? I would love to hear about it. Email is the fastest way to reach me.',
  },
};

export const motto = 'Ship fast. Test everything. Let the metrics decide.';

// ---------- Ask about me ----------
export type QA = { q: string; keys: string[]; a: string; src: string; href: string };

const roles = 'software engineering, backend, AI/ML engineering, SDET and data engineering roles';

export const qa: QA[] = [
  {
    q: 'Who are you?',
    keys: ['who', 'you', 'gitika', 'about', 'introduce', 'yourself', 'background', 'engineer', 'summary', 'tell'],
    a: 'I am Gitika Rath, a software engineer at Fetch.ai building production AI agents. Before that I built Spring Boot backends at Capgemini and researched vision-language models at SJSU. I have an M.S. in Computer Science from San Jose State and two IEEE papers.',
    src: 'About', href: '#about',
  },
  {
    q: 'What are you working on now?',
    keys: ['now', 'currently', 'working', 'current', 'doing', 'fetch', 'fetchai', 'agents', 'welcome', 'week', 'clover'],
    a: 'I am a Junior Software Engineer at Fetch.ai (Aug 2026 to now). I build Python AI agents with LangGraph, LangChain, Fetch.ai uAgents, MCP tools and PostgreSQL, and I have shipped 20+ production agent services. They ran Welcome Weeks at SJSU, CSU Long Beach, UC Santa Cruz, UC Riverside and UC Irvine (campus navigators, CoursePilot course planning, events, clubs and scavenger hunts), and hackathons like MHacks and LA Hacks (submission, registration and investor showdown agents). The agents ship with Docker, GitHub Actions and Pytest suites. I am also building the Clover OAuth payments integration for Fetch Business, which is in progress, and I demo the agents at campus events and turn feedback into fixes.',
    src: 'Experience · Fetch.ai', href: '#experience',
  },
  {
    q: 'What roles are you looking for?',
    keys: ['roles', 'role', 'looking', 'open', 'hiring', 'job', 'jobs', 'relocate', 'relocation', 'available', 'availability', 'position', 'want', 'seeking', 'sdet', 'data', 'ml'],
    a: `Full-time ${roles}. I am based in the San Francisco Bay Area and open to relocate.`,
    src: 'Contact', href: '#contact',
  },
  {
    q: 'What is your strongest backend work?',
    keys: ['backend', 'strongest', 'best', 'latency', 'clickhouse', 'performance', 'fast', 'faster', 'api', 'apis', 'dashboard', 'optimize', 'speed', 'scale'],
    a: 'Two pieces. At Fetch.ai I built the reusable LA Hacks submission engine: about 10.6K lines of Python with PostgreSQL as the source of truth, a Notion outbox, 129 tests and two promoted releases. At Capgemini I modernized a legacy pricing platform with test-first Spring Boot REST APIs that made enterprise quotes 40% faster, and integrated it with third-party APIs.',
    src: 'Experience', href: '#experience',
  },
  {
    q: 'Tell me about LifeLink.',
    keys: ['lifelink', 'hackathon', 'berkeley', 'blood', 'won', 'win', 'award', 'first', 'place', 'multi', 'multiagent', 'project', 'proud'],
    a: 'LifeLink took 1st place in the Fetch.ai track at the UC Berkeley AI Hackathon 2026, out of 400+ projects. 13+ specialized agents handle hospital intake, inventory discovery, allocation, payment, courier and custody when a hospital needs blood urgently. Critical decisions are deterministic rules, not LLM guesses, and atomic MongoDB allocation plus hash-chained delivery receipts make double allocation impossible.',
    src: 'Selected work · LifeLink', href: '#work',
  },
  {
    q: 'How do you handle outages and duplicates?',
    keys: ['reliability', 'reliable', 'outage', 'outages', 'outbox', 'failure', 'failures', 'fail', 'retry', 'retries', 'circuit', 'breaker', 'duplicate', 'duplicates', 'concurrent', 'concurrency', 'locks', 'lock', 'resilient', 'recover', 'idempotent', 'idempotency'],
    a: 'In my Fetch.ai agents PostgreSQL is the source of truth. Message-ID deduplication and atomic, patch-only session updates mean a message delivered twice, or two pods racing, never double-writes or loses an update, and row-level locks serialize concurrent claims on the same record. An outbox syncs submissions to Notion, so a third-party outage never loses data, and when a model or tool call fails a deterministic fallback still gives the user a valid answer.',
    src: 'Experience · Fetch.ai', href: '#experience',
  },
  {
    q: 'Have you built retrieval or RAG?',
    keys: ['rag', 'retrieval', 'search', 'vector', 'vectors', 'embeddings', 'faiss', 'pgvector', 'bm25', 'inbox', 'angel', 'cited', 'citations', 'email', 'qdrant', 'chromadb'],
    a: 'Yes. At Fetch.ai I built a PGVector FAQ retriever, ChromaDB semantic search and a BM25 plus FAISS hybrid retriever for different agents. Inbox Angel answers questions over thousands of threaded emails with cited answers and cut manual search by 90% in the demo workflow. The 26 checks every scout claim against real data over 2,100+ player vectors in Qdrant.',
    src: 'Selected work', href: '#work',
  },
  {
    q: 'What research have you published?',
    keys: ['research', 'paper', 'papers', 'ieee', 'publication', 'publications', 'published', 'captioning', 'vibe', 'cap', 'emotion', 'bleu', 'hindi', 'thesis', 'scholarworks', 'journal', 'video'],
    a: 'Two IEEE papers: VIBE-CAP on vision-language baselines for image captioning (IEEE ETAACT 2026), and a hybrid MAELM approach to emotion detection from speech and facial expressions (IEEE ICIMIA 2023). My SJSU master\'s project, "Bilingual Video Captioning: Extending Vision-Language Models for English and Hindi", is on SJSU ScholarWorks: CLIP features bridged to mBART-50 and mT5 through a Q-Former, improving Hindi BLEU-4 from 0.36 to 0.46. I am extending that work for a journal publication.',
    src: 'Research', href: '#research',
  },
  {
    q: 'How do you test and debug?',
    keys: ['testing', 'test', 'tests', 'pytest', 'quality', 'debug', 'debugging', 'bugs', 'bug', 'logging', 'observability', 'monitoring', 'tdd', 'qa', 'selenium', 'automation'],
    a: 'Tests ship with the code. My UC Santa Cruz and UC Riverside campus agents carry 275 Pytest cases plus staging end-to-end flows, and I traced 50+ platform and agent bugs with structured logs into a severity-ranked backlog. At Capgemini I wrote tests first, kept 1,000+ Selenium and Java automation scripts healthy and ran 300+ Jenkins regression checks per release.',
    src: 'Experience', href: '#experience',
  },
  {
    q: 'Where did you study?',
    keys: ['education', 'school', 'degree', 'university', 'college', 'gpa', 'study', 'studied', 'masters', 'master', 'sjsu', 'san', 'jose', 'btech', 'courses', 'coursework'],
    a: 'M.S. in Computer Science at San Jose State University (GPA 3.59), with Distributed Systems, Big Data, Machine Learning and Software Engineering. Before that, a B.Tech. in Computer Science at MLR Institute of Technology and Management.',
    src: 'Experience · Education', href: '#experience',
  },
  {
    q: 'What is your tech stack?',
    keys: ['stack', 'languages', 'language', 'tools', 'tech', 'technologies', 'python', 'java', 'typescript', 'aws', 'terraform', 'docker', 'skills', 'skill', 'postgresql', 'postgres', 'cloud', 'know', 'go', 'kafka'],
    a: 'Languages: Python, Go, Java, TypeScript, SQL and C++. AI and agents: LangGraph, LangChain, Fetch.ai uAgents, MCP, RAG and PyTorch. Backend: FastAPI, Spring Boot and Kafka. Data: PostgreSQL, ClickHouse, Snowflake, MongoDB, DynamoDB and Neo4j. Cloud and testing: AWS, Terraform, Docker, GitHub Actions, Jenkins, Pytest, Playwright and Selenium.',
    src: 'Stack', href: '#stack',
  },
  {
    q: 'What did you do at Capgemini?',
    keys: ['capgemini', 'spring', 'enterprise', 'jenkins', 'vmware', 'pricing', 'regression', 'quote', 'oncall', 'junit'],
    a: 'On a VMware client engagement I modernized a legacy pricing platform with test-first Spring Boot REST APIs, making quotes 40% faster. I automated release validation with 300+ Jenkins regression checks, saving 40 hours per release, and took on-call production support that lowered recurring defects by 18%.',
    src: 'Experience · Capgemini', href: '#experience',
  },
  {
    q: 'What else have you won?',
    keys: ['awards', 'hackathons', 'wins', 'second', 'fourth', 'finalist', 'house', 'rules', 'billproof', 'fireworks', 'nace', 'the26', '26'],
    a: '1st place in the Fetch.ai track at UC Berkeley AI Hackathon 2026 (LifeLink), 2nd place at the Sports World Cup Hackathon 2026 (The 26), 4th place at a Fireworks AI hackathon (House Rules) and finalist, one of 17 teams, at the Nace AI Drexathon 2026 (BillProof).',
    src: 'Awards', href: '#awards',
  },
  {
    q: 'How can I contact you?',
    keys: ['contact', 'email', 'reach', 'resume', 'cv', 'linkedin', 'github', 'hire', 'message', 'touch', 'talk', 'connect'],
    a: `Email me at ${profile.email}, or find me on LinkedIn and GitHub. My résumé is one click away in the contact section.`,
    src: 'Contact', href: '#contact',
  },
];

export const askChips = [
  'What are you working on now?',
  'Tell me about LifeLink.',
  'How do you handle outages and duplicates?',
  'What is your strongest backend work?',
  'What research have you published?',
  'What else have you won?',
  'What roles are you looking for?',
];

export const askFallback = `I do not have an answer for that on this page. Email me at ${profile.email} and I will reply.`;

// ---------- Mini architecture diagrams ----------
export type DNode = { id: string; x: number; y: number; w: number; label: string; sub?: string; tone?: 'a' | 'b' | 'c' | 'd'; dash?: boolean };
export type DEdge = [string, string, ('dash' | 'flow')?];
export type Diagram = {
  head: string; nodes: DNode[]; edges: DEdge[]; notes?: { x: number; y: number; t: string; anchor?: 'start' | 'middle' | 'end' }[];
};

export const diagrams: Record<string, Diagram> = {
  LifeLink: {
    head: 'UAGENTS · MCP · MONGODB ATLAS · STRIPE',
    nodes: [
      { id: 'o', x: 240, y: 34, w: 110, label: 'Orchestrator', sub: 'deterministic rules', tone: 'b' },
      { id: 'h', x: 62, y: 112, w: 84, label: 'Hospital', sub: 'intake', tone: 'a' },
      { id: 'i', x: 182, y: 112, w: 84, label: 'Inventory', sub: 'discovery', tone: 'a' },
      { id: 'c', x: 302, y: 112, w: 84, label: 'Courier', sub: 'dispatch', tone: 'a' },
      { id: 'k', x: 422, y: 112, w: 84, label: 'Custody', sub: 'hash-chained', tone: 'c' },
    ],
    edges: [['o', 'h'], ['o', 'i'], ['o', 'c'], ['o', 'k'], ['h', 'i', 'flow'], ['i', 'c', 'flow'], ['c', 'k', 'flow']],
    notes: [{ x: 240, y: 154, t: 'atomic MongoDB allocation · double allocation impossible', anchor: 'middle' }],
  },
  'The 26': {
    head: 'QDRANT · LYZR AI · ENKRYPT AI · REACT',
    nodes: [
      { id: 's1', x: 48, y: 30, w: 72, label: 'Scout 1' }, { id: 's2', x: 144, y: 30, w: 72, label: 'Scout 2' },
      { id: 's3', x: 240, y: 30, w: 72, label: 'Scout 3' }, { id: 's4', x: 336, y: 30, w: 72, label: 'Scout 4' },
      { id: 's5', x: 432, y: 30, w: 72, label: 'Scout 5' },
      { id: 'd', x: 78, y: 118, w: 112, label: 'Match data', sub: '2,100+ player vectors', dash: true },
      { id: 'v', x: 240, y: 118, w: 84, label: 'Vote', sub: 'debate', tone: 'b' },
      { id: 'q', x: 392, y: 118, w: 116, label: 'Squad of 26', tone: 'c' },
    ],
    edges: [['s1', 'v', 'flow'], ['s2', 'v', 'flow'], ['s3', 'v', 'flow'], ['s4', 'v', 'flow'], ['s5', 'v', 'flow'], ['d', 'v', 'dash'], ['v', 'q', 'flow']],
  },
  LedgerHA: {
    head: 'TERRAFORM · AWS RDS · FASTAPI',
    nodes: [
      { id: 'f', x: 64, y: 80, w: 84, label: 'FastAPI', sub: 'order ledger', tone: 'a' },
      { id: 'p', x: 230, y: 40, w: 112, label: 'RDS primary', sub: 'AZ one', tone: 'b' },
      { id: 's', x: 230, y: 120, w: 112, label: 'RDS standby', sub: 'AZ two', tone: 'b' },
      { id: 't', x: 412, y: 80, w: 96, label: 'Terraform', sub: 'all infra', dash: true },
    ],
    edges: [['f', 'p', 'flow'], ['p', 's', 'flow'], ['t', 'p', 'dash'], ['t', 's', 'dash']],
    notes: [{ x: 246, y: 82, t: 'failover drill', anchor: 'start' }],
  },
  'Inbox Angel': {
    head: 'FASTAPI · POSTGRESQL · GROQ · LETTA',
    nodes: [
      { id: 'q', x: 52, y: 70, w: 76, label: 'Question', tone: 'a' },
      { id: 'r', x: 170, y: 70, w: 90, label: 'Retrieve', sub: 'email threads', tone: 'b' },
      { id: 'c', x: 296, y: 70, w: 84, label: 'Cite', sub: 'source-grounded', tone: 'b' },
      { id: 'a', x: 420, y: 70, w: 84, label: 'Answer', sub: 'with sources', tone: 'c' },
      { id: 'd', x: 170, y: 128, w: 90, label: 'PostgreSQL', dash: true },
    ],
    edges: [['q', 'r', 'flow'], ['r', 'c', 'flow'], ['c', 'a', 'flow'], ['d', 'r', 'dash']],
  },
  Baton: {
    head: 'NEXT.JS · NEO4J · VECTOR SEARCH',
    nodes: [
      { id: 'i', x: 58, y: 42, w: 84, label: 'Interviews' }, { id: 'd', x: 58, y: 118, w: 84, label: 'Documents' },
      { id: 'g', x: 210, y: 80, w: 112, label: 'Knowledge graph', sub: 'provenance', tone: 'b' },
      { id: 'x', x: 392, y: 42, w: 108, label: 'Contradictions', sub: 'detected', tone: 'a' },
      { id: 'e', x: 392, y: 118, w: 108, label: 'Refuse / escalate', tone: 'c', dash: true },
    ],
    edges: [['i', 'g', 'flow'], ['d', 'g', 'flow'], ['g', 'x', 'flow'], ['g', 'e', 'dash']],
  },
  DashTrack: {
    head: 'FASTAPI · WEBSOCKETS · POSTGRESQL · LEAFLET',
    nodes: [
      { id: 'o', x: 52, y: 78, w: 70, label: 'Order', tone: 'a' },
      { id: 'a', x: 160, y: 78, w: 76, label: 'FastAPI', tone: 'b' },
      { id: 'p', x: 292, y: 42, w: 110, label: 'Nearest partner', sub: 'haversine', tone: 'b' },
      { id: 'l', x: 420, y: 90, w: 96, label: 'Live tracking', sub: 'WebSockets', tone: 'c' },
      { id: 'm', x: 292, y: 126, w: 96, label: 'Menu cache', sub: 'TTL', dash: true },
    ],
    edges: [['o', 'a', 'flow'], ['a', 'p', 'flow'], ['p', 'l', 'flow'], ['a', 'm', 'dash']],
  },
  ApplyBoard: {
    head: 'LAMBDA · DYNAMODB · AWS SAM · X-RAY',
    nodes: [
      { id: 'c', x: 58, y: 36, w: 80, label: 'Cognito', sub: 'auth', dash: true },
      { id: 'g', x: 150, y: 90, w: 96, label: 'API Gateway', tone: 'a' },
      { id: 'l', x: 290, y: 90, w: 92, label: 'Lambda', sub: '6 handlers', tone: 'b' },
      { id: 'd', x: 420, y: 90, w: 96, label: 'DynamoDB', sub: 'single table · GSI', tone: 'c' },
      { id: 'x', x: 290, y: 140, w: 76, label: 'X-Ray', dash: true },
    ],
    edges: [['c', 'g', 'dash'], ['g', 'l', 'flow'], ['l', 'd', 'flow'], ['l', 'x', 'dash']],
  },
  'Concurrent KV store': {
    head: 'C++20 · WAL · MUTEXES',
    nodes: [
      { id: 'c', x: 62, y: 80, w: 92, label: 'Writers', sub: 'put · get · delete', tone: 'a' },
      { id: 'h', x: 220, y: 42, w: 96, label: 'Hash index', tone: 'b' },
      { id: 'w', x: 220, y: 120, w: 112, label: 'Write-ahead log', tone: 'b' },
      { id: 'r', x: 404, y: 80, w: 108, label: 'Crash recovery', sub: 'replay the log', tone: 'c', dash: true },
    ],
    edges: [['c', 'h', 'flow'], ['c', 'w', 'flow'], ['w', 'r', 'dash'], ['h', 'r', 'dash']],
  },
  'House Rules': {
    head: 'FIREWORKS AI · NVIDIA NEMOTRON',
    nodes: [
      { id: 'm', x: 50, y: 80, w: 76, label: 'Message', tone: 'a' },
      { id: 'r', x: 162, y: 80, w: 84, label: 'Rule gate', sub: 'normalize', tone: 'b' },
      { id: 'n', x: 292, y: 40, w: 112, label: 'Tuned Nano', sub: 'specialist', tone: 'b' },
      { id: 'u', x: 292, y: 124, w: 112, label: 'Ultra 550B', sub: '3.2% gray zone', dash: true },
      { id: 'v', x: 438, y: 80, w: 84, label: 'Verdict', sub: 'route logged', tone: 'c' },
    ],
    edges: [['m', 'r', 'flow'], ['r', 'n', 'flow'], ['n', 'u', 'dash'], ['n', 'v', 'flow'], ['u', 'v', 'dash']],
  },
  BillProof: {
    head: 'PYTHON · FASTAPI · NACE DREX',
    nodes: [
      { id: 'p', x: 52, y: 80, w: 80, label: 'Packet', sub: 'bill · prior auth', tone: 'a' },
      { id: 'x', x: 172, y: 40, w: 96, label: 'Extract', sub: 'cited pages', tone: 'b' },
      { id: 'd', x: 172, y: 122, w: 96, label: 'Drex', sub: 'typed questions', tone: 'b' },
      { id: 'c', x: 310, y: 80, w: 100, label: 'Rules in code', sub: 'fees · limits', tone: 'b' },
      { id: 'v', x: 446, y: 80, w: 84, label: 'Verdict', sub: 'appeal draft', tone: 'c' },
    ],
    edges: [['p', 'x', 'flow'], ['p', 'd', 'flow'], ['x', 'c', 'flow'], ['d', 'c', 'flow'], ['c', 'v', 'flow']],
  },
  SandStorm: {
    head: 'DAYTONA · BRAINTRUST · PLAYWRIGHT',
    nodes: [
      { id: 'a', x: 56, y: 80, w: 88, label: 'Candidate', sub: 'AI-built change', tone: 'a' },
      { id: 's1', x: 200, y: 34, w: 96, label: 'Sandbox 1' }, { id: 's2', x: 200, y: 80, w: 96, label: 'Sandbox 2' },
      { id: 's3', x: 200, y: 126, w: 96, label: 'up to 4', dash: true },
      { id: 'g', x: 344, y: 80, w: 100, label: 'Merge gate', sub: 'Braintrust traces', tone: 'b' },
      { id: 'm', x: 462, y: 80, w: 70, label: 'Merge', tone: 'c' },
    ],
    edges: [['a', 's1', 'flow'], ['a', 's2', 'flow'], ['a', 's3', 'dash'], ['s1', 'g', 'flow'], ['s2', 'g', 'flow'], ['s3', 'g', 'dash'], ['g', 'm', 'flow']],
  },
  Cadence: {
    head: 'PYTHON · NUMPY · PYGAME',
    nodes: [
      { id: 'f', x: 52, y: 80, w: 76, label: '.cad file', tone: 'a' },
      { id: 'l', x: 160, y: 80, w: 76, label: 'Lexer', tone: 'b' },
      { id: 'p', x: 268, y: 80, w: 76, label: 'Parser', sub: 'recursive descent', tone: 'b' },
      { id: 'i', x: 384, y: 80, w: 92, label: 'Interpreter', sub: 'tracks in time', tone: 'c' },
      { id: 's', x: 268, y: 136, w: 112, label: 'Hot swap on save', dash: true },
    ],
    edges: [['f', 'l', 'flow'], ['l', 'p', 'flow'], ['p', 'i', 'flow'], ['f', 's', 'dash'], ['s', 'i', 'dash']],
  },
  'Signal Squad': {
    head: 'TYPESCRIPT · CANVAS · WEB AUDIO',
    nodes: [
      { id: 'p', x: 60, y: 40, w: 84, label: 'Player', tone: 'a' },
      { id: 'a', x: 60, y: 122, w: 96, label: 'AI squadmate', sub: 'autonomous', tone: 'b' },
      { id: 'g', x: 236, y: 80, w: 96, label: 'Game loop', tone: 'b' },
      { id: 'c', x: 410, y: 40, w: 100, label: 'Collisions', tone: 'c' },
      { id: 'd', x: 410, y: 122, w: 100, label: 'Difficulty', sub: 'scales up', tone: 'c' },
    ],
    edges: [['p', 'g', 'flow'], ['a', 'g', 'flow'], ['g', 'c', 'flow'], ['g', 'd', 'flow']],
  },
  'Sensor integrity tool': {
    head: 'PYTHON · NUMPY · PANDAS',
    nodes: [
      { id: 'g', x: 52, y: 42, w: 70, label: 'GPS' }, { id: 'l', x: 52, y: 118, w: 70, label: 'LiDAR' },
      { id: 'v', x: 206, y: 80, w: 104, label: 'Validate', sub: 'integrity checks', tone: 'b' },
      { id: 'a', x: 388, y: 42, w: 112, label: '5 GPS anomalies', tone: 'c' },
      { id: 'f', x: 388, y: 118, w: 112, label: '2 invalid frames', tone: 'c' },
    ],
    edges: [['g', 'v', 'flow'], ['l', 'v', 'flow'], ['v', 'a', 'flow'], ['v', 'f', 'flow']],
  },
};

export const projectTags: Record<string, { tag: string; hint: string }> = {
  LifeLink: { tag: 'AGENTS', hint: 'MULTI-AGENT COORDINATION' },
  'The 26': { tag: 'VOTE', hint: 'MULTI-AGENT DEBATE' },
  LedgerHA: { tag: 'IaC', hint: 'MULTI-AZ ON AWS' },
  'Inbox Angel': { tag: 'RAG', hint: 'CITED RETRIEVAL' },
  Baton: { tag: 'GRAPH', hint: 'KNOWLEDGE TRANSFER' },
  DashTrack: { tag: 'LIVE', hint: 'REAL-TIME TRACKING' },
  ApplyBoard: { tag: 'SERVERLESS', hint: 'LAMBDA + DYNAMODB' },
  'House Rules': { tag: 'SAFETY', hint: 'CONTENT MODERATION' },
  BillProof: { tag: 'AUDIT', hint: 'EVIDENCE-CHECKED DECISIONS' },
  SandStorm: { tag: 'QA', hint: 'SANDBOXED TESTING' },
  Cadence: { tag: 'DSL', hint: 'LIVE-CODING LANGUAGE' },
  'Signal Squad': { tag: 'GAME', hint: 'AI SQUADMATE' },
  'Sensor integrity tool': { tag: 'DATA', hint: 'SENSOR VALIDATION' },
};

export const patternCards = [
  { id: 'outbox', n: '01', kind: 'OUTBOX', title: 'Submissions survive an outage', cap: 'Submissions keep flowing when a third-party API is down. The outbox drains when it comes back.', meta: 'Fetch.ai · transactional outbox', still: 3.6 },
  { id: 'locks', n: '02', kind: 'ROW LOCKS', title: 'One claim wins, the rest wait', cap: 'Concurrent requests for the same record queue on a PostgreSQL row lock: one write wins, the rest get a clean answer instead of a duplicate.', meta: 'Fetch.ai · PostgreSQL', still: 4.6 },
  { id: 'breaker', n: '03', kind: 'CIRCUIT BREAKER', title: 'Fail fast, probe, recover', cap: 'Retries first, then a breaker opens so a failing dependency fails fast and recovers on a probe.', meta: 'Go · microservices', still: 3.8 },
  { id: 'burst', n: '04', kind: 'BURST SMOOTHING', title: 'Spiky in, steady out', cap: 'Bursts above 1,000 events/sec land in Kafka and leave at a steady pace.', meta: 'Go · Kafka', still: 1 },
  { id: 'pushdown', n: '05', kind: 'PUSH-DOWN', title: 'Do the work where the data lives', cap: 'Filtering and aggregating inside ClickHouse SQL cut dashboard API latency by 70%.', meta: 'ClickHouse · SQL', still: 3.9 },
  { id: 'hybrid', n: '06', kind: 'HYBRID RETRIEVAL', title: 'Keywords and vectors, merged', cap: 'BM25 keyword scores and FAISS vector scores, merged into one ranked list for a Fetch.ai agent.', meta: 'Fetch.ai · BM25 + FAISS', still: 2 },
];

// ---------- Experience timeline ----------
export const eduDates: Record<string, string> = {};

// Skill icons for stack cards, keyed by skill heading.
export const stackIcons: Record<string, string> = {
  Languages: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  'AI & agents': '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/><circle cx="12" cy="12" r="3"/>',
  Backend: '<rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M8 7h.01M8 17h.01"/>',
  Data: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  'Cloud & delivery': '<path d="M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 8.5 4.5 4.5 0 0 1 17 18H7Z"/>',
  Quality: '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
};

export const featuredName = projects.find((p) => p.featured)?.name ?? 'LifeLink';
