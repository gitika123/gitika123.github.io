// All site content lives here. Edit this file to update the portfolio; components only render it.
// Items marked `todo` are guesses or gaps to confirm before going live.

export const profile = {
  name: 'Gitika Rath',
  role: 'Software Engineer',
  company: 'Fetch.ai',
  location: 'San Jose, CA',
  email: 'gitikarath2001@gmail.com',
  github: 'https://github.com/gitika123',
  linkedin: 'https://linkedin.com/in/gitikarath',
  resume: '/assets/Gitika_Rath_Resume.pdf',
  description:
    'Gitika Rath is a software engineer building reliable agentic AI systems, backend services and data pipelines. Fetch.ai, Capgemini, SJSU research. M.S. CS, San Jose State.',
  lede:
    'I build the AI agents students rely on during university Welcome Weeks and hackathons at Fetch.ai, from campus navigators to course planners, using Python, LangGraph and PostgreSQL. Before that I spent two years building Java and Spring Boot backends at Capgemini. I hold an M.S. in Computer Science from San Jose State and have two IEEE papers on vision-language models.',
};

export const stats = [
  { value: 20, suffix: '+', label: 'production agent services shipped' },
  { value: 70, suffix: '%', label: 'dashboard API latency cut' },
  { text: '1st', label: 'UC Berkeley AI Hackathon, Fetch.ai track' },
  { value: 2, suffix: '', label: 'IEEE publications' },
];

export const marquee = [
  'Python', 'Go', 'Java', 'LangGraph', 'Fetch.ai uAgents', 'MCP', 'Kafka', 'ClickHouse', 'PostgreSQL',
  'FastAPI', 'Spring Boot', 'Terraform', 'AWS', 'Docker', 'PyTorch', 'React',
];

export const now = [
  { k: 'Building', v: 'AI agents and a Clover payments integration at Fetch.ai' },
  { k: 'Exploring', v: 'Vision-language models with QLoRA, small efficient models and agent evaluation' },
  { k: 'Open to', v: 'Software engineering, backend, AI/ML, SDET and data engineering roles' },
  { k: 'Based in', v: 'San Francisco Bay Area · open to relocate' },
];

export type Job = {
  company: string; title: string; when: string; summary: string; points: string[]; tags: string[];
};

// Strings may contain <b> for emphasis.
export const jobs: Job[] = [
  {
    company: 'Fetch.ai', title: 'Junior Software Engineer', when: 'Aug 2026 to now',
    summary: 'Python AI agents for university Welcome Weeks and hackathons, plus the Clover payments integration for Fetch Business (in progress).',
    points: [
      'Developed 20+ AI agents in Python with LangGraph, LangChain and PostgreSQL for Welcome Weeks at 5 universities and 3 hackathons, covering campus navigation, course planning, events, clubs and project submissions.',
      'Kept agent sessions correct across messages and pods by making PostgreSQL the source of truth, with message-ID deduplication, atomic patch-only updates and row-level locks on concurrent claims.',
      'Added deterministic fallbacks and an outbox for third-party syncs, so a failed model call or an API outage still returns a valid answer and loses no data.',
      'Built retrieval for different agents, including PGVector FAQ search, ChromaDB semantic search and a BM25 plus FAISS hybrid ranker that grounds every finding in source text.',
      'Reduced token spend by batching three per-turn model calls into one request, cutting model calls by two thirds.',
      'Validated campus agents with 275 Pytest cases and staging end-to-end flows, and documented 50+ platform and agent issues in a severity-ranked backlog.',
      'Demoed the agents at campus events and turned student feedback into fixes, and I am now building the Clover OAuth payments integration (in progress).',
    ],
    tags: ['Python', 'LangGraph', 'LangChain', 'Fetch.ai uAgents', 'MCP', 'PostgreSQL', 'Pytest'],
  },
  {
    company: 'San Jose State University', title: 'Student Researcher', when: 'May 2025 to May 2026',
    summary: 'Vision-language research on image and bilingual video captioning.',
    points: [
      'Evaluated GIT, BLIP and retrieval captioning baselines on MSCOCO with CIDEr and BLEU under one shared evaluation protocol.',
      'Fine-tuned BLIP through error analysis, more than doubling baseline CIDEr (VIBE-CAP, IEEE ETAACT 2026).',
      'Extended captioning to English and Hindi video by bridging CLIP features to mBART-50 and mT5 through a Q-Former, raising Hindi BLEU-4 from 0.36 to 0.46.',
      'Extending the work for a journal with Qwen2-VL, 4-bit QLoRA and adaptive frame selection.',
    ],
    tags: ['Python', 'PyTorch', 'Hugging Face', 'CLIP', 'mT5', 'Qwen2-VL'],
  },
  {
    company: 'Capgemini', title: 'Software Engineer', when: 'Aug 2022 to Jul 2024',
    summary: 'Enterprise pricing and cloud platform workflows on a VMware client engagement.',
    points: [
      'Modernized a legacy pricing platform with Spring Boot REST APIs built test-first, speeding quote turnaround by 40%.',
      'Automated SKU-level pricing, billing and quote-line calculations in Java, and integrated the platform with third-party APIs.',
      'Built React and JavaScript interfaces for CRM and pricing workflows on top of those APIs.',
      'Automated release validation with 300+ Jenkins regression checks and 1,000+ Selenium and Java scripts on Linux staging, saving 40 hours per release.',
      'Supported production on an on-call rotation, tracing incidents across logs, API responses and SQL Server records.',
      'Lowered recurring integration defects by 18% with stricter REST payload schemas and SQL integrity checks.',
      'Turned pricing business rules into acceptance criteria with product owners, analysts and QA in Agile sprints.',
    ],
    tags: ['Java', 'Spring Boot', 'React', 'SQL Server', 'Jenkins', 'Selenium', 'JUnit'],
  },
];

