export const PROJECT_LINKS = {
  liveApp: 'https://pathforge-ai-2uxf.onrender.com/',
  github: 'https://github.com/abishajustinjose04-ctrl/PathForge-AI.git',
  portfolio: 'https://abisha-portfolio-woad.vercel.app/',
  githubProfile: 'https://github.com/abishajustinjose04-ctrl',
  linkedin: 'https://linkedin.com/in/abisha-j04',
  email: 'abishajustinjose04@gmail.com',
} as const;

export const MEDIA_ASSETS = {
  heroStudent: '/src/assets/images/hero_student_laptop_1797921879934.jpg',
  editorialDesk: '/src/assets/images/about_students_direction_1798213028503.jpg',
  demoVideo: '/assets/aistudio/e006cfb2-18ea-45ea-8a74-a69d411626c4_53baaecc.mp4',
  signInScreen: '/assets/aistudio/1_6a6df1d5.png',
} as const;

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'modules', label: 'Modules' },
  { id: 'technology', label: 'Technology' },
  { id: 'demo', label: 'Demo' },
  { id: 'future-scope', label: 'Future Scope' },
  { id: 'developer', label: 'Developer' },
  { id: 'contact', label: 'Contact' },
];

export interface StudentChallenge {
  number: string;
  title: string;
  description: string;
}

export const STUDENT_CHALLENGES: StudentChallenge[] = [
  {
    number: '01',
    title: 'Understanding Academic Performance',
    description:
      'Grades and attendance often live in separate sheets, making it hard to see what is working and where attention is needed.',
  },
  {
    number: '02',
    title: 'Personal Strengths & Weaknesses',
    description:
      'Students regularly underestimate strengths they already have while missing specific habits holding back their progress.',
  },
  {
    number: '03',
    title: 'Career Direction Confusion',
    description:
      'Comparing dozens of career roles feels overwhelming without transparent comparisons grounded in actual student skills.',
  },
  {
    number: '04',
    title: 'Identifying Skill Gaps',
    description:
      'Knowing a job title rarely tells a college student which practical tools or foundational concepts to practice next.',
  },
  {
    number: '05',
    title: 'Lack of Structured Learning Plans',
    description:
      'Scattered bookmarks and random tutorials rarely turn into a clear, step-by-step roadmap across a semester.',
  },
  {
    number: '06',
    title: 'Resume Preparation Challenges',
    description:
      'Turning coursework, labs, and early projects into concise, structured resume points is tough when starting out.',
  },
  {
    number: '07',
    title: 'Admission-Related Uncertainty',
    description:
      'Keeping track of program questions, eligibility criteria, and document checklists brings avoidable stress.',
  },
  {
    number: '08',
    title: 'Interview Preparation Difficulties',
    description:
      'Without calm practice and structured feedback, explaining your thinking clearly under interview pressure is difficult.',
  },
];

export interface SolutionGroup {
  number: string;
  title: string;
  description: string;
  modules: string;
  iconKey: 'academic' | 'career' | 'skills' | 'preparation';
}

export const SOLUTION_GROUPS: SolutionGroup[] = [
  {
    number: '01',
    title: 'Academic Understanding',
    description:
      'Help students understand academic information and performance clearly across attendance, marks, and assignments.',
    modules: 'Dashboard · Performance Analysis',
    iconKey: 'academic',
  },
  {
    number: '02',
    title: 'Career Exploration',
    description:
      'Support students in exploring suitable career directions with transparent comparisons and interactive what-if checks.',
    modules: 'Career Recommendation · Career Trust & Simulation',
    iconKey: 'career',
  },
  {
    number: '03',
    title: 'Skill Development',
    description:
      'Provide structured learning and roadmap guidance towards student goals with practical stage-by-stage milestones.',
    modules: 'Student Management · Learning Roadmap',
    iconKey: 'skills',
  },
  {
    number: '04',
    title: 'Professional Preparation',
    description:
      'Support resume preparation, admission planning assistance, and structured interview practice in one place.',
    modules: 'Resume Analyzer · Admission Assistant · Interview Coach',
    iconKey: 'preparation',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  note: string;
}

export const HOW_IT_WORKS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Registration',
    description: 'Students begin by registering on the platform using secure authentication.',
    note: 'Account-isolated workspace',
  },
  {
    step: '02',
    title: 'Student Profile Setup',
    description: 'Students provide their academic stage, skills, interests, and career goals.',
    note: 'Personal context saved',
  },
  {
    step: '03',
    title: 'Dashboard',
    description: 'Students access their central platform dashboard with an overview of readiness.',
    note: 'Unified workspace hub',
  },
  {
    step: '04',
    title: 'Independent Module Access',
    description: 'Students open any of the nine modules independently according to their immediate needs.',
    note: 'No compulsory sequence',
  },
];

