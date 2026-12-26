// Everything mini Kannan knows. Answers come only from the portfolio and the resume.
// Anything not covered here (personal details, tools not listed) gets an honest
// "not on my portfolio, ask me directly" reply, never a guess.

export type ChatAction =
  | { kind: 'section'; label: string; target: string }
  | { kind: 'link'; label: string; href: string; download?: string; external?: boolean };

export interface ChatAnswer {
  text: string;
  actions?: ChatAction[];
  followUps?: string[];
}

interface Intent {
  id: string;
  /** Single words match whole words only (plural-insensitive); phrases match word sequences. */
  keys: string[];
  answer: () => ChatAnswer;
}

const EMAIL = 'kannan231600@gmail.com';
const PHONE = '+91 91501 52227';
export const RESUME_URL = 'assets/document/Gokulakannan_A_Software_Engineer_Resume.pdf';
export const RESUME_FILE = 'Gokulakannan_A_Software_Engineer_Resume.pdf';

const years = (): string => {
  const start = new Date(2025, 2, 10).getTime();
  return ((Date.now() - start) / (1000 * 60 * 60 * 24 * 365.25)).toFixed(1) + '+';
};

const act = {
  projects: { kind: 'section', label: 'See projects', target: 'projects' } as ChatAction,
  skills: { kind: 'section', label: 'See skills', target: 'skill' } as ChatAction,
  workflow: { kind: 'section', label: 'See my workflow', target: 'workflow' } as ChatAction,
  experience: { kind: 'section', label: 'See experience', target: 'experience' } as ChatAction,
  education: { kind: 'section', label: 'See education', target: 'education' } as ChatAction,
  contact: { kind: 'section', label: 'Contact section', target: 'contact' } as ChatAction,
  resume: { kind: 'link', label: 'Download resume', href: RESUME_URL, download: RESUME_FILE } as ChatAction,
  email: { kind: 'link', label: 'Email me', href: `mailto:${EMAIL}` } as ChatAction,
  whatsapp: { kind: 'link', label: 'WhatsApp', href: 'https://wa.me/919150152227', external: true } as ChatAction,
  linkedin: { kind: 'link', label: 'LinkedIn', href: 'https://linkedin.com/in/gokulakannan03', external: true } as ChatAction,
  github: { kind: 'link', label: 'GitHub', href: 'https://github.com/Kannan-Dev-01', external: true } as ChatAction,
  triyomSoftware: { kind: 'link', label: 'triyomsoftware.com', href: 'https://triyomsoftware.com', external: true } as ChatAction,
  triyomMedia: { kind: 'link', label: 'triyommedia.com', href: 'https://triyommedia.com', external: true } as ChatAction,
  sara: { kind: 'link', label: 'sarapreschool.com', href: 'https://sarapreschool.com', external: true } as ChatAction,
  nenaiCode: { kind: 'link', label: 'Nenai code', href: 'https://github.com/Kannan-Dev-01/nenai', external: true } as ChatAction,
  nenaiApk: { kind: 'link', label: 'Download Nenai APK', href: 'https://github.com/Kannan-Dev-01/nenai/releases/latest', external: true } as ChatAction,
  kanakxCode: { kind: 'link', label: 'KanakX code', href: 'https://github.com/Kannan-Dev-01/kanakx', external: true } as ChatAction,
  kanakxApk: { kind: 'link', label: 'Download KanakX APK', href: 'https://github.com/Kannan-Dev-01/kanakx/releases/latest', external: true } as ChatAction,
};

export const STARTER_QUESTIONS = [
  'Who are you?',
  'What is your tech stack?',
  'How do you build apps with AI?',
  'What have you built?',
  'What is your degree?',
  'How can I contact you?',
];

const MAIN_STACK = 'Angular and TypeScript, with SQL and Java basics, plus full-stack and native work built with Claude Code';