export const education = [
  { school: 'M.S. Computer Science, San Jose State University', detail: 'GPA 3.59 · Distributed Systems, Big Data, Machine Learning, Software Engineering' },
  { school: 'B.Tech. Computer Science, MLR Institute of Technology and Management', detail: 'Operating Systems, Networks, Data Structures, Algorithms' },
];

export type Category = 'agents' | 'backend' | 'cloud' | 'systems' | 'ml';
export const filters: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'agents', label: 'Agentic AI' },
  { id: 'backend', label: 'Backend & data' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'systems', label: 'Systems' },
  { id: 'ml', label: 'ML & research' },
];

export type Project = {
  name: string; sub: string; badge: string; badgeTone?: 'gold' | 'silver';
  body: string; tags: string[]; cats: Category[];
  links: { label: string; href: string }[];
  featured?: boolean; flow?: string[]; metrics?: { v: string; l: string }[];
};

export const projects: Project[] = [
  {
    name: 'LifeLink', sub: 'Multi-agent blood coordination network', featured: true,
    badge: '🏆 1st place · UC Berkeley AI Hackathon 2026, Fetch.ai track', badgeTone: 'gold',
    body: '13+ specialized agents handle hospital intake, inventory discovery, allocation, payment, courier and custody when a hospital needs blood urgently. Critical decisions are deterministic rules, not LLM guesses. Atomic MongoDB allocation and hash-chained delivery receipts make double allocation impossible.',
    flow: ['hospital', 'orchestrator', 'inventory', 'courier', 'custody'],
    metrics: [{ v: '1st', l: 'Fetch.ai track' }, { v: '13+', l: 'agents' }, { v: '400+', l: 'competing projects' }],
    tags: ['Python', 'Fetch.ai uAgents', 'MCP', 'MongoDB Atlas', 'Stripe'], cats: ['agents'],
    links: [
      { label: 'Devpost', href: 'https://devpost.com/software/lifelink-soibwr' },
      { label: 'Code', href: 'https://github.com/gitika123/Lifelink-Ai-Hacks-Berkeley' },
    ],
  },
  {
    name: 'The 26', sub: 'Multi-agent World Cup selection committee',
    badge: '🥈 2nd place · Sports World Cup Hackathon 2026', badgeTone: 'silver',
    body: 'Five AI scouts debate and vote on a 26-player World Cup squad. Every claim is cited and checked against real player data over 2,100+ player vectors, and an injury triggers a re-vote on vector-similar replacements.',
    tags: ['Python', 'FastAPI', 'Qdrant', 'Lyzr AI', 'Enkrypt AI', 'React'], cats: ['agents'],
    links: [{ label: 'Code', href: 'https://github.com/gitika123/The-26-World-Cup-Squad-Agents' }],
  },
  {
    name: 'Inbox Angel', sub: 'Source-grounded AI email assistant', badge: 'Cal Hacks 12',
    body: 'Ask questions over thousands of threaded emails and get cited answers. Cut manual search by 90% in the demo workflow.',
    tags: ['FastAPI', 'PostgreSQL', 'Groq', 'Letta', 'React'], cats: ['agents', 'backend'],
    links: [
      { label: 'Devpost', href: 'https://devpost.com/software/inbox-angel' },
      { label: 'Code', href: 'https://github.com/gitika123/Inbox-Angel-CalHacks12' },
    ],
  },
  {
    name: 'Baton', sub: 'Agentic knowledge transfer', badge: 'HackwithBay 3.0',
    body: 'Turns expert interviews and documents into a provenance-backed knowledge graph, with contradiction detection, refusal and escalation, so answers outlive the engineer who left.',
    tags: ['Next.js', 'TypeScript', 'Neo4j', 'Vector search'], cats: ['agents'],
    links: [{ label: 'Code', href: 'https://github.com/gitika123/Baton-Knowledge-Transfer-System' }],
  },
  {
    name: 'LedgerHA', sub: 'Multi-AZ order ledger on AWS', badge: 'Infrastructure',
    body: 'Highly available ledger on Amazon RDS with FastAPI, all infrastructure in Terraform, validated by a documented failover drill.',
    tags: ['Terraform', 'AWS RDS', 'FastAPI', 'SQLAlchemy'], cats: ['cloud', 'backend'],
    links: [{ label: 'Code', href: 'https://github.com/gitika123/LedgerHA' }],
  },
  {
    name: 'DashTrack', sub: 'Three-sided delivery marketplace', badge: 'Real-time',
    body: 'Live order tracking over WebSockets, haversine nearest-partner assignment and TTL menu caching.',
    tags: ['FastAPI', 'WebSockets', 'PostgreSQL', 'Leaflet'], cats: ['backend'],
    links: [{ label: 'Code', href: 'https://github.com/gitika123/DashTrack' }],
  },
  {
    name: 'ApplyBoard', sub: 'Serverless workflow tracker', badge: 'Serverless',
    body: 'Six Lambda handlers behind API Gateway, DynamoDB single-table design with a GSI that avoids table scans, Cognito auth.',
    tags: ['AWS Lambda', 'DynamoDB', 'AWS SAM', 'X-Ray'], cats: ['cloud'],
    links: [{ label: 'Code', href: 'https://github.com/gitika123/ApplyBoard' }],
  },
  {
    name: 'House Rules', sub: 'Policy-driven content moderation on open models',
    badge: '🏅 4th place · Fireworks AI hackathon', badgeTone: 'silver',
    body: 'Rules first, a small fine-tuned NVIDIA Nemotron model second, a large model only for the 3.2% gray zone. Scored 95.3 macro-F1 on 3,340 held-out messages against 71.5 for GPT-6.1 Sol, at 32x lower cost per message.',
    tags: ['Python', 'Fireworks AI', 'NVIDIA Nemotron', 'Pytest'], cats: ['ml', 'agents'],
    links: [{ label: 'Code', href: 'https://github.com/gitika123/House-Rules' }],
  },
  {
    name: 'BillProof', sub: 'Medical bills checked with cited evidence',
    badge: 'Finalist (1 of 17) · Nace AI Drexathon 2026', badgeTone: 'silver',
    body: 'Reads a bill or prior-authorization packet, cites the page behind every field, asks a decision model typed questions and keeps every dollar rule in code. 100% on 370 prior-authorization cases against 95.7% for Qwen3.8-Max, 60x cheaper.',
    tags: ['Python', 'FastAPI', 'Pydantic', 'Pytest'], cats: ['agents', 'backend'],
    links: [{ label: 'Code', href: 'https://github.com/gitika123/BillProof' }],
  },
  {
    name: 'SandStorm', sub: 'Sandboxed QA for AI-built apps', badge: 'Daytona HackSprint',
    body: 'Gives testers isolated sandboxes and runs a bounded QA swarm of up to 4 sandboxes, with a Braintrust merge gate that compares baseline and candidate traces before a change lands.',
    tags: ['Daytona', 'Next.js', 'Braintrust', 'Playwright'], cats: ['agents', 'cloud', 'backend'],
    links: [{ label: 'Code', href: 'https://github.com/gitika123/Daytona-Hacksprint-Braintrust' }],
  },
  {
    name: 'Cadence', sub: 'Live-coding music language with hot swap', badge: 'Language',
    body: 'A music DSL with its own lexer, recursive-descent parser and interpreter. Saving a .cad file swaps loop bodies while concurrent tracks keep playing in time.',
    tags: ['Python', 'NumPy', 'Pygame'], cats: ['systems'],
    links: [{ label: 'Code', href: 'https://github.com/gitika123/Cadence' }],
  },
  {
    name: 'Signal Squad', sub: 'Co-op browser game with an AI teammate', badge: 'Game',
    body: 'A finished co-op browser game with an autonomous squadmate, collision systems and difficulty scaling. Strict TypeScript, no runtime dependencies, unit tests and touch support.',
    tags: ['TypeScript', 'Canvas', 'Web Audio', 'Node test runner'], cats: ['systems'],
    links: [{ label: 'Code', href: 'https://github.com/gitika123/signal-squad' }],
  },
  {
    name: 'Sensor integrity tool', sub: 'GPS and LiDAR validation', badge: 'Autonomy',
    body: 'Flags bad sensor data before it poisons downstream analysis: 5 GPS anomalies and 2 invalid LiDAR frames caught.',
    tags: ['Python', 'NumPy', 'Pandas'], cats: ['systems', 'backend'],
    links: [{ label: 'Code', href: 'https://github.com/gitika123/autonomous-sensor-integrity-tool' }],
  },
];

