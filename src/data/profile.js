export const PROFILE = {
  name: 'Chandril Mallick',
  title: 'AI Engineer',
  subtitle: 'CSE @ Brainware University · RAG · LLMs · Healthcare AI',
  headline: 'Building AI Products That Solve Real Problems.',
  roles: ['AI Engineer', 'Full Stack Developer', 'Founder of PathShala AI', 'IEEE Researcher'],
  email: 'chandrilmallick1@gmail.com',
  phone: '+91-9733960909',
  location: 'Kolkata, India',
  linkedin: 'https://www.linkedin.com/in/chandril-mallick/',
  github: 'https://github.com/chandril-mallick',
  kaggle: 'https://www.kaggle.com/chandrilmallick',
  portfolio: 'https://chandril-dev.online/',
  resumeUrl: '/Chandril_Mallick_Resume.pdf',
  avatar: '/profile-avatar.webp',
  openToWork: true,
  calendly: 'https://calendly.com/chandrilmallick1/30min',
};

export const SUMMARY =
  'B.Tech CSE undergraduate at Brainware University, Kolkata (2023–2027). AI Engineer building retrieval-augmented generation (RAG), NLP, and healthcare-AI systems with Python, LangChain, FAISS, PyTorch, FastAPI, and React.';

export const CREDENTIALS = [
  'Built RAG systems for 10,000+ documents',
  'Optimized local LLM inference pipelines',
  'Published IEEE Researcher (2026)',
  'Top 1,000 Innovators — SBI Youth Ideathon 2025',
  'HP Dreams Unlocked Top 25 Finalist (2025)',
];

export const EDUCATION = {
  degree: 'B.Tech in Computer Science and Engineering',
  school: 'Brainware University, Kolkata',
  period: '2023 — 2027',
  cgpa: '8.3/10',
  coursework: [
    'Data Structures and Algorithms',
    'DBMS',
    'Artificial Intelligence',
    'Operating Systems',
  ],
};