export interface ModuleInfo {
  id: string;
  number: string;
  name: string;
  shortDesc: string;
  description: string;
  highlights: string[];
  screenshot: string;
  screenshotAlt: string;
  captureType: 'walkthrough' | 'live';
  captureNote: string;
  galleryCategory: GalleryCategory;
}

export type GalleryCategory =
  | 'All Screenshots'
  | 'Dashboard'
  | 'Student Management'
  | 'Performance Analysis'
  | 'Resume Analyzer'
  | 'Career Guidance'
  | 'Learning Roadmap'
  | 'Other Modules';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All Screenshots',
  'Dashboard',
  'Student Management',
  'Performance Analysis',
  'Resume Analyzer',
  'Career Guidance',
  'Learning Roadmap',
  'Other Modules',
];

export const MODULES: ModuleInfo[] = [
  {
    id: 'dashboard',
    number: '01',
    name: 'Dashboard',
    shortDesc: 'Central location for students to access and view their platform experience.',
    description:
      'Provides the central landing workspace inside PathForge AI where students view active profile context, academic readiness indicators, and navigate directly to any companion module.',
    highlights: [
      'Unified overview of student readiness indicators',
      'Direct access to all companion modules from one sidebar',
      'Calm visual layout built for everyday student use',
    ],
    screenshot: '/assets/aistudio/2_14987f88.png',
    screenshotAlt: 'PathForge AI Dashboard screen showing academic and career readiness overview',
    captureType: 'walkthrough',
    captureNote: 'Module 01 · Dashboard Reference View',
    galleryCategory: 'Dashboard',
  },
  {
    id: 'student-management',
    number: '02',
    name: 'Student Management',
    shortDesc: 'Student-related information and management.',
    description:
      'Organizes student details including academic stage, major, skills, interests, and target roles in structured records stored per account.',
    highlights: [
      'Create, search, and update student profiles cleanly',
      'Captures skills, academic context, and target career goals',
      'Synchronized with Firebase Cloud Firestore per user account',
    ],
    screenshot: '/assets/aistudio/3_bb01902a.png',
    screenshotAlt: 'PathForge AI Student Management screen showing structured student profiles',
    captureType: 'walkthrough',
    captureNote: 'Module 02 · Student Management Reference View',
    galleryCategory: 'Student Management',
  },
  {
    id: 'performance-analysis',
    number: '03',
    name: 'Performance Analysis',
    shortDesc: 'Helps students understand academic performance and progress.',
    description:
      'Turns attendance, internal assessment scores, and assignment trends into clear visual progress indicators paired with reflective academic insights.',
    highlights: [
      'Clear breakdown of attendance, marks, and assignment weights',
      'Term-by-term academic progress charts',
      'Constructive reflection notes to spot areas for attention',
    ],
    screenshot: '/assets/aistudio/4_4ac47bdc.png',
    screenshotAlt: 'PathForge AI Performance Analysis screen showing academic metrics and trends',
    captureType: 'walkthrough',
    captureNote: 'Module 03 · Performance Analysis Reference View',
    galleryCategory: 'Performance Analysis',
  },
  {
    id: 'resume-analyzer',
    number: '04',
    name: 'Resume Analyzer',
    shortDesc: 'Supports resume evaluation and professional preparation.',
    description:
      'Evaluates uploaded digital PDF or DOCX resumes to surface key strengths, identify underrepresented skills, and offer clearer phrasing suggestions.',
    highlights: [
      'Supports text-based digital PDF and DOCX files',
      'Highlights verified strengths alongside missing skills',
      'Actionable wording refinements for student resumes',
    ],
    screenshot: '/assets/aistudio/5_05065021.png',
    screenshotAlt: 'PathForge AI Resume Analyzer screen showing resume feedback and extracted skills',
    captureType: 'walkthrough',
    captureNote: 'Module 04 · Resume Analyzer Reference View',
    galleryCategory: 'Resume Analyzer',
  },
  {
    id: 'career-recommendation',
    number: '05',
    name: 'Career Recommendation',
    shortDesc: 'Helps students explore suitable career directions.',
    description:
      'Compares student skills, academic readiness, and interests against career tracks to explain role alignment and highlight priority skills to learn next.',
    highlights: [
      'Side-by-side comparison of suitable career tracks',
      'Shows matched skills and priority areas to build',
      'Plain-language reasoning behind each suggestion',
    ],
    screenshot: '/assets/aistudio/6_6d72f2c6.png',
    screenshotAlt: 'PathForge AI Career Recommendation screen comparing suitable career paths',
    captureType: 'walkthrough',
    captureNote: 'Module 05 · Career Recommendation Reference View',
    galleryCategory: 'Career Guidance',
  },
  {
    id: 'learning-roadmap',
    number: '06',
    name: 'Learning Roadmap',
    shortDesc: 'Provides structured learning guidance towards student goals.',
    description:
      'Organizes a target career direction into sequential learning stages and practical milestones so students can track steady progress over time.',
    highlights: [
      'Structured multi-stage learning guide per target role',
      'Checkable milestones with clear completion tracking',
      'Designed to turn large goals into manageable weekly steps',
    ],
    screenshot: '/assets/aistudio/7_471cace4.png',
    screenshotAlt: 'PathForge AI Learning Roadmap screen displaying structured learning stages',
    captureType: 'walkthrough',
    captureNote: 'Module 06 · Learning Roadmap Reference View',
    galleryCategory: 'Learning Roadmap',
  },
  {
    id: 'admission-assistant',
    number: '07',
    name: 'Admission Assistant',
    shortDesc: 'Supports students with admission-related information and assistance.',
    description:
      'Combines an advisory Q&A assistant, eligibility checks, course details, FAQs, and an application document checklist to keep admission planning organized.',
    highlights: [
      'Advisory Q&A for admission planning questions',
      'Interactive checklist for required application documents',
      'Structured tabs for eligibility info, courses, and FAQs',
    ],
    screenshot: '/assets/aistudio/8_ecfc45e3.png',
    screenshotAlt: 'PathForge AI Admission Assistant screen showing advisory planning tools',
    captureType: 'walkthrough',
    captureNote: 'Module 07 · Admission Assistant Reference View',
    galleryCategory: 'Other Modules',
  },
  {
    id: 'interview-coach',
    number: '08',
    name: 'Interview Coach',
    shortDesc: 'Supports interview preparation and practice.',
    description:
      'Gives students role-relevant practice prompts to draft responses and receive structured feedback on technical depth, clarity, and areas to improve.',
    highlights: [
      'Practice Mode, Mock Interview, and History views',
      'Constructive evaluation on clarity and technical depth',
      'Practical next-step tips for calmer interview readiness',
    ],
    screenshot: '/assets/aistudio/9_dd49f84d.png',
    screenshotAlt: 'PathForge AI Interview Coach screen showing practice prompts and feedback',
    captureType: 'walkthrough',
    captureNote: 'Module 08 · Interview Coach Reference View',
    galleryCategory: 'Other Modules',
  },
  {
    id: 'career-trust',
    number: '09',
    name: 'Career Trust & Simulation',
    shortDesc: 'Supports career-oriented evaluation and simulation.',
    description:
      'Includes a Skill Passport for organizing self-declared skills with supporting links and a What-If Career Fit Simulator to explore how new skills affect role fit.',
    highlights: [
      'Skill Passport for self-declared claims and portfolio links',
      'Interactive What-If Career Fit Simulator',
      'Clear distinction between self-reported items and simulation',
    ],
    screenshot: '/assets/aistudio/10_9a1e1b69.png',
    screenshotAlt: 'Live capture of PathForge AI Career Trust & Simulation workspace',
    captureType: 'live',
    captureNote: 'Module 09 · Live Application Capture',
    galleryCategory: 'Career Guidance',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryCategory, 'All Screenshots'>;
  src: string;
  alt: string;
  captureType: 'walkthrough' | 'live';
  featured?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-entry',
    title: 'Platform Sign-In & Workspace Entry',
    subtitle: 'Secure Google Sign-In entry point introducing the nine modules',
    category: 'Other Modules',
    src: '/assets/aistudio/1_6a6df1d5.png',
    alt: 'PathForge AI Sign-In and workspace introduction screen',
    captureType: 'walkthrough',
  },
  ...MODULES.map((mod) => ({
    id: `gallery-${mod.id}`,
    title: `${mod.number}. ${mod.name}`,
    subtitle: mod.shortDesc,
    category: mod.galleryCategory as Exclude<GalleryCategory, 'All Screenshots'>,
    src: mod.screenshot,
    alt: mod.screenshotAlt,
    captureType: mod.captureType,
    featured: mod.id === 'dashboard' || mod.id === 'career-trust',
  })),
];