export const papers = [
  {
    venue: 'IEEE ETAACT 2026', href: 'https://doi.org/10.1109/ETAACT69135.2026.11541427',
    title: 'VIBE-CAP: Vision-Language Baseline Enhancements for Image Captioning',
    body: 'Compared GIT-Large, BLIP-Large and retrieval-generation baselines on MSCOCO under one evaluation protocol, with fine-tuning and hallucination analysis.',
  },
  {
    venue: 'IEEE ICIMIA 2023', href: 'https://doi.org/10.1109/ICIMIA60377.2023.10426605',
    title: 'Deploying Hybrid MAELM Approach for Human Emotion Detection Through Speech and Facial Expressions',
    body: 'Multimodal emotion recognition combining audio and visual signals.',
  },
  {
    venue: 'SJSU ScholarWorks 2026 · M.S. project', href: 'https://scholarworks.sjsu.edu/etd_projects/1785',
    title: 'Bilingual Video Captioning: Extending Vision-Language Models for English and Hindi',
    body: 'Frozen CLIP frame features bridged to mBART-50 and mT5-Large through a trainable Q-Former on MSR-VTT. Hindi BLEU-4 improved from <b>0.36 to 0.46</b>. Now extending it for a journal submission.',
  },
];

export const awards = [
  { y: '2026', t: 'First Place, Fetch.ai track, UC Berkeley AI Hackathon (LifeLink)' },
  { y: '2026', t: 'Second Place, Sports World Cup Hackathon (The 26)' },
  { y: '2026', t: 'Fourth Place, Fireworks AI hackathon (House Rules)' },
  { y: '2026', t: 'Finalist, one of 17 teams, Nace AI Drexathon (BillProof)' },
  { y: 'cert', t: 'Salesforce Certified Platform Developer I' },
  { y: 'cert', t: 'Salesforce Certified Associate' },
  { y: 'cert', t: 'Microsoft Certified: Azure AI Cloud Developer Associate (AI-200)' },
  { y: 'cert', t: 'Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103)' },
  { y: 'cert', t: 'Microsoft Certified: Azure Fundamentals (AZ-900)' },
];

