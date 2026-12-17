// Single source of truth for the portfolio's content.
// Sources: GitHub profile + README, public repos, and the CV in public/Alfin-CV.pdf.

// Served from public/ in this repo. PUBLIC_URL is "." (relative), so these work
// at the site root and under any sub-path.
const BASE = process.env.PUBLIC_URL;
const ASSETS = `${BASE}/Assets`;

export const profile = {
  name: 'Alfin Jaison',
  role: 'Senior Software Engineer',
  tagline: 'Node.js, Go & Java backends · AI / RAG · Cloud',
  location: 'Bangalore, India',
  status: 'Building Prime Finance tech at HSBC',
  summary:
    'I build and modernise enterprise software across investment banking, retail and building management. ' +
    'Six-plus years taking products from pixel-level React interfaces to microservices, Kubernetes jobs and RAG pipelines — ' +
    'with a habit of automating the slow, manual parts so the rest of the team ships faster.',
  links: {
    github: 'https://github.com/AlfinJaison',
    linkedin: 'https://www.linkedin.com/in/alfin-jaison',
    email: 'mailto:alfinjaison10@gmail.com',
    cv: `${BASE}/Alfin-CV.pdf`,
  },
};

export const stats = [
  { value: '6+', label: 'years shipping production software' },
  { value: '~50', label: 'traders using the Prime Finance tools I own' },
  { value: '10–15', label: 'production deployments a month' },
  { value: 'hrs → min', label: 'build time after the monorepo split' },
];

export const experience = [
  {
    company: 'HSBC',
    role: 'Senior Software Engineer',
    period: 'Sep 2025 — Present',
    location: 'Bangalore, India',
    highlights: [
      'Own trader-facing Prime Finance technology used by ~50 traders: position rebalancing, sweeper positions and swaps.',
      'Split team-owned features out of the federated Falcon monorepo into independently deployable microservices — builds went from hours in queue to minutes.',
      'Automated GCP compliance work and the monthly disaster-recovery runbook (DB backups, Kubernetes deployment switching) as reusable Kubernetes jobs.',
      'Mentored 3 engineers on Falcon development, GCP remediation and operational automation; on the production support rota for traders.',
    ],
    stack: ['Java', 'Spring Boot', 'React', 'GCP', 'Kubernetes', 'gcloud'],
  },
  {
    company: 'HSBC',
    role: 'Software Engineer',
    period: 'Feb 2024 — Sep 2025',
    location: 'Pune, India',
    highlights: [
      'Built across the Angular + Spring Boot stack of AGUIPS, the system that processes and audits investment guidelines and mandates.',
      'Fixed 1,000+ SonarQube code smells and raised automated test coverage with Jasmine and JUnit.',
      'Automated transaction extraction from emails and PDF attachments with Python, Flask, Microsoft Graph and OCR.',
    ],
    stack: ['Angular', 'Java', 'Spring Boot', 'Python', 'Flask', 'SonarQube'],
  },
  {
    company: 'Coolshop',
    role: 'Frontend Developer',
    period: 'Oct 2022 — Jan 2024',
    location: 'Dubai, UAE',
    highlights: [
      'Built a high-performance vehicle configurator (CPQ) with React, Redux, TypeScript and Vite.',
      'Migrated legacy JavaScript to TypeScript and introduced lazy-loaded, modular Redux reducers.',
      'Set up a Storybook component library and delivered a customer portal on Node.js + PostgreSQL.',
    ],
    stack: ['React', 'TypeScript', 'Redux', 'Vite', 'Storybook', 'Node.js'],
  },
  {
    company: 'Adeptus Technologies',
    role: 'Frontend Developer',
    period: 'Aug 2020 — Jul 2022',
    location: 'Dubai, UAE',
    highlights: [
      'Created the Graphics Builder — a Konva.js canvas editor for designing building layouts with live sensor values and logic-driven animation.',
      'Wired real-time MQTT alerts with reconnection and fallback UI; rebuilt the BMS interface on Next.js + GraphQL.',
      'Introduced Jest and lifted test coverage by 40%.',
    ],
    stack: ['React', 'Next.js', 'GraphQL', 'Konva.js', 'MQTT', 'Jest'],
  },
];