export interface TechGroup {
  category: string;
  subtitle: string;
  technologies: {
    id: 'react' | 'typescript' | 'tailwind' | 'express' | 'firebase' | 'gemini';
    name: string;
    description: string;
  }[];
}

export const TECHNOLOGY_GROUPS: TechGroup[] = [
  {
    category: 'Frontend',
    subtitle: 'Responsive browser interface and structured student views.',
    technologies: [
      {
        id: 'react',
        name: 'React',
        description: 'Powers the modular, interactive single-page user interface across all nine screens.',
      },
      {
        id: 'typescript',
        name: 'TypeScript',
        description: 'Provides static typing across components, state, and API models for reliable code.',
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        description: 'Delivers consistent spacing, accessible contrast, and responsive layouts on all devices.',
      },
    ],
  },
  {
    category: 'Backend',
    subtitle: 'Server-side endpoints and document handling.',
    technologies: [
      {
        id: 'express',
        name: 'Express.js',
        description: 'Manages backend API routes, digital resume parsing, and secure AI service requests.',
      },
    ],
  },
  {
    category: 'Database & Backend Services',
    subtitle: 'Authentication and cloud record persistence.',
    technologies: [
      {
        id: 'firebase',
        name: 'Firebase',
        description: 'Handles user authentication and Cloud Firestore storage scoped to each student account.',
      },
    ],
  },
  {
    category: 'AI Integration',
    subtitle: 'Natural-language guidance and structured evaluation.',
    technologies: [
      {
        id: 'gemini',
        name: 'Google Gemini API',
        description: 'Supports resume analysis, career explanations, learning roadmaps, advisory Q&A, and interview feedback.',
      },
    ],
  },
];

