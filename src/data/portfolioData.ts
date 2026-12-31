export type ProjectCategory = 'All' | 'GenAI / Agentic' | 'RAG' | 'Full Stack';

export interface SocialLink {
  id: 'linkedin' | 'github' | 'leetcode' | 'email';
  label: string;
  handle: string;
  href: string;
}

export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  division?: string;
  location: string;
  period: string;
  type: string;
  highlights: {
    text: string;
    metric?: string;
  }[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  featured?: boolean;
  summary: string;
  highlights: string[];
  metrics: {
    value: string;
    label: string;
  }[];
  techStack: string[];
  imageUrl?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  /** Used for bespoke product/architecture preview when no screenshot is uploaded yet */
  previewKind?: 'dealerpulse';
  /** Optional links — populate easily once ready */
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  kind: 'Certification' | 'Course';
  detail?: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period?: string;
}

export const PROFILE = {
  name: 'Shashin R',
  initials: 'SR',
  headline: 'Software Engineer (SDE)',
  subheadline: 'Full Stack & GenAI Developer',
  location: 'Chennai, Tamil Nadu, India',
  phone: '+91 9043319174',
  phoneHref: 'tel:+919043319174',
  email: 'shashinrajkumar@gmail.com',
  emailHref: 'mailto:shashinrajkumar@gmail.com',
  avatarUrl: './images/profile.jpg',
  resumeUrl: './Shashin_R_Resume.pdf',
  availability: '2027 Batch · Seeking SDE Roles (Full Stack & GenAI)',
  summary:
    'Final-year B.E. Computer Science student (2027 batch) with SDE internship experience at Ford GTBC across agentic AI, BigQuery sales analytics and ML forecasting. Proficient in Python, FastAPI, LangGraph and RAG, with full-stack projects in React and Node.js. Targeting SDE / Software Engineer roles in Full Stack and GenAI.',
  aboutLead:
    'I build reliable, measurable software at the intersection of full-stack engineering and applied Generative AI.',
  aboutBody: [
    'During my SDE internship at Ford Global Technology & Business Center (GTBC) in Chennai, I developed LangGraph-based agentic AI systems over BigQuery sales data and engineered a LightGBM forecasting pipeline that cut backtested MAPE from 24.93% to 2.93%.',
    'I enjoy turning ambiguous, data-heavy workflows into fast, governed products — from tuning LLM reasoning effort and query prefetching for cost/latency efficiency to designing React interfaces backed by FastAPI, Node.js, MongoDB, and vector retrieval.',
  ],
  education: {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'R.M.K. College of Engineering and Technology',
    location: 'Puduvoyal, Chennai',
    expectedGraduation: '2027',
    cgpa: '7.46',
  },
  socialLinks: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/shashin-r',
      href: 'https://linkedin.com/in/shashin-r',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/shashin2006',
      href: 'https://github.com/shashin2006',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      handle: 'leetcode.com/u/7TvIJb5ndZ',
      href: 'https://leetcode.com/u/7TvIJb5ndZ/',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'shashinrajkumar@gmail.com',
      href: 'mailto:shashinrajkumar@gmail.com',
    },
  ] as SocialLink[],
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '2.93%',
    label: 'Forecast MAPE',
    context: 'Down from 24.93% with LightGBM backtesting',
  },
  {
    value: '−43%',
    label: 'Sales AI Latency',
    context: 'And 50% lower LLM cost on DealerPulse',
  },
  {
    value: '−30%',
    label: 'Retrieval Latency',
    context: 'NoteFlow MongoDB + FAISS architecture',
  },
  {
    value: '+75%',
    label: 'Accuracy Gain',
    context: 'InvestIQ GenAI recommendations on validation',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'ford-gtbc',
    role: 'SDE Intern',
    company: 'Ford Motor Private Limited',
    division: 'Ford Global Technology & Business Center (GTBC)',
    location: 'Chennai',
    period: 'June 2026 – July 2026',
    type: 'Internship',
    highlights: [
      {
        text: 'Developed an agentic AI application using LangGraph and FordLLM to generate sales insights from BigQuery data.',
      },
      {
        text: 'Engineered a forecasting model for FDAF using LightGBM with backtesting on historical data, reducing MAPE from 24.93% to 2.93%.',
        metric: 'MAPE 24.93% → 2.93%',
      },
      {
        text: 'Prototyped a working agentic chatbot in the 2-day MS Tech AI Agentic Hackathon 2026 (Track 2), unifying sales, fleet, dealer and manager data, enabling managers to check the status of every dealer in a selected region.',
        metric: 'Hackathon Track 2 Prototype',
      },
    ],
    tags: ['LangGraph', 'FordLLM', 'BigQuery', 'LightGBM', 'Agentic AI', 'Python'],
  },
  {
    id: 'sinthan-ai',
    role: 'Full Stack GenAI Intern',
    company: 'Sinthan AI Academy',
    location: 'Chennai',
    period: 'June 2025 – July 2025',
    type: 'Internship',
    highlights: [
      {
        text: 'Delivered full-stack Generative AI applications using LLMs, fine-tuning and RAG pipelines, integrating the models with the frontend and backend and cutting API response latency by 15–20% through performance optimization.',
        metric: '15–20% Faster APIs',
      },
    ],
    tags: ['LLMs', 'Fine-Tuning', 'RAG', 'Full Stack', 'API Optimization'],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'GenAI / Agentic',
  'RAG',
  'Full Stack',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dealerpulse',
    title: 'DealerPulse',
    subtitle: 'Sales AI Platform',
    categories: ['GenAI / Agentic'],
    featured: true,
    summary:
      'LLM-powered (FordLLM) S4 sales-insights platform that transforms field managers’ natural-language questions into governed BigQuery analytics with cached cloud PDF reporting.',
    highlights: [
      'Built an LLM-powered (FordLLM) S4 sales-insights feature converting field managers’ natural-language questions into governed analytics, cutting latency by 43% and cost by 50% via prefetched queries and reasoning-effort tuning.',
      'Implemented on-demand PDF reporting with one-click download and cached cloud delivery, serving repeat requests from storage instead of re-running the full data-to-PDF pipeline.',
    ],
    metrics: [
      { value: '−43%', label: 'Query Latency' },
      { value: '−50%', label: 'LLM Cost' },
    ],
    techStack: ['Python', 'FastAPI', 'LangGraph', 'BigQuery', 'GCP', 'Phoenix Observability'],
    previewKind: 'dealerpulse',
  },
  {
    id: 'noteflow',
    title: 'NoteFlow',
    subtitle: 'Intelligent RAG Application',
    categories: ['RAG', 'Full Stack'],
    summary:
      'Semantic note question-answering application combining a FastAPI + LangGraph RAG pipeline with FAISS vector search, persistent chat history in MongoDB, and a React frontend.',
    highlights: [
      'Architected a FastAPI backend with a RAG pipeline using all-MiniLM-L6-v2 embeddings, a FAISS vector index and nemotron-3-super-120b for semantic question answering over user notes.',
      'Designed the MongoDB schema for document storage and persistent chat history alongside the vector index, cutting retrieval latency by 30%.',
    ],
    metrics: [{ value: '−30%', label: 'Retrieval Latency' }],
    techStack: [
      'Python',
      'FastAPI',
      'LangGraph',
      'React.js',
      'MongoDB',
      'FAISS',
      'OpenRouter',
      'Hugging Face',
    ],
    imageUrl: './images/project.png',
    imageAlt: 'NoteFlow AI architecture diagram showing summarize, extract, organize, and generate insights flows',
    imageFit: 'contain',
    imageBg: '#000000',
  },
  {
    id: 'investiq',
    title: 'InvestIQ',
    subtitle: 'Financial Advisory Platform',
    categories: ['Full Stack', 'GenAI / Agentic'],
    summary:
      'MERN-stack financial advisory platform delivering personalized loan and insurance recommendations powered by Apache-licensed Generative AI models.',
    highlights: [
      'Created a MERN-based financial advisory platform with RESTful APIs and MongoDB, delivering personalized loan and insurance recommendations.',
      'Incorporated Apache-licensed Generative AI models, improving recommendation accuracy by 75% on validation inputs.',
    ],
    metrics: [{ value: '+75%', label: 'Validation Accuracy' }],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'HTML', 'CSS'],
    imageUrl: './images/project2.png',
    imageAlt: 'InvestIQ financial planning web platform interface showcasing Finance Planner, Loan Eligibility Prediction, and Insurance Planning',
    imageFit: 'cover',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    description: 'Core programming & querying',
    skills: ['Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    id: 'genai',
    title: 'Generative AI',
    description: 'Agentic workflows & retrieval',
    skills: ['LangGraph', 'LangChain', 'RAG', 'Agentic AI', 'LLMs', 'FAISS', 'Hugging Face'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    description: 'Service design & integration',
    skills: ['FastAPI', 'Node.js', 'Express.js', 'RESTful APIs'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Responsive web interfaces',
    skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'data-cloud',
    title: 'Databases & Cloud',
    description: 'Storage, analytics & cloud infra',
    skills: ['MongoDB', 'MySQL', 'Google BigQuery', 'Google Cloud Platform (GCP)'],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    description: 'Forecasting & tabular modeling',
    skills: ['LightGBM', 'XGBoost'],
  },
  {
    id: 'tools',
    title: 'Tools & Fundamentals',
    description: 'Observability, version control & CS core',
    skills: ['Git', 'GitHub', 'Phoenix (LLM Observability)', 'Data Structures & Algorithms'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Certified System Administrator (CSA)',
    issuer: 'ServiceNow',
    kind: 'Certification',
  },
  {
    title: 'AI & ML: Supervised and Unsupervised Learning',
    issuer: 'Corizo',
    kind: 'Course',
  },
  {
    title: 'Full Stack & Generative AI Master Class',
    issuer: 'Specialization Course',
    kind: 'Course',
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    role: 'Vice Treasurer',
    organization: 'CSI Student Chapter',
    period: '2025–2026',
  },
  {
    role: 'Student Coordinator',
    organization: 'Technical Symposium, R.M.K. College of Engineering and Technology',
  },
];

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
] as const;
