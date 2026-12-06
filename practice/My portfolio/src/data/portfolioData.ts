export const IDENTITY = {
  firstName: 'TAMESH',
  lastName: 'BHAVE',
  displayName: 'TAMESH BHAVE',
  age: 21,
  degree: 'B.Tech CSE',
  college: 'VIT-AP',
  focus: 'Full-Stack & Applied AI Development',
} as const;

export const CONTACT = {
  email: 'tameshbhave1@gmail.com',
  emailSecondary: 'tameshbhave@gmail.com',
  phone: '+91 7020536632',
  whatsappUrl: 'https://wa.me/917020536632',
  whatsappDisplay: '+91 7020536632',
} as const;

export interface Social {
  id: string;
  name: string;
  handle: string;
  url: string;
  category: 'Social' | 'Developer' | 'Learning';
  preview: string;
}

export const SOCIALS: Social[] = [
  { id: 'github', name: 'GitHub', handle: '@TAMESH-ACE-CODErS', url: 'https://github.com/TAMESH-ACE-CODErS', category: 'Developer', preview: 'Live public repos, recent commits and contribution heatmap.' },
  { id: 'linkedin', name: 'LinkedIn', handle: '/in/tamesh-bhave-6110bb321', url: 'https://www.linkedin.com/in/tamesh-bhave-6110bb321/', category: 'Social', preview: 'Professional network and selected work history.' },
  { id: 'peerlist', name: 'Peerlist', handle: '@tameshbhave', url: 'https://peerlist.io/tameshbhave', category: 'Social', preview: 'Peer-reviewed developer community presence.' },
  { id: 'producthunt', name: 'Product Hunt', handle: '@tamesh_bhave', url: 'https://www.producthunt.com/@tamesh_bhave', category: 'Social', preview: 'Launches and community feedback loops.' },
  { id: 'youtube', name: 'YouTube', handle: '@tameshbhave', url: 'https://www.youtube.com/@tameshbhave', category: 'Social', preview: 'Build logs, dev logs and 3D process films.' },
  { id: 'substack', name: 'Substack', handle: '@tameshbhave', url: 'https://substack.com/@tameshbhave', category: 'Social', preview: 'Essays on engineering, fitness and craft.' },
  { id: 'devto', name: 'Dev.to', handle: '@tameshbhave1', url: 'https://dev.to/tameshbhave1', category: 'Social', preview: 'Technical write-ups and deep dives.' },
  { id: 'hashnode', name: 'Hashnode', handle: '@tameshbhave', url: 'https://hashnode.com/@tameshbhave', category: 'Social', preview: 'Blogging and engineering notes.' },
  { id: 'stackoverflow', name: 'Stack Overflow', handle: 'users/33184310/tamesh-bhave', url: 'https://stackoverflow.com/users/33184310/tamesh-bhave', category: 'Learning', preview: 'Q&A reputation and problem-solving history.' },
  { id: 'instagram', name: 'Instagram', handle: '@tameshbhave01', url: 'https://www.instagram.com/tameshbhave01/', category: 'Social', preview: 'Studio sketches, gym days and travel.' },
  { id: 'leetcode', name: 'LeetCode', handle: 'u/Tamesh-1', url: 'https://leetcode.com/u/Tamesh-1/', category: 'Learning', preview: '150+ DSA problems solved and contest rating.' },
  { id: 'hackerrank', name: 'HackerRank', handle: 'tamesh_success_1', url: 'https://www.hackerrank.com/profile/tamesh_success_1', category: 'Learning', preview: 'Challenge performance and skill badges.' },
  { id: 'codechef', name: 'CodeChef', handle: 'tameshbhave1', url: 'https://www.codechef.com/users/tameshbhave1', category: 'Learning', preview: 'Quizzes, leaderboards and job funnels.' },
  { id: 'geeksforgeeks', name: 'GeeksforGeeks', handle: 'tameshacecodes', url: 'https://www.geeksforgeeks.org/profile/tameshacecodes', category: 'Learning', preview: 'Interview prep and competitive programming.' },
];

export interface Project {
  id: string;
  name: string;
  url: string;
  tagline: string;
  description: string;
  accent: string;
}