// Featured = current, backend/AI-heavy work. Archive = earlier frontend work with demo videos.
export const featuredProjects = [
  {
    title: 'SyncBoard',
    kicker: 'Real-time collaborative task board',
    description:
      'A task board several people edit at once: drag a card in one window and it moves in every other, with live cursors, presence and a highlight on cards others are dragging. ' +
      'Each board is a Yjs CRDT synced over WebSockets, so concurrent edits merge without locks; edits persist offline in IndexedDB.',
    points: ['Next.js App Router (Server + Client Components)', 'Keyboard-accessible drag-and-drop', 'WebSocket integration tests in CI'],
    stack: ['Next.js', 'React', 'TypeScript', 'Yjs', 'WebSockets', 'dnd-kit', 'Tailwind CSS'],
    links: [
      { label: 'Live demo', href: 'https://alfinjaison.github.io/syncboard/' },
      { label: 'Source', href: 'https://github.com/AlfinJaison/syncboard' },
    ],
    media: { type: 'image', src: 'https://raw.githubusercontent.com/AlfinJaison/syncboard/main/docs/media/syncboard-demo.gif', alt: 'SyncBoard demo: two windows on one board; a card dragged in one moves in the other, with live cursors' },
  },
  {
    title: 'FinSight',
    kicker: 'AI-assisted digital banking',
    description:
      'Full-stack banking app with a RAG assistant that answers from bank policies with citations — and from the customer’s own account data, fetched with their own token. ' +
      'Transfers are idempotent and concurrency-safe (integer minor units, advisory + ordered row locks, Idempotency-Key). PII redaction, audit log, prompt-injection mitigation.',
    points: ['RAG over pgvector', 'Pluggable OpenAI / Ollama / local', 'One-command Docker stack + CI smoke test'],
    stack: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'PostgreSQL', 'pgvector', 'Docker'],
    links: [{ label: 'Source', href: 'https://github.com/AlfinJaison/finsight' }],
    media: { type: 'image', src: 'https://raw.githubusercontent.com/AlfinJaison/finsight/main/docs/media/finsight-demo.gif', alt: 'FinSight demo: sign in, dashboard, transfer and AI assistant answering with citations' },
  },
  {
    title: 'Transaction Risk Engine',
    kicker: 'Go · Cassandra · k6',
    description:
      'A Go API that scores financial transactions and persists them to Cassandra. IBANs are parsed into bank/account keys and matched against historical risk scores built by a Python job over a laundering dataset; repeated transaction IDs are idempotent.',
    points: ['Rule-based scoring', 'Batch risk-score job', 'k6 load-test profile'],
    stack: ['Go', 'Cassandra', 'Python', 'Docker', 'k6'],
    links: [{ label: 'Source', href: 'https://github.com/AlfinJaison/financial-risk-analysis' }],
  },
];

export const archiveProjects = [
  {
    title: 'Graphics Builder',
    description:
      'Core component of a building-management web app: users draw an interactive layout of their equipment and watch it come alive with live sensor data.',
    stack: ['React', 'Konva.js', 'MQTT'],
    video: `${ASSETS}/GraphicsBuilderVideo.mp4`,
    links: [],
  },
  {
    title: 'BT Xpress Mobile App',
    description:
      'React Native app for facility managers to monitor equipment and get a building overview. Shipped to the App Store and Play Store.',
    stack: ['React Native', 'iOS', 'Android'],
    video: `${ASSETS}/ReactNativeAppVideo.mp4`,
    links: [],
  },
  {
    title: 'React Grid Dashboard',
    description: 'Customisable dashboard — widgets can be created, deleted, dragged and resized.',
    stack: ['React', 'react-grid-layout'],
    video: `${ASSETS}/ReactGridDashboardVideo.mp4`,
    links: [
      { label: 'Source', href: 'https://github.com/AlfinJaison/ReactGridDashboard' },
      { label: 'Demo', href: 'https://codesandbox.io/s/react-grid-dashboard-zhfsq' },
    ],
  },
  {
    title: 'React E-Commerce',
    description: 'Product list with filtering and search, written in TypeScript.',
    stack: ['React', 'TypeScript'],
    video: `${ASSETS}/ReactEcommerceVideo.mp4`,
    links: [{ label: 'Source', href: 'https://github.com/AlfinJaison/react-ecommerce' }],
  },
];

export const skills = [
  { group: 'Backend', items: ['Node.js', 'Express', 'Go', 'Java', 'Spring Boot', 'Python', 'REST', 'GraphQL'] },
  { group: 'AI', items: ['RAG', 'LLM integration', 'OpenAI', 'Ollama', 'pgvector', 'Embeddings'] },
  { group: 'Data', items: ['PostgreSQL', 'Cassandra', 'MySQL'] },
  { group: 'Cloud & DevOps', items: ['GCP', 'Kubernetes', 'Docker', 'Terraform', 'Jenkins', 'GitHub Actions'] },
  { group: 'Frontend', items: ['React', 'TypeScript', 'Redux Toolkit', 'Next.js', 'Yjs', 'WebSockets', 'dnd-kit', 'Angular', 'Tailwind CSS', 'Storybook'] },
  { group: 'Quality', items: ['Jest', 'Vitest', 'JUnit', 'Jasmine', 'SonarQube', 'k6'] },
];

export const education = [
  { title: 'Master of Computer Applications', place: 'Manipal University Jaipur', period: '2023 — 2025' },
  { title: 'BSc (Hons) Computer Science', place: 'Heriot-Watt University, Dubai', period: '2017 — 2020' },
];

export const awards = [
  { title: 'Microsoft Certified: Azure Administrator Associate' },
  { title: 'James Dyson Award — Runner-up', year: '2019' },
  { title: 'Innovation Arabia 13 — Runner-up', year: '2020' },
  { title: 'IBM AI Capstone — Deep Learning' },
  { title: 'IIT Guwahati — Cloud Computing Applications' },
];