export const EXPERIENCE = [
  {
    role: 'Machine Learning Engineering Intern',
    company: 'FlyRank AI',
    period: 'Jul 2026 — Aug 2026',
    logo: '✈️',
    highlights: [
      'Built semantic-retrieval and intent-classification pipelines over 50,000+ search queries and 2 GB+ of search logs (Python, Sentence-Transformers, scikit-learn).',
      'Built embedding-based evaluation pipelines that cut manual relevance review from 4 hours to 45 minutes per cycle across 20+ production search workloads.',
    ],
  },
  {
    role: 'AI Intern',
    company: 'Samsung Innovation Campus',
    period: 'Sep 2025 — Nov 2025',
    logo: '🔵',
    highlights: [
      'Architected end-to-end PyTorch and TensorFlow NLP pipelines covering preprocessing, feature engineering, and supervised training across 25,000+ labeled records, achieving 90%+ evaluation accuracy.',
      'Deployed trained models through FastAPI REST APIs, reducing inference latency from 800 ms to 520 ms while supporting 1,000+ API requests/day.',
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'dabba-ai',
    title: 'Dabba AI (Study Copilot)',
    subtitle: 'Privacy-First Educational AI Platform',
    problem: 'Students lack affordable, offline-capable AI tutors that can work with their own study materials.',
    solution: 'A fully local, end-to-end RAG platform that tutors, plans, quizzes, and chats with 10,000+ academic documents — no external API required.',
    liveUrl: 'https://www.dabbabot.com/',
    liveLabel: 'Live',
    github: 'https://github.com/chandril-mallick/study-copilot',
    repoName: 'study-copilot',
    tags: ['RAG', 'LangChain', 'FastAPI', 'React', 'FAISS'],
    metrics: [
      { label: 'Latency Reduction', value: '40%' },
      { label: 'Documents Indexed', value: '10K+' },
      { label: 'User Roles', value: '5' },
    ],
    architecture: 'User → React UI → FastAPI → LangChain → FAISS Index → Gemma 3:1B (Local)',
    highlights: [
      'Full-stack educational AI: tutoring, study planning, flashcards, quizzes, and document chat.',
      'End-to-end RAG pipeline with LangChain, FAISS, and Sentence Transformers across 10,000+ academic documents.',
      'Local LLM inference via Gemma 3:1B — offline, privacy-preserving, no external API dependency.',
      'Real-time tutoring via FastAPI, WebSockets, React, and JWT authentication.',
      'Multi-role ecosystem: Students, Faculty, Verifiers, Administrators, and Management.',
      'Reduced query response latency by 40% through optimized vector retrieval.',
    ],
  },
  {
    id: 'smartsant-iot',
    title: 'SmartSant-IoT',
    subtitle: 'Multi-Modal Early Disease Prediction System',
    problem: 'Rural healthcare lacks affordable diagnostic tools for early detection of urinary and GI tract disorders.',
    solution: 'An IoT-powered multi-modal AI platform combining urine analysis, CKD risk prediction, and stool image classification achieving 93.06% UTI detection accuracy.',
    liveUrl: 'https://smartsant-iot---early-disease-prediction-system.streamlit.app/',
    liveLabel: 'Live Demo',
    github: 'https://github.com/chandril-mallick/SmartSant-IoT---Early-Disease-Prediction-System',
    repoName: 'SmartSant-IoT---Early-Disease-Prediction-System',
    tags: ['Healthcare AI', 'FastAPI', 'PyTorch', 'Streamlit', 'SHAP'],
    metrics: [
      { label: 'UTI Accuracy', value: '93.06%' },
      { label: 'AI Models', value: '4+' },
      { label: 'IEEE Published', value: '2026' },
    ],
    architecture: 'IoT Sensors → Image + JSON → FastAPI → EfficientNet-B0 / LightGBM → SHAP Explainability → Streamlit Dashboard',
    highlights: [
      'Multi-modal platform: urine disease detection, CKD risk prediction, and stool image classification.',
      'Models include Random Forest, LightGBM, Neural Networks, and EfficientNet-B0 — 93.06% UTI detection accuracy.',
      'Preprocessing: KNN imputation, SMOTE, outlier removal, feature scaling, and data augmentation.',
      'Production FastAPI services with OpenAPI docs for JSON and image-based inference.',
      'Explainable AI with SHAP and Grad-CAM for clinical decision support.',
      'Interactive Streamlit app for real-time disease risk assessment.',
    ],
  },
];

export const PUBLICATION = {
  title:
    'A Low-Cost Smart IoT-Enabled Multimodal Sanitation System for Health Monitoring and Urinary–GI Disorders Detection via Bio-Waste Analysis',
  venue: 'IEEE Conference',
  year: '2026',
  url: 'https://ieeexplore.ieee.org/document/11496008',
  description:
    'Co-authored IEEE publication combining IoT systems and machine learning for early disease detection, achieving 93.06% UTI detection accuracy.',
};

export const ACHIEVEMENTS = [
  'Top 1,000 Innovators of 10,000+ nationwide — SBI Youth Ideathon 2025, for SmartSant-IoT.',
  'Top 25 Finalist — HP Dreams Unlocked, Tech Track 2025, for Dabba AI.',
  'Finalist — Brainware AI Hackathon.',
  'Participant — Hack4Delhi, CONVOLVE 4.0, Code Clash.',
];

export const HACKATHONS = [
  { name: 'Brainware AI Hackathon', result: 'Finalist' },
  { name: 'Hack4Delhi', result: 'Participant' },
  { name: 'CONVOLVE 4.0', result: 'Participant' },
  { name: 'Code Clash', result: 'Participant' },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    level: 'Expert',
    color: 'blue',
    skills: [
      { name: 'Python', pct: 95 },
      { name: 'JavaScript', pct: 85 },
      { name: 'C', pct: 70 },
    ],
  },
  {
    title: 'GenAI & LLM',
    level: 'Expert',
    color: 'purple',
    skills: [
      { name: 'LLMs', pct: 90 },
      { name: 'RAG', pct: 92 },
      { name: 'Prompt Engineering', pct: 88 },
      { name: 'LangChain', pct: 88 },
      { name: 'HuggingFace', pct: 82 },
      { name: 'Semantic Search', pct: 85 },
      { name: 'Embeddings', pct: 85 },
      { name: 'FAISS', pct: 80 },
    ],
  },
  {
    title: 'AI / ML',
    level: 'Proficient',
    color: 'cyan',
    skills: [
      { name: 'PyTorch', pct: 80 },
      { name: 'TensorFlow', pct: 72 },
      { name: 'Scikit-learn', pct: 85 },
      { name: 'OpenCV', pct: 75 },
      { name: 'NLP', pct: 82 },
    ],
  },
  {
    title: 'Backend & Frontend',
    level: 'Proficient',
    color: 'emerald',
    skills: [
      { name: 'FastAPI', pct: 88 },
      { name: 'Node.js', pct: 72 },
      { name: 'REST APIs', pct: 90 },
      { name: 'React.js', pct: 80 },
      { name: 'Tailwind CSS', pct: 85 },
    ],
  },
  {
    title: 'Databases & Tools',
    level: 'Proficient',
    color: 'orange',
    skills: [
      { name: 'MySQL', pct: 78 },
      { name: 'Firebase', pct: 72 },
      { name: 'Supabase', pct: 70 },
      { name: 'Git & GitHub', pct: 90 },
      { name: 'Docker', pct: 68 },
      { name: 'Linux', pct: 75 },
    ],
  },
];