export const PROJECTS: Project[] = [
  { id: 'aurel', name: 'Aurel — Ultra-Premium Cafe Demo', url: 'https://aurel-pink.vercel.app/', tagline: '3D model + immersive commerce', description: 'Immersive ultra-premium cafe experience with real-time 3D presentation.', accent: '#e879a9' },
  { id: 'sacred-circle', name: 'Sacred Circle — Client Website', url: 'https://sacred-circle-six.vercel.app/', tagline: 'Client launch site', description: 'Production client website delivered end to end.', accent: '#8f7bd8' },
  { id: 'pulsegym', name: 'PulseGym — Fitness Demo Website', url: 'https://gym-demo-lilac-psi.vercel.app/', tagline: 'Fitness demo build', description: 'High-energy fitness studio demo with booking-style UI.', accent: '#5aa9e6' },
  { id: 'shaanvi', name: 'Shaanvi Aanand Tiwari — Custom Portfolio', url: 'https://shaanvi-aanand-tiwari-portfolio.vercel.app', tagline: 'Collaboration', description: 'Custom creative portfolio collaboration.', accent: '#f0a35e' },
  { id: 'pratham', name: 'Pratham Telang — Portfolio Collaboration', url: 'https://prathamtelang-portfolio.vercel.app/', tagline: 'Collaboration', description: 'Technical collaboration on personal portfolio stack.', accent: '#57b57d' },
];

export interface TechItem { label: string; href: string; icon: string; }
export interface TechGroup { group: string; items: TechItem[]; }

export const TECH_GROUPS: TechGroup[] = [
  { group: 'Core & AI / CV', items: [
    { label: 'Python', href: 'https://www.python.org/', icon: 'python' },
    { label: 'OpenCV', href: 'https://opencv.org/', icon: 'opencv' },
    { label: 'NumPy', href: 'https://numpy.org/', icon: 'numpy' },
    { label: 'Pandas', href: 'https://pandas.pydata.org/', icon: 'pandas' },
    { label: 'Scikit-Learn', href: 'https://scikit-learn.org/', icon: 'sklearn' },
    { label: 'FastAPI', href: 'https://fastapi.tiangolo.com/', icon: 'fastapi' },
    { label: 'Django', href: 'https://www.djangoproject.com/', icon: 'django' },
    { label: 'Flask (upcoming)', href: 'https://flask.palletsprojects.com/', icon: 'flask' },
  ]},
  { group: 'Web & Tooling', items: [
    { label: 'React / MERN', href: 'https://react.dev/', icon: 'react' },
    { label: 'HTML5', href: 'https://developer.mozilla.org/en-US/docs/Web/HTML', icon: 'html5' },
    { label: 'CSS3', href: 'https://developer.mozilla.org/en-US/docs/Web/CSS', icon: 'css3' },
    { label: 'JavaScript / TypeScript', href: 'https://www.typescriptlang.org/', icon: 'javascript-typescript' },
    { label: 'Git/GitHub', href: 'https://github.com/', icon: 'git' },
    { label: 'VS Code', href: 'https://code.visualstudio.com/', icon: 'vscode' },
    { label: 'Vercel', href: 'https://vercel.com/', icon: 'vercel' },
    { label: 'Claude CLI', href: 'https://claude.ai/', icon: 'claude' },
    { label: 'OpenCode CLI', href: 'https://opencode.ai/', icon: 'opencode' },
    { label: '.mcp Setup', href: 'https://modelcontextprotocol.io/', icon: 'mcp' },
    { label: 'Agent Skills Setup', href: 'https://agentskills.io/', icon: 'agentskills' },
    { label: 'LeetCode (150+ DSA)', href: 'https://leetcode.com/u/Tamesh-1/', icon: 'leetcode' },
  ]},
  { group: 'Non-Technical & Execution', items: [
    { label: 'Sales & Cold Calling', href: '#contact', icon: 'sales' },
    { label: 'Market Research', href: '#contact', icon: 'research' },
    { label: 'Communication & Public Speaking', href: '#contact', icon: 'speaking' },
    { label: 'Leadership & Team Execution', href: '#contact', icon: 'leadership' },
    { label: 'Problem Solving', href: '#contact', icon: 'problem' },
    { label: 'Aptitude', href: '#contact', icon: 'aptitude' },
    { label: 'Time & Planning Systems', href: '#contact', icon: 'planning' },
    { label: 'AEO / SEO / GEO & Prompt Engineering', href: '#contact', icon: 'seo' },
  ]},
];

export const FUTURE_BADGES: string[] = ['Forward Deployed Engineering (FDE)', 'MLOps', 'DevOps'];