const INTENTS: Intent[] = [
  // ---------- Small talk ----------
  {
    id: 'greeting',
    keys: ['hi', 'hello', 'hey', 'hii', 'hai', 'vanakkam', 'good morning', 'good evening', 'good afternoon', 'yo', 'sup'],
    answer: () => ({
      text: "Hi! I'm mini Kannan, a small version of Gokulakannan. Ask me about my skills, projects, experience, degree or how to reach me.",
      followUps: ['Who are you?', 'What is your tech stack?', 'What have you built?'],
    }),
  },

  // ---------- Who ----------
  {
    id: 'about',
    keys: ['who are you', 'about you', 'about yourself', 'yourself', 'introduce', 'introduction', 'who is', 'gokulakannan', 'summary', 'profile', 'describe yourself', 'full name', 'your name', 'name'],
    answer: () => ({
      text:
        `I'm Gokulakannan A, a Software Engineer in Chennai with ${years()} years of experience. ` +
        'I build complete, responsive full-stack apps on my own: database, server APIs, web UI and native apps for iOS, macOS, Android and Windows, using AI (Claude Code) as my everyday development partner. ' +
        'I have a B.E. in Electronics and Communication Engineering.',
      actions: [act.resume, act.projects],
      followUps: ['How do you build apps with AI?', 'Where do you work?', 'What is your degree?'],
    }),
  },
  {
    id: 'personal',
    keys: ['age', 'how old', 'old are you', 'birthday', 'birth', 'born', 'dob', 'date of birth', 'married', 'marriage', 'wife', 'girlfriend', 'boyfriend', 'single', 'family', 'father', 'mother', 'parents', 'sibling', 'brother', 'sister', 'religion', 'caste', 'height', 'weight', 'hobby', 'hobbies', 'free time', 'favourite', 'favorite', 'food', 'movie', 'song', 'sport', 'cricket', 'hometown', 'native place', 'address'],
    answer: () => ({
      text:
        "I keep personal details for a real conversation, so they aren't on this site. I'm happy to talk about my work: skills, projects, experience and education. For anything personal, message me directly.",
      actions: [act.email, act.whatsapp],
      followUps: ['Who are you?', 'What have you built?'],
    }),
  },

  // ---------- Work ----------
  {
    id: 'experience',
    keys: ['experience', 'experienced', 'years', 'how long', 'job', 'company', 'muoooum', 'triyom', 'employer', 'current role', 'role', 'position', 'designation', 'job title', 'where do you work', 'currently working', 'current company', 'fresher', 'work experience', 'office'],
    answer: () => ({
      text:
        `I'm a Software Engineer (full-time) at Muoooum Software, formerly Triyom Software Private Limited, in Chennai, since March 2025: ${years()} years. ` +
        "I build complete products end to end: database, server, web and native apps for iOS, Android, macOS and Windows, with AI as my everyday development partner. So no, I'm not a fresher.",
      actions: [act.experience],
      followUps: ['How did your role grow?', 'What did you build at Muoooum?', 'What is your tech stack?'],
    }),
  },
  {
    id: 'timeline',
    keys: ['career', 'journey', 'timeline', 'growth', 'grow', 'progress', 'progression', 'promoted', 'promotion', 'milestone', 'started', 'start', 'first year', 'joined', 'history', 'path'],
    answer: () => ({
      text:
        'Mar 2025, Frontend: joined as a Software Engineer building Angular applications and a reusable UI component library.\n' +
        'Mar 2026, Full-Stack + Native, AI-First: moved to full-stack and native work: the VIYU app on four platforms and an eight-app Clinic domain, all built with Claude.\n' +
        'Today: I take an idea to a complete, responsive full-stack app on my own.',
      actions: [act.experience],
      followUps: ['What is VIYU?', 'Tell me about the Clinic apps'],
    }),
  },
  {
    id: 'muoooum',
    keys: ['what does muoooum do', 'about muoooum', 'about your company', 'what does your company do', 'company do', 'what did you build at muoooum', 'build at muoooum', 'at muoooum', 'at work'],
    answer: () => ({
      text:
        "At Muoooum Software I work on VIYU, the company's flagship native app for macOS, iOS, Android and Windows, and on the Clinic domain: eight connected business apps that install into VIYU from its built-in app store. " +
        'Earlier I built the Niral enterprise platform and a shared UI component library.',
      actions: [act.projects],
      followUps: ['What is VIYU?', 'Tell me about the Clinic apps', 'What is Niral?'],
    }),
  },
  {
    id: 'responsibilities',
    keys: ['responsibility', 'responsibilities', 'day to day', 'daily work', 'what do you do', 'duties', 'contribution', 'contributions', 'achievement', 'achievements', 'accomplishment'],
    answer: () => ({
      text:
        'My key contributions:\n' +
        '• Build complete full-stack apps AI-first with Claude, from concept questions and planning to code, tests and review.\n' +
        '• Ship the VIYU native app on macOS, iOS, Android and Windows, keeping behaviour the same on every platform.\n' +
        '• Develop a Clinic domain of eight connected apps, with database, server and UI delivered together.\n' +
        '• Design schemas and migrations, write server APIs, and keep data in sync between users in real time.\n' +
        '• Built a shared UI component library and the Niral enterprise platform.\n' +
        '• Work with product owners and testers in an Agile team, from first concept to release.',
      actions: [act.experience],
      followUps: ['How do you build apps with AI?', 'What have you built?'],
    }),
  },

  // ---------- Skills ----------
  {
    id: 'frontend',
    keys: ['frontend', 'front end', 'ui developer', 'web development', 'web developer', 'user interface'],
    answer: () => ({
      text:
        'Frontend is where I started: Angular, TypeScript, RxJS and Signals, React, HTML5 and SCSS, responsive and mobile-first. ' +
        'I built the Niral enterprise platform and a library of 20+ reusable components, and improved Angular performance with lazy and deferred loading, change detection strategies and code splitting.',
      actions: [act.skills],
      followUps: ['What is Niral?', 'Backend skills?', 'Do you build mobile apps?'],
    }),
  },
  {
    id: 'backend',
    keys: ['backend', 'back end', 'server side', 'database', 'databases', 'db', 'api', 'rest', 'server', 'migration', 'schema', 'full stack', 'fullstack', 'data model'],
    answer: () => ({
      text:
        'I know SQL basics. With Claude Code I deliver the database, REST APIs and server code for the Clinic apps, with every data change pushed to all signed-in users in real time. ' +
        'In the Clinic apps the database, server and UI ship together in every release.',
      actions: [act.workflow],
      followUps: ['How do you handle real-time updates?', 'Tell me about the Clinic apps'],
    }),
  },
  {
    id: 'realtime',
    keys: ['real time', 'realtime', 'live update', 'live updates', 'sync', 'synchronization', 'websocket', 'socket', 'push notification', 'push notifications', 'notification', 'notifications', 'chat', 'messaging', 'two users', 'concurrent'],
    answer: () => ({
      text:
        'Real-time is core to my apps: when one user changes data, every other signed-in user sees it at once, without reloading. I test it with two users changing data at the same time. ' +
        'VIYU also has real-time messaging and push notifications that behave the same on all four platforms.',
      followUps: ['What is VIYU?', 'How do you test?'],
    }),
  },
  {
    id: 'native',
    keys: ['native', 'mobile', 'android', 'ios', 'iphone', 'ipad', 'macos', 'mac', 'windows', 'desktop', 'mobile app', 'native app', 'cross platform', 'app store', 'play store', 'signed', 'release build'],
    answer: () => ({
      text:
        "Yes. I built VIYU for macOS, iOS, Android and Windows with Claude Code, as one product with real-time chat and push notifications. I don't write Swift, Kotlin or C# by hand; my hand-coding strength is Angular and TypeScript. " +
        'My personal Android apps, Nenai and KanakX, use Capacitor, and I handle signed app releases.',
      actions: [act.projects],
      followUps: ['What is VIYU?', 'What is Nenai?', 'What is KanakX?'],
    }),
  },
  {
    id: 'spoken',
    keys: ['speak', 'spoken', 'do you speak', 'languages do you speak', 'language do you speak', 'tamil', 'english', 'mother tongue', 'native language', 'communicate', 'communication language', 'hindi'],
    answer: () => ({
      text: 'I speak Tamil and English. I work in English every day with product owners, testers and reviewers.',
      followUps: ['Where are you based?', 'Are you open to new roles?'],
    }),
  },
  {
    id: 'languages',
    keys: ['programming language', 'programming languages', 'coding language', 'which language', 'what language', 'languages do you', 'code in'],
    answer: () => ({
      text:
        'By hand I code in TypeScript and JavaScript (Angular), HTML5 and SCSS, and I know SQL and Java basics. For server and native code I use Claude Code. And I speak Tamil and English.',
      actions: [act.skills],
      followUps: ['What is your tech stack?', 'Do you build mobile apps?'],
    }),
  },
  {
    id: 'performance',
    keys: ['performance', 'optimize', 'optimise', 'optimization', 'optimisation', 'lazy loading', 'lazy', 'code splitting', 'change detection', 'speed', 'fast', 'bundle'],
    answer: () => ({
      text:
        'I improved Angular performance with lazy loading, deferred loading, change detection strategies and code splitting. This site loads its first view in about 90 kB.',
      followUps: ['Frontend skills?', 'What is Niral?'],
    }),
  },
  {
    id: 'architecture',
    keys: ['architecture', 'design pattern', 'component driven', 'component based', 'structure', 'multi app', 'offline first', 'offline', 'scalable', 'clean code', 'best practice'],
    answer: () => ({
      text:
        'I structure products with component-driven design, multi-app domains on one shared data model (like the eight Clinic apps), and offline-first apps where it matters (Nenai and KanakX work fully offline). ' +
        'In Niral I architected the Angular shell with role-based routing and lazy-loaded feature modules.',
      followUps: ['Tell me about the Clinic apps', 'What is Niral?'],
    }),
  },
  {
    id: 'skills',
    keys: ['skill', 'skills', 'stack', 'tech stack', 'technologies', 'technology', 'tools', 'what do you know', 'expertise', 'good at', 'tech', 'skill set', 'skillset'],
    answer: () => ({
      text:
        'Frontend: Angular, TypeScript, RxJS and Signals, React, HTML5 and SCSS, responsive mobile-first UI.\n' +
        'Backend and data: REST API integration, SQL basics, PostgreSQL, real-time sync.\n' +
        'Native: iOS, macOS, Android and Windows apps built with Claude Code; Capacitor; Java basics.\n' +
        'AI: Claude and Claude Code, agentic workflows, AI code review.\n' +
        'Practices: component-driven design, offline-first apps, Git and GitHub, PR reviews, testing, Agile/Scrum.',
      actions: [act.skills],
      followUps: ['How do you build apps with AI?', 'Do you build mobile apps?', 'Backend skills?'],
    }),
  },
  {
    id: 'ai',
    keys: ['ai', 'claude', 'claude code', 'chatgpt', 'gpt', 'llm', 'copilot', 'workflow', 'process', 'how do you build', 'how do you work', 'agentic', 'prompt', 'artificial intelligence', 'ai first', 'with ai', 'using ai'],
    answer: () => ({
      text:
        'I build AI-first with Claude Code as my development partner. I bring the product thinking, the plan and the review:\n' +
        '1. Understand: ask every open question as a real scenario.\n' +
        '2. Plan: split the work into database, server and UI.\n' +
        '3. Build with AI: schema, migrations, APIs and UI together.\n' +
        '4. Responsive: check phones, tablets, laptops and desktops, light and dark.\n' +
        '5. Test: database, server and full-flow tests.\n' +
        '6. Ship: open a reviewed pull request and release.',
      actions: [act.workflow],
      followUps: ['Do you review the AI code?', 'What do you deliver?'],
    }),
  },
  {
    id: 'ai-review',
    keys: ['copy paste', 'review the ai', 'ai code', 'trust ai', 'just ai', 'only ai', 'without ai', 'replace you', 'own code', 'write code yourself', 'understand the code'],
    answer: () => ({
      text:
        "AI writes with me, not for me. I decide what to build, plan the database, server and UI, review every change, run the tests and fix the pull-request review comments before release. My experience as an Angular developer is what lets me judge the code AI produces.",
      followUps: ['How do you test?', 'How do you build apps with AI?'],
    }),
  },
  {
    id: 'deliver',
    keys: ['deliver', 'deliverable', 'deliverables', 'what do you deliver', 'end to end', 'complete app', 'whole app', 'alone', 'on your own', 'solo', 'independently'],
    answer: () => ({
      text:
        'Yes, I take an app from idea to release on my own. Every app comes with four parts: DB (schema, migrations and data), API (server endpoints and real-time sync), UI (responsive web and native screens) and QA (tests before every release).',
      actions: [act.workflow],
      followUps: ['What have you built?', 'How can I contact you?'],
    }),
  },
  {
    id: 'responsive',
    keys: ['responsive', 'mobile friendly', 'device', 'devices', 'screen size', 'screen sizes', 'tablet', 'dark mode', 'light mode', 'theme', 'mobile first'],
    answer: () => ({
      text:
        'Every screen I build works from 360 px phones to 1440 px desktops, portrait and landscape, in light and dark themes, with no layout breaks. This site too: try the theme button at the top.',
      followUps: ['How do you test?', 'How do you build apps with AI?'],
    }),
  },
  {
    id: 'testing',
    keys: ['test', 'testing', 'tested', 'qa', 'quality', 'bug', 'bugs', 'debug', 'debugging', 'code review', 'pull request', 'pr', 'unit test', 'how do you test'],
    answer: () => ({
      text:
        'Before every release I run database, server and full-flow tests (including two users changing data at the same time), check every screen at phone, tablet and desktop sizes, and resolve the pull-request review comments.',
      actions: [act.workflow],
      followUps: ['How do you build apps with AI?', 'What do you deliver?'],
    }),
  },
  {
    id: 'team',
    keys: ['team', 'teamwork', 'agile', 'scrum', 'sprint', 'collaborate', 'collaboration', 'product owner', 'business analyst', 'tester', 'communication', 'soft skill', 'soft skills', 'lead', 'leadership', 'manager'],
    answer: () => ({
      text:
        'I work in an Agile/Scrum team with product owners, business analysts and testers, from the first concept questions through release. I ask open questions as real scenarios before building, and I resolve review comments on every pull request.',
      followUps: ['How do you build apps with AI?', 'Why should we hire you?'],
    }),
  },
  {
    id: 'git',
    keys: ['git', 'github', 'version control', 'branch', 'commit', 'repository', 'repo'],
    answer: () => ({
      text: 'I use Git and GitHub every day: feature branches, pull requests with reviews, and fixing review comments before merging. My GitHub is @Kannan-Dev-01.',
      actions: [act.github],
      followUps: ['How do you test?', 'How can I contact you?'],
    }),
  },

  // ---------- Projects ----------
  {
    id: 'projects',
    keys: ['project', 'projects', 'portfolio', 'built', 'what have you built', 'products', 'work samples', 'show me your work', 'how many apps', 'apps have you'],
    answer: () => ({
      text:
        'At Muoooum Software: VIYU (a native app on 4 platforms) and the Clinic domain (8 connected apps).\n' +
        'Personal Android apps: Nenai (eye-drop and routine tracker) and KanakX (budget and expense splitting).\n' +
        'Earlier: the Niral enterprise platform, a UI component library of 20+ components, payslip and leave email templates, and live websites for Triyom Software, Triyom Media and Sara Preschool.',
      actions: [act.projects],
      followUps: ['What is VIYU?', 'Tell me about the Clinic apps', 'What is KanakX?'],
    }),
  },
  {
    id: 'viyu',
    keys: ['viyu'],
    answer: () => ({
      text:
        "VIYU is Muoooum's flagship app for macOS, iOS, Android and Windows, which I build with Claude Code as one product. " +
        'It has real-time messaging and push notifications that behave the same on every platform, and it hosts business apps like Clinic, installed from its built-in app store.',
      actions: [act.projects],
      followUps: ['Tell me about the Clinic apps', 'Do you build mobile apps?'],
    }),
  },
  {
    id: 'clinic',
    keys: ['clinic', 'hospital', 'healthcare', 'health', 'medical', 'patient', 'doctor', 'eight apps', '8 apps', 'clinic management'],
    answer: () => ({
      text:
        "The Clinic domain is a complete clinic management system of eight connected applications covering the clinic's day-to-day work on one shared data model. " +
        'For each app I deliver the database migrations, server APIs and UI together; changes appear instantly for every user, with request and approval flows. It installs into VIYU.',
      actions: [act.projects],
      followUps: ['What is VIYU?', 'How do you handle real-time updates?'],
    }),
  },
  {
    id: 'niral',
    keys: ['niral', 'enterprise', 'platform', 'user management', 'content management', 'api tester', 'role based'],
    answer: () => ({
      text:
        'Niral is a centralized Angular enterprise platform for managing users, content and applications, consolidating several siloed systems into one interface. ' +
        'I built the core shell with role-based routing and lazy-loaded feature modules, and four modules: User Management, Content Management, API Tester and Application Control.',
      actions: [act.projects],
      followUps: ['What is the UI component library?', 'Frontend skills?'],
    }),
  },
  {
    id: 'library',
    keys: ['component library', 'ui library', 'components', 'component', 'design system', 'library', 'reusable'],
    answer: () => ({
      text:
        'I built an in-house Angular component library of 20+ components: form controls, file and image uploaders and dynamic UI pieces, with consistent APIs and predictable theming, plus an internal tool to test each component on its own.',
      actions: [act.projects],
      followUps: ['What is Niral?', 'What have you built?'],
    }),
  },
  {
    id: 'emails',
    keys: ['email template', 'email templates', 'payslip', 'leave email', 'html email', 'outlook', 'gmail template'],
    answer: () => ({
      text:
        'I built a print-friendly payslip and leave-tracking emails in one HTML file, with table-based layouts so they render the same in Outlook, Gmail, Apple Mail and print.',
      actions: [act.projects],
      followUps: ['What have you built?'],
    }),
  },
  {
    id: 'nenai',
    keys: ['nenai', 'eye drop', 'eyedrop', 'medicine', 'medication', 'reminder', 'alarm', 'eye surgery'],
    answer: () => ({
      text:
        'Nenai is my personal Android app (React, TypeScript, Capacitor, Java), built while recovering from eye surgery. Every medicine gets its own schedule and taper, and a native Java alarm keeps ringing until answered, even in Do Not Disturb, re-arming on every dose, edit and reboot. ' +
        'It is fully offline with zero network calls, dark by default, in a large low-vision font.',
      actions: [act.nenaiCode, act.nenaiApk, act.projects],
      followUps: ['What is KanakX?', 'What have you built?'],
    }),
  },
  {
    id: 'kanakx',
    keys: ['kanakx', 'kanak', 'budget', 'expense', 'expenses', 'split', 'splitting', 'money', 'finance', 'bill'],
    answer: () => ({
      text:
        'KanakX is my personal budget and expense app for phone and tablet (Angular, Signals, Capacitor, SVG charts). It has budgets on three scopes, friend splits and settlements, light and dark themes, ' +
        'exports to Excel, CSV, PDF and image, and AES-256 encrypted backups with preview and undo. Every figure is verified: a CSV round-trip keeps ₹98,685.34 exact across 116 records.',
      actions: [act.kanakxCode, act.kanakxApk, act.projects],
      followUps: ['What is Nenai?', 'What have you built?'],
    }),
  },
  {
    id: 'websites',
    keys: ['website', 'websites', 'site', 'sites', 'sara', 'preschool', 'triyom media', 'triyom software', 'live site', 'live sites', 'live website', 'corporate site'],
    answer: () => ({
      text:
        'Live websites I built in 2025, all with Angular:\n' +
        '• Triyom Software: the corporate site for the brand, services and engineering work.\n' +
        "• Triyom Media: a responsive site for Triyom's media services, with smooth animations.\n" +
        '• Sara Preschool: a cheerful, family-friendly preschool site with parent resources and a simple admission flow.',
      actions: [act.triyomSoftware, act.triyomMedia, act.sara],
      followUps: ['Is this site built with Angular?', 'What have you built?'],
    }),
  },
  {
    id: 'site',
    keys: ['this site', 'this website', 'this portfolio', 'who made you', 'who built you', 'who created you', 'are you real', 'are you ai', 'are you a bot', 'bot', 'mascot', 'mini kannan', 'robot'],
    answer: () => ({
      text:
        "I'm a mini version of Kannan who lives on this site. Kannan built this portfolio with Angular 21 and Claude Code, and drew me with ChatGPT. " +
        "I only know what's on this site and in his resume, so for anything else, message him directly.",
      actions: [act.email],
      followUps: ['Who are you?', 'How do you build apps with AI?'],
    }),
  },

  // ---------- Education ----------
  {
    id: 'education',
    keys: ['degree', 'education', 'educational', 'college', 'study', 'studied', 'qualification', 'qualified', 'cgpa', 'gpa', 'percentage', 'university', 'anna', 'bedegree', 'ece', 'engineering', 'graduate', 'graduated', 'graduation', 'mark', 'ramanathapuram', 'electronics', 'batch', 'passed out', 'year of passing'],
    answer: () => ({
      text:
        'I have a Bachelor of Engineering (B.E.) in Electronics and Communication Engineering from University College of Engineering, Ramanathapuram, a constituent college of Anna University. I studied from 2020 to 2024 and graduated in 2024 with a CGPA of 7.77.',
      actions: [act.education],
      followUps: ['Where do you work?', 'What is your tech stack?'],
    }),
  },
  {
    id: 'certs',
    keys: ['certification', 'certifications', 'certificate', 'certificates', 'course', 'courses', 'award', 'awards', 'internship', 'school', 'schooling', '12th', '10th', 'hsc', 'sslc'],
    answer: () => ({
      text:
        "My portfolio and resume list my B.E. degree and my work, but no certifications, awards or school details. Message me directly and I'll tell you more.",
      actions: [act.email, act.education],
      followUps: ['What is your degree?', 'What have you built?'],
    }),
  },

  // ---------- Hiring ----------
  {
    id: 'location',
    keys: ['location', 'located', 'city', 'chennai', 'based', 'where are you', 'where do you live', 'where are you from', 'tamil nadu', 'india'],
    answer: () => ({
      text: "I'm based in Chennai, Tamil Nadu, India, and I'm open to relocation.",
      followUps: ['Are you open to relocation?', 'Are you open to new roles?'],
    }),
  },
  {
    id: 'hire',
    keys: ['hire', 'hiring', 'available', 'availability', 'open to', 'new role', 'new job', 'opportunity', 'opportunities', 'freelance', 'freelancing', 'join', 'looking for', 'interview', 'recruit', 'recruiter', 'job offer', 'vacancy', 'switch', 'job change'],
    answer: () => ({
      text: "Yes, I'm open to new roles. My notice period is 30 days and I'm open to relocation. The quickest way to reach me is email or WhatsApp, and my resume is ready to download.",
      actions: [act.email, act.whatsapp, act.resume],
      followUps: ['Why should we hire you?', 'How can I contact you?'],
    }),
  },
  {
    id: 'why',
    keys: ['why hire', 'why should', 'strength', 'strengths', 'special', 'different', 'unique', 'best at', 'value', 'stand out', 'why you'],
    answer: () => ({
      text:
        'I can take an idea to a complete, working product on my own: questions first, then the database, server APIs, web UI and native apps, tested and responsive on every screen. ' +
        'Using AI well lets me ship like a small team, while the product thinking and the review stay in my hands.',
      actions: [act.projects, act.resume],
      followUps: ['How do you build apps with AI?', 'How can I contact you?'],
    }),
  },
  {
    id: 'notice',
    keys: ['notice', 'notice period', 'join immediately', 'joining date', 'how soon', 'when can you join', 'when can you start', 'immediate joiner', 'serving notice', 'last working day'],
    answer: () => ({
      text: 'My notice period is 30 days. I\'m open to relocation too.',
      actions: [act.email, act.whatsapp],
      followUps: ['Are you open to relocation?', 'How can I contact you?'],
    }),
  },
  {
    id: 'relocation',
    keys: ['relocate', 'relocation', 'open to relocation', 'open to relocate', 'move to', 'shift to', 'other city', 'another city', 'different city', 'bangalore', 'bengaluru', 'hyderabad', 'pune', 'mumbai', 'delhi', 'abroad', 'outside chennai', 'willing to move'],
    answer: () => ({
      text: "Yes, I'm open to relocation. I'm based in Chennai today, and my notice period is 30 days.",
      actions: [act.email, act.whatsapp],
      followUps: ['What is your notice period?', 'Why should we hire you?'],
    }),
  },
  {
    id: 'terms',
    keys: ['salary', 'ctc', 'package', 'lpa', 'expected', 'expectation', 'pay', 'compensation', 'open to remote', 'remote', 'hybrid', 'onsite', 'on site', 'work from home', 'wfh', 'weakness', 'weaknesses'],
    answer: () => ({
      text: "That's best discussed with me directly. Send me an email or a WhatsApp message and I'll reply.",
      actions: [act.email, act.whatsapp],
      followUps: ['Why should we hire you?', 'Download your resume'],
    }),
  },
  {
    id: 'contact',
    keys: ['contact', 'email', 'mail', 'email id', 'phone', 'phone number', 'mobile number', 'number', 'call', 'reach', 'whatsapp', 'linkedin', 'connect', 'message you', 'talk to you', 'get in touch'],
    answer: () => ({
      text: `Email: ${EMAIL}\nPhone and WhatsApp: ${PHONE}\nLinkedIn: in/gokulakannan03\nGitHub: @Kannan-Dev-01`,
      actions: [act.email, act.whatsapp, act.linkedin, act.github],
      followUps: ['Download your resume', 'Are you open to new roles?'],
    }),
  },
  {
    id: 'resume',
    keys: ['resume', 'cv', 'download', 'pdf', 'biodata', 'curriculum vitae'],
    answer: () => ({
      text: 'Here is my resume as a one-page PDF, with my experience, projects, skills and education.',
      actions: [act.resume],
      followUps: ['How can I contact you?', 'What is your degree?'],
    }),
  },

  // ---------- Closing ----------
  {
    id: 'thanks',
    keys: ['thanks', 'thank you', 'thank', 'nandri', 'great', 'awesome', 'nice', 'cool', 'ok', 'okay', 'good'],
    answer: () => ({
      text: "You're welcome! Ask me anything else, or reach me directly when you're ready.",
      followUps: ['How can I contact you?', 'Download your resume'],
    }),
  },
  {
    id: 'bye',
    keys: ['bye', 'goodbye', 'see you', 'see ya', 'tata'],
    answer: () => ({ text: "Bye! I'll be walking around here if you need me." }),
  },
];