export interface FutureScopeItem {
  number: string;
  title: string;
  description: string;
}

export const FUTURE_SCOPE_ITEMS: FutureScopeItem[] = [
  {
    number: '01',
    title: 'Improved User Experience & Interface Interactions',
    description:
      'Refining visual clarity, navigation flow, and everyday usability based on real student feedback.',
  },
  {
    number: '02',
    title: 'AI-Powered Live Interview Sessions',
    description:
      'Expanding beyond written answer practice toward interactive, real-time interview conversations.',
  },
  {
    number: '03',
    title: 'Speech Recognition Integration',
    description:
      'Enabling spoken responses during interview practice so students can rehearse natural verbal delivery.',
  },
  {
    number: '04',
    title: 'Additional Language Support',
    description:
      'Adding multi-language interface and guidance options to welcome students from broader linguistic backgrounds.',
  },
  {
    number: '05',
    title: 'Further Student Guidance & Accessibility Improvements',
    description:
      'Continuing to strengthen readability, assistive navigation, and supportive guidance across college stages.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-pathforge',
    question: 'What is PathForge AI?',
    answer:
      'PathForge AI is a full-stack, AI-powered education and career guidance platform designed to help students understand their academic performance, identify strengths and skill gaps, explore career paths, and prepare for resumes, admissions, and interviews in one place.',
  },
  {
    id: 'who-can-use',
    question: 'Who can use PathForge AI?',
    answer:
      'It is built for first-year and senior college students, freshers, and learners seeking structured academic and career clarity—as well as educators and evaluators reviewing how the modules work together.',
  },
  {
    id: 'main-modules',
    question: 'What are the main modules available?',
    answer:
      'Nine modules are implemented in the application: Dashboard, Student Management, Performance Analysis, Resume Analyzer, Career Recommendation, Learning Roadmap, Admission Assistant, Interview Coach, and Career Trust & Simulation.',
  },
  {
    id: 'how-to-start',
    question: 'How does a student get started?',
    answer:
      'A student begins by registering on the platform, completing their student profile setup, and entering the central dashboard. From the dashboard, any of the nine modules can be opened independently whenever needed.',
  },
  {
    id: 'career-guidance',
    question: 'Does PathForge AI provide career guidance?',
    answer:
      'Yes. Career Recommendation helps students explore suitable career directions based on their skills, academic readiness, and interests, while Career Trust & Simulation lets them test what-if scenarios and organize self-declared skill records.',
  },
  {
    id: 'technologies-used',
    question: 'Which technologies are used?',
    answer:
      'PathForge AI is built with React, TypeScript, and Tailwind CSS on the frontend, Express.js on the backend, Firebase for authentication and database services, and Google Gemini API for AI-powered guidance features.',
  },
  {
    id: 'live-application',
    question: 'Can I access the live application?',
    answer:
      'Yes. You can open the deployed live application at https://pathforge-ai-2uxf.onrender.com/ or inspect the source code on GitHub using the links provided on this page.',
  },
  {
    id: 'still-improved',
    question: 'Is PathForge AI still being improved?',
    answer:
      'Yes. While all nine core modules are already implemented in the live platform, planned future enhancements include refined interface interactions, AI-powered live interview sessions, speech recognition integration, additional language support, and further accessibility improvements.',
  },
];