export const skills = [
  { h: 'Languages', v: 'Python · Go · Java · TypeScript · SQL · C++' },
  { h: 'AI & agents', v: 'LangGraph · LangChain · Fetch.ai uAgents · MCP · RAG · PGVector · FAISS · PyTorch' },
  { h: 'Backend', v: 'FastAPI · Spring Boot · REST · WebSockets · Kafka · Microservices' },
  { h: 'Data', v: 'PostgreSQL · ClickHouse · Snowflake · MongoDB · DynamoDB · Neo4j' },
  { h: 'Cloud & delivery', v: 'AWS · Terraform · Docker · Linux · GitHub Actions · Jenkins' },
  { h: 'Quality', v: 'Pytest · Playwright · Selenium · JUnit · Mockito · Postman · TDD' },
];

// Every other project, strongest first. House Rules (authorship unconfirmed) and Sonic Runway
// (teammate wrote the code) are left out until confirmed.
export type MoreProject = {
  name: string; sub: string; badge: string; body: string; tags: string[]; cats: Category[];
  links: { label: string; href: string }[]; impressiveness: number;
};

export const moreProjects: MoreProject[] = [
  // Sources: Projects/cloudathon_sjsu_2026_aws_jam_project.md, Projects/DataShield/README.md, runbooks/*
  {
    name: 'DataShield',
    sub: 'AWS reliability and security runbooks',
    badge: 'Team AWS Jam',
    body: 'Team entry in the Cloudathon@SJSU 2026 AWS Jam. We fixed an ALB 503 outage, migrated RDS to Graviton, locked a CloudFront origin, and used Athena over S3 access logs for forensics.',
    tags: ['AWS', 'RDS', 'CloudFormation', 'Athena'],
    cats: ['cloud', 'backend'],
    links: [{ label: 'Code', href: 'https://github.com/gitika123/DataShield' }],
    impressiveness: 8,
  },
  // Sources: Projects/driver_drowsiness_detection_project.md, Driver-Drowsiness-Detection-System-main/.../README.md
  {
    name: 'Driver Drowsiness Detection',
    sub: 'CNN versus Vision Transformer research',
    badge: 'ML Research',
    body: 'Ongoing SJSU CS163 research comparing MobileNetV2 (about 82%) and a ViT (about 97%) on a 7-class driver dataset, with GradCAM, attention rollout, calibration and Gradio dashboards.',
    tags: ['PyTorch', 'TensorFlow', 'HuggingFace', 'Gradio'],
    cats: ['ml'],
    links: [{ label: 'Code', href: 'https://github.com/gitika123/multimodal-driver-drowsiness-detection' }],
    impressiveness: 8,
  },
  // Sources: Projects/palmprint_recognition_project.md
  {
    name: 'Palmprint Recognition',
    sub: 'CNN and wavelet fusion biometrics',
    badge: 'ML',
    body: 'Biometric identification pipeline with OpenCV ROI extraction and three models: CNN, Scattering2D and a hybrid FusionNet. FusionNet reached 99.38% Top-1 accuracy on the BMPD dataset.',
    tags: ['PyTorch', 'Kymatio', 'OpenCV', 'Scikit-learn'],
    cats: ['ml'],
    links: [{ label: 'Code', href: 'https://github.com/gitika123/Palmprint-Recognition-System' }],
    impressiveness: 7.5,
  },
  // Sources: Projects/fetchai_agentic_ai_work.md section 7.1 (repo path gitikarath-ops/KaneCli given without a URL, so no link added)
  {
    name: 'CaseClosed',
    sub: 'Bug report to verified pull request',
    badge: 'Hackathon',
    body: 'Built for the TestMu AI KaneCLI hackathon. Claude Code reproduces a bug in a browser, fixes it, and a Stop hook blocks completion until it passes. It fixed 5 e-commerce defects in 1 attempt each.',
    tags: ['Claude Code', 'Kane CLI', 'Node.js', 'GitHub CLI'],
    cats: ['agents'],
    links: [],
    impressiveness: 7,
  },
  // Sources: Projects/gps_trajectory_map_matching_project.md
  {
    name: 'GPS and IMU Map Matching',
    sub: 'Trajectory cleanup and route search',
    badge: 'Mapping',
    body: 'Cleans a Geolife GPS trace, snaps it to OpenStreetMap roads, and benchmarks C++ Dijkstra and A* routes against Python. Median lateral error was about 26.8 m with roughly 67% match coverage.',
    tags: ['Python', 'C++17', 'OSMnx', 'NetworkX'],
    cats: ['systems', 'ml'],
    links: [{ label: 'Code', href: 'https://github.com/gitika123/gps-imu-map-matching' }],
    impressiveness: 7,
  },
  // Sources: Projects/imu_human_activity_recognition_project.md
  {
    name: 'IMU Activity Recognition',
    sub: 'Sensor time-series benchmarking',
    badge: 'ML',
    body: 'Processed 1M+ PAMAP2 IMU readings with Spark and built statistical and frequency features. An LSTM reached 97.24% accuracy across 18 activity classes against classical baselines.',
    tags: ['PyTorch', 'Apache Spark', 'Scikit-learn', 'Docker'],
    cats: ['ml'],
    links: [],
    impressiveness: 7,
  },
  // Sources: Projects/cuda_image_blur/README.md, image_blur.cu, Brag Sheet line 97 (no speedup number recorded)
  {
    name: 'CUDA Image Blur',
    sub: 'Global versus shared-memory kernels',
    badge: 'CUDA',
    body: 'RGB box blur with two CUDA kernels, one reading global memory and one staging a halo in shared memory. Both outputs are checked for equality and timed with CUDA events.',
    tags: ['CUDA', 'C++', 'CMake'],
    cats: ['systems'],
    links: [],
    impressiveness: 6,
  },
  // Sources: Projects/cuda_snowstorm/README.md, snowstorm.cu, Brag Sheet line 97 (no speedup number recorded)
  {
    name: 'CUDA Snowstorm',
    sub: 'GPU particle simulation',
    badge: 'CUDA',
    body: 'A CUDA particle simulation where each thread owns one snowflake with wind drift and settling. Frames render to PPM files and CUDA events report average update time.',
    tags: ['CUDA', 'C++', 'CMake'],
    cats: ['systems'],
    links: [],
    impressiveness: 5.5,
  },
  // Sources: Projects/cpp_concurrent_kv_store (no public repository yet)
  {
    name: 'Concurrent KV store',
    sub: 'Storage engine from scratch',
    badge: 'C++20',
    body: 'Thread-safe put, get and delete with concurrent writers, a hash index, write-ahead logging and crash recovery.',
    tags: ['C++20', 'WAL', 'Mutexes'],
    cats: ['systems'],
    links: [],
    impressiveness: 6.5,
  },
];