/** Tools that are on the portfolio or resume, with where they were used. */
const KNOWN_TECH: Record<string, { name: string; line: string }> = {
  angular: { name: 'Angular', line: 'Angular is my strongest framework: the Niral platform, a 20+ component library, KanakX, the Triyom and Sara Preschool websites, the Clinic apps and this site (Angular 21).' },
  typescript: { name: 'TypeScript', line: 'TypeScript is what I write every day, in Angular and React.' },
  javascript: { name: 'JavaScript', line: 'JavaScript (ES6+) underpins my Angular and React work.' },
  react: { name: 'React', line: 'React: I built Nenai, my eye-drop tracker app, with React, TypeScript and Capacitor.' },
  rxjs: { name: 'RxJS', line: 'RxJS and Angular Signals are how I manage state and data flow in Angular.' },
  signal: { name: 'Signals', line: 'Angular Signals power KanakX and this portfolio.' },
  html: { name: 'HTML', line: 'HTML5 and SCSS on every web screen, plus table-based HTML emails that render the same in Outlook, Gmail and Apple Mail.' },
  css: { name: 'CSS', line: 'CSS3 and SCSS: responsive, themed layouts from 360 px to 1440 px, light and dark.' },
  scss: { name: 'SCSS', line: 'SCSS for theming and responsive layouts in all my Angular work.' },
  python: { name: 'Python', line: "Python: I don't write it by hand. The Clinic apps' Python server was built with Claude Code; my hand-coding strength is Angular and TypeScript." },
  sql: { name: 'SQL', line: 'SQL: I know the basics, and the Clinic apps run on PostgreSQL.' },
  postgresql: { name: 'PostgreSQL', line: 'PostgreSQL is the database behind the Clinic apps: schemas, migrations and real-time data.' },
  postgres: { name: 'PostgreSQL', line: 'PostgreSQL is the database behind the Clinic apps: schemas, migrations and real-time data.' },
  swift: { name: 'Swift', line: "Swift: VIYU's macOS and iOS app was built with Claude Code. I don't write Swift by hand." },
  kotlin: { name: 'Kotlin', line: "Kotlin: VIYU's Android app was built with Claude Code. I don't write Kotlin by hand." },
  java: { name: 'Java', line: 'Java: I know the basics. Nenai has a native Java alarm that rings even in Do Not Disturb.' },
  csharp: { name: 'C#', line: "C#: VIYU's Windows app was built with Claude Code. I don't write C# by hand." },
  capacitor: { name: 'Capacitor', line: 'Capacitor: my personal Android apps, Nenai and KanakX.' },
  httpclient: { name: 'HttpClient', line: "Angular's HttpClient with REST APIs in the Niral platform." },
};