export const ACHIEVEMENTS: string[] = [
  'E-Summit IIT Bombay — Top 8 rank out of 100+ teams',
  '150+ LeetCode DSA problems solved',
  'Hackathons, Sales & Cold Calling outreach, Market Research, AEO / SEO / GEO optimization, Prompt Engineering',
];

export type BookCategory = 'self-development' | 'comic-story';

export interface Book {
  title: string;
  author: string;
  slug: string;
  cover: string;
  gradient: string;
  takeaway: string;
  status: 'Completed' | 'In Progress';
  accent: string;
  image?: string;
  category: BookCategory;
  taught?: string;
  significance?: string;
}

export const BOOKS: Book[] = [
  { title: 'Deep Work', author: 'Cal Newport', slug: 'deep-work', cover: 'DW', accent: '#60a5fa', gradient: 'linear-gradient(160deg,#0b1220 0%,#1e3a5f 45%,#0b1020 100%)', takeaway: 'Focused blocks beat fragmented effort for deep engineering.', status: 'Completed', category: 'self-development' },
  { title: 'Atomic Habits', author: 'James Clear', slug: 'atomic-habits', cover: 'AH', accent: '#f59e0b', gradient: 'linear-gradient(160deg,#fffaf0 0%,#fde68a 40%,#f59e0b 100%)', takeaway: 'Small repeatable systems compound into identity-level change.', status: 'Completed', category: 'self-development' },
  { title: 'The Design of Everyday Things', author: 'Don Norman', slug: 'the-design-of-everyday-things', cover: 'DOET', accent: '#2563eb', gradient: 'linear-gradient(160deg,#1d4ed8 0%,#60a5fa 45%,#eff6ff 100%)', takeaway: 'Clarity of affordance is the core of good product design.', status: 'Completed', category: 'self-development' },
  { title: 'Meditations', author: 'Marcus Aurelius', slug: 'meditations', cover: 'M', accent: '#d97706', gradient: 'linear-gradient(160deg,#3f2a14 0%,#92400e 45%,#1c1917 100%)', takeaway: 'Practiced stoicism for resilience under delivery pressure.', status: 'In Progress', category: 'self-development' },
  { title: 'The Alchemist', author: 'Paulo Coelho', slug: 'the-alchemist', cover: 'A', accent: '#fb923c', gradient: 'linear-gradient(160deg,#7c2d12 0%,#ea580c 45%,#fef3c7 100%)', takeaway: 'Personal legend work — listening before building.', status: 'In Progress', category: 'self-development' },
];

export const NAME_MEANING = {
  primary: 'TAMESH',
  former: 'TAMEESH',
  formerDevanagari: 'तमीश',
  meaning: 'Lord of Darkness — God of Night — poetically, The Moon.',
  rootWord: 'Tama (तम)',
  rootMeaning: 'Darkness / Night',
  suffix: '-esh (ईश)',
  suffixMeaning: 'Lord / Ruler',
  totalMeaning: 'Lord of Darkness (and poetically, The Moon, which rules the night sky).',
  surname: 'BHAVE',
  surnameOrigin: 'Marathi surname derived from the Sanskrit word bhāva / bhava (भाव)',
  surnameMeaning: 'Emotion, feeling, state of being, or existence.',
  petName: 'SAMADHNYA / SAMADHANAYA',
  petBase: 'Samādhāna (समाधान)',
  petBaseMeaning: 'For peace of mind, for resolution / solution, or toward deep focus and contentment.',
  petSuffix: '-āya (आय)',
  petSuffixMeaning: 'Sanskrit dative case — "for" or "unto".',
  petLiteralMeaning: 'For contentment, for a solution, or for inner stillness.',
  petRelated: [
    'Samadhan (समाधान — satisfaction, contentment, or solution)',
    'Samadhaya (समाधाय — Sanskrit indeclinable form meaning "having focused the mind" or "being intent upon")',
  ],
} as const;

export const ADMIN_PIN = '2026';
export const SHEETS_WEBHOOK_URL: string = (import.meta.env.VITE_SHEETS_WEBHOOK_URL as string) || '';
export const RESUME_PUBLIC_PATH = '/resumes/tamesh-bhave-resume.pdf';
export const RESUME_IMAGE_PUBLIC_PATH = '/resumes/tamesh-bhave-resume.jpg';