// ---------------------------------------------------------------------------------------------
// Presentation copy for the "Flashlight" design. Wording is taken from the approved prototype
// and from the facts above; nothing here adds new claims.
// ---------------------------------------------------------------------------------------------

export const copy = {
  eyebrow: 'software engineer · agentic AI · backend · data pipelines',
  pitch: { before: 'I find the bugs that live ', em: 'between', after: ' systems.' },
  followText: "hi, I'm Gitika",
  aboutHeading: { before: 'I build AI agents that students ', em: 'actually', after: ' use.' },
  about: [
    'At Fetch.ai I build Python AI agents for university Welcome Weeks at SJSU, CSU Long Beach, UC Santa Cruz, UC Riverside and UC Irvine, and for hackathons like MHacks and LA Hacks. Students use them to find buildings and accessible routes, plan courses, discover events and clubs, and submit hackathon projects. I am also building the Clover payments integration for Fetch Business.',
    'Before that I built Spring Boot APIs and Jenkins release automation for enterprise pricing at Capgemini. At SJSU I research vision-language models, with two IEEE papers and a master’s project on English and Hindi video captioning.',
    'I am open to software engineering, backend, AI/ML, SDET and data engineering roles.',
  ],
  basedLine: 'San Francisco Bay Area · open to relocate · open to software engineering, backend, AI/ML, SDET and data engineering roles',
  contactHeading: 'Lights on?',
  contactLede:
    'Hiring for software engineering, backend, AI/ML, SDET or data engineering? I would love to hear about it. Email is the fastest way to reach me.',
  footer: 'Gitika Rath · San Francisco Bay Area',
};

// Trace-log metadata per job (keyed by company): timestamps and the short log tag for each bullet.
export const traceMeta: Record<string, { from: string; to: string; iso: string; tags: string[] }> = {
  'Fetch.ai': { from: '2026-08', to: 'to now', iso: '2026-08', tags: ['ship', 'state', 'fallback', 'rag', 'cost', 'test', 'demo'] },
  'San Jose State University': { from: '2025-05', to: 'to 2026-05', iso: '2025-05', tags: ['eval', 'tune', 'video', 'next'] },
  Capgemini: { from: '2022-08', to: 'to 2024-07', iso: '2022-08', tags: ['api', 'calc', 'ui', 'release', 'oncall', 'defects', 'specs'] },
};