/** Common tools that are NOT on the portfolio or resume: answered honestly. */
const UNLISTED_TECH: Record<string, string> = {
  vue: 'Vue', vuejs: 'Vue', svelte: 'Svelte', nextjs: 'Next.js', nuxt: 'Nuxt', node: 'Node.js', nodejs: 'Node.js',
  express: 'Express', nestjs: 'NestJS', django: 'Django', flask: 'Flask', fastapi: 'FastAPI', spring: 'Spring', springboot: 'Spring Boot',
  php: 'PHP', laravel: 'Laravel', ruby: 'Ruby', rails: 'Rails', golang: 'Go', rust: 'Rust', flutter: 'Flutter', dart: 'Dart', 'react native': 'React Native',
  xamarin: 'Xamarin', ionic: 'Ionic', docker: 'Docker', kubernetes: 'Kubernetes', k8s: 'Kubernetes', aws: 'AWS', azure: 'Azure', gcp: 'Google Cloud',
  firebase: 'Firebase', mongodb: 'MongoDB', mongo: 'MongoDB', mysql: 'MySQL', redis: 'Redis', graphql: 'GraphQL', tailwind: 'Tailwind', bootstrap: 'Bootstrap',
  jquery: 'jQuery', wordpress: 'WordPress', figma: 'Figma', jenkins: 'Jenkins', terraform: 'Terraform', dotnet: '.NET', unity: 'Unity',
  tensorflow: 'TensorFlow', pytorch: 'PyTorch', 'machine learning': 'machine learning', 'data science': 'data science', blockchain: 'blockchain', salesforce: 'Salesforce',
  sap: 'SAP', selenium: 'Selenium', cypress: 'Cypress', jest: 'Jest', redux: 'Redux', ngrx: 'NgRx', electron: 'Electron', linux: 'Linux',
};