export const IMPACT_METRICS = [
  { label: 'AI Projects', value: 10, suffix: '+' },
  { label: 'GitHub Repos', value: 25, suffix: '+' },
  { label: 'Technologies', value: 15, suffix: '+' },
  { label: 'IEEE Paper · 2026', value: 1, suffix: '' },
  { label: 'Hackathons', value: 4, suffix: '' },
  { label: 'UTI Detection Accuracy', value: 93.06, suffix: '%' },
];

export const TIMELINE = [
  {
    year: '2023',
    title: 'Started the Journey',
    description: 'Joined Brainware University for B.Tech in CSE. Built foundations in Python, C, and data structures.',
    tags: ['Python', 'C', 'Algorithms'],
    icon: '🎓',
  },
  {
    year: '2024',
    title: 'Full Stack Foundations',
    description: 'Built full-stack web apps with React and FastAPI. Explored databases, REST APIs, and cloud deployment.',
    tags: ['React', 'FastAPI', 'MySQL', 'Docker'],
    icon: '🛠️',
  },
  {
    year: '2025 Q1',
    title: 'AI & ML Deep Dive',
    description: 'Discovered LangChain and FAISS, and built my first end-to-end RAG pipelines and semantic retrieval workflows.',
    tags: ['LangChain', 'FAISS', 'RAG'],
    icon: '🧠',
  },
  {
    year: '2025',
    title: 'Samsung Internship, Dabba AI & National Recognition',
    description: 'AI Intern at Samsung Innovation Campus (Sep–Nov 2025). Launched Dabba AI for 10,000+ documents, ranked Top 1,000 at SBI Youth Ideathon 2025 (SmartSant-IoT), and reached Top 25 Finalist at HP Dreams Unlocked 2025 (Dabba AI).',
    tags: ['Samsung Innovation Campus', 'Dabba AI', 'SBI Youth Ideathon', 'HP Top 25'],
    icon: '🚀',
  },
  {
    year: '2026',
    title: 'IEEE Publication & FlyRank AI',
    description: 'Co-authored IEEE conference paper on SmartSant-IoT (93.06% UTI detection accuracy). Completed Machine Learning Engineering Internship at FlyRank AI (Jul–Aug 2026).',
    tags: ['IEEE Xplore', 'Healthcare AI', 'FlyRank AI'],
    icon: '📜',
  },
  {
    year: 'Today',
    title: 'Building PathShala AI · B.Tech Final Year',
    description: 'Scaling PathShala AI — Bengali-first voice AI tutor for JEE, NEET, WBJEE & UPSC — while completing B.Tech CSE at Brainware University.',
    tags: ['PathShala AI', 'Voice AI', 'RAG', 'B.Tech 2027'],
    icon: '🚀',
  },
];

export const STARTUPS = [
  {
    id: 'pathshala-ai',
    logoUrl: '/pathshala-logo.webp',
    name: 'PathShala AI',
    tagline: 'Speak in Bengali. Crack Any Exam.',
    status: 'Beta Cohort',
    statusColor: 'yellow',
    description: 'Join 500+ students on PathShalaAI. The AI-powered voice tutor for JEE, NEET, WBJEE & UPSC. Bengali-first, exam-focused explanations in minutes.',
    problem: 'Quality competitive exam preparation is locked behind expensive coaching, and language barriers make it harder for regional medium students to crack national exams.',
    solution: 'Voice-based learning and explanations in Bengali in under 2 minutes. Speak doubts out loud and receive instant, exam-focused voice explanations.',
    tech: ['Voice AI', 'RAG', 'LangChain', 'FastAPI', 'React'],
    architecture: 'User Voice → React UI → FastAPI → Whisper → LangChain → Gemma → TTS → User',
    website: 'https://www.pathshala-ai.com/',
    linkedin: 'https://www.linkedin.com/company/pathshalaaiindia/',
  },
];

export const CERTIFICATIONS = [
  { name: 'ML Engineering Internship', issuer: 'FlyRank AI', year: '2026', type: 'Jul — Aug 2026' },
  { name: 'IBM Industrial Training', issuer: 'IBM', year: '2026', type: 'Jul — Aug 2026' },
  { name: 'Samsung Innovation Campus', issuer: 'Samsung', year: '2025', type: 'AI Intern (Sep — Nov)' },
  {
    name: 'IEEE Conference Publication',
    issuer: 'IEEE Xplore',
    year: '2026',
    type: 'Co-Author',
    url: 'https://ieeexplore.ieee.org/document/11496008',
  },
  { name: 'HP Dreams Unlocked', issuer: 'HP India', year: '2025', type: 'Top 25 Finalist' },
  { name: 'Microsoft Certified Professional', issuer: 'Microsoft', year: 'Cloud', type: 'Cloud Completion' },
];

export const GITHUB_USERNAME = 'chandril-mallick';

export const CURATED_REPOS = [
  'crashlens_ai',
  'VoiceFlow-AI',
  'sdn-net-guard',
  'ddos-attack-detection-sdn-ann',
  'quoteflow-ai-service',
];