const FALLBACK: ChatAnswer = {
  text:
    "I'm not sure about that one. I know my skills, projects, experience, AI workflow, education and how to contact me. For anything else, email me and I'll answer you myself.",
  actions: [act.email],
  followUps: ['What is your tech stack?', 'What have you built?', 'How can I contact you?'],
};

const SMALL_TALK = new Set(['greeting', 'thanks', 'bye']);
/** Broad topics lose a tie to a specific one ("agile experience" is about agile). */
const GENERIC = new Set(['about', 'experience', 'skills', 'projects']);

/** Lower-cases, expands short forms and keeps only words. */
function normalise(s: string): string {
  return (
    ' ' +
    s
      .toLowerCase()
      .replace(/c#/g, ' csharp ')
      .replace(/\.net\b/g, ' dotnet ')
      .replace(/node\.js/g, ' nodejs ')
      .replace(/next\.js/g, ' nextjs ')
      .replace(/\bb\.\s?e\b\.?/g, ' bedegree ')
      .replace(/\bwhat'?s\b/g, ' what is ')
      .replace(/\bwho'?s\b/g, ' who is ')
      .replace(/\b(i'm|im)\b/g, ' i am ')
      .replace(/\bu\b/g, ' you ')
      .replace(/\bur\b/g, ' your ')
      .replace(/\bpls\b|\bplz\b/g, ' please ')
      .replace(/[^a-z0-9₹ ]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim() +
    ' '
  );
}

/** Plural-insensitive form of a word. */
function stem(w: string): string {
  if (w.length > 4 && w.endsWith('ies')) return w.slice(0, -3) + 'y';
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  return w;
}

function stemPhrase(s: string): string {
  return ' ' + normalise(s).trim().split(' ').map(stem).join(' ') + ' ';
}

interface Scored {
  id: string;
  raw: number;
  answer: () => ChatAnswer;
}

/** Finds the best intent for a question, or null when nothing fits. Exported for tests. */
export function matchIntent(question: string): Scored | null {
  const q = stemPhrase(question);
  const words = new Set(q.trim().split(' '));
  let best: Scored | null = null;
  let bestScore = 0;

  const consider = (cand: Scored) => {
    const score = SMALL_TALK.has(cand.id) ? cand.raw * 0.6 : GENERIC.has(cand.id) ? cand.raw * 0.9 : cand.raw;
    if (score > bestScore) {
      bestScore = score;
      best = cand;
    }
  };

  for (const intent of INTENTS) {
    let raw = 0;
    const counted = new Set<string>();
    for (const key of intent.keys) {
      const k = stemPhrase(key).trim();
      if (!k || counted.has(k)) continue;
      counted.add(k);
      if (k.includes(' ')) {
        if (q.includes(' ' + k + ' ')) raw += 3 + (k.split(' ').length - 2);
      } else if (words.has(k)) {
        raw += 2;
      }
    }
    if (raw > 0) consider({ id: intent.id, raw, answer: intent.answer });
  }

  // Named tools: known ones say where they were used, unlisted ones get an honest answer.
  const known: string[] = [];
  const seen = new Set<string>();
  for (const [key, info] of Object.entries(KNOWN_TECH)) {
    if (words.has(stem(key)) && !seen.has(info.name)) {
      seen.add(info.name);
      known.push(info.line);
    }
  }
  const unlisted: string[] = [];
  for (const [key, name] of Object.entries(UNLISTED_TECH)) {
    const k = stemPhrase(key).trim();
    const hit = k.includes(' ') ? q.includes(' ' + k + ' ') : words.has(k);
    if (hit && !unlisted.includes(name)) unlisted.push(name);
  }

  if (known.length || unlisted.length) {
    const raw = 2.5 * (known.length + unlisted.length);
    consider({
      id: unlisted.length && !known.length ? 'tech-unlisted' : 'tech',
      raw,
      answer: () => {
        const parts = [...known.slice(0, 3)];
        if (unlisted.length) {
          parts.push(
            `${unlisted.join(', ')} ${unlisted.length > 1 ? "aren't" : "isn't"} on my portfolio or resume, so I won't claim hands-on experience with ${unlisted.length > 1 ? 'them' : 'it'}. ` +
              `My main stack is ${MAIN_STACK}. Email me if you'd like to talk about it.`,
          );
        }
        return {
          text: parts.join('\n'),
          actions: unlisted.length ? [act.email, act.skills] : [act.skills],
          followUps: ['What is your tech stack?', 'What have you built?'],
        };
      },
    });
  }

  return best && (best as Scored).raw >= 2 ? best : null;
}

/** Picks the best-matching answer for a visitor's question. */
export function answerFor(question: string): ChatAnswer {
  const hit = matchIntent(question);
  return hit ? hit.answer() : FALLBACK;
}

/** Short line the guide says when the visitor reaches a section. */
export const SECTION_LINES: Record<string, string> = {
  home: "Hello! I'm mini Kannan. Tap the chat button to ask me anything.",
  skill: 'These are the tools I use every day.',
  workflow: 'This is how I take an idea to release.',
  experience: 'Building at Muoooum Software since March 2025.',
  projects: 'VIYU runs on four platforms. Ask me about it.',
  contact: 'Ready to talk? Email or WhatsApp me.',
};
