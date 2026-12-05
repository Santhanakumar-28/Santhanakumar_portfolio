import { Project, Skill, Experience, Education, Certification, Achievement, Testimonial, BlogPost, CodingProfile } from '../types';

const BASE_URL = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const PERSONAL_INFO = {
  name: 'Santhanakumar',
  fullName: 'Santhanakumar S',
  title: 'AI & Data Science Undergraduate',
  subtitles: [
    'Building AI & Machine Learning Solutions',
    'Developing Flask & FastAPI Backends',
    'Creating IoT & Raspberry Pi Projects',
    'Solving Real-World Problems with Data'
  ],
  bio: 'AI & Data Science undergraduate with hands-on experience in Artificial Intelligence, IoT, and Raspberry Pi development. Passionate about solutions that solve real-world problems. Strong foundation in Python, SQL, Machine Learning fundamentals, and hardware-software integration with a continuous drive to learn and innovate.',
  location: 'Chennai, India',
  email: 'santhanakumar9432@gmail.com',
  phone: '9344452523',
  github: 'https://github.com/Santhanakumar-28',
  linkedin: 'https://www.linkedin.com/in/santhanakumar-s-140776328',
  twitter: 'https://twitter.com',
  discord: 'https://discord.com',
  photoUrl: `${BASE_URL}profile.jpg`,
  resumeUrl: `${BASE_URL}resume.pdf`,
  yearsExperience: '1+',
  completedProjects: '2',
  satisfiedClients: '10',
  codeCommits: '600+'
};

export const INITIAL_SKILLS: Skill[] = [
  // Programming Languages
  { _id: '1', name: 'Python', icon: 'Terminal', category: 'Programming', proficiency: 90, order: 1 },
  { _id: '2', name: 'Java', icon: 'Code2', category: 'Programming', proficiency: 80, order: 2 },
  { _id: '3', name: 'SQL', icon: 'Database', category: 'Programming', proficiency: 85, order: 3 },

  // Web Development Languages
  { _id: '4', name: 'HTML', icon: 'Globe', category: 'Web Dev', proficiency: 85, order: 4 },
  { _id: '5', name: 'CSS', icon: 'Layout', category: 'Web Dev', proficiency: 80, order: 5 },

  // AI & Machine Learning
  { _id: '6', name: 'Machine Learning', icon: 'Brain', category: 'AI & ML', proficiency: 85, order: 6 },
  { _id: '7', name: 'Pandas', icon: 'Table', category: 'AI & ML', proficiency: 90, order: 7 },
  { _id: '8', name: 'NumPy', icon: 'Cpu', category: 'AI & ML', proficiency: 88, order: 8 },
  { _id: '9', name: 'Scikit-Learn', icon: 'Sparkles', category: 'AI & ML', proficiency: 85, order: 9 },
  { _id: '10', name: 'Regression & Classification', icon: 'BarChart', category: 'AI & ML', proficiency: 85, order: 10 },

  // APIs & Backend
  { _id: '11', name: 'Flask', icon: 'Server', category: 'APIs & Backend', proficiency: 85, order: 11 },
  { _id: '12', name: 'REST APIs', icon: 'Network', category: 'APIs & Backend', proficiency: 85, order: 12 },
  { _id: '13', name: 'FastAPI', icon: 'Zap', category: 'APIs & Backend', proficiency: 80, order: 13 },
  { _id: '14', name: 'JWT Authentication', icon: 'ShieldCheck', category: 'APIs & Backend', proficiency: 80, order: 14 },

  // Databases
  { _id: '15', name: 'SQLite', icon: 'Database', category: 'Databases', proficiency: 85, order: 15 },
  { _id: '16', name: 'PostgreSQL', icon: 'Database', category: 'Databases', proficiency: 80, order: 16 },

  // Hardware & IoT
  { _id: '17', name: 'Raspberry Pi 4', icon: 'Cpu', category: 'Hardware & IoT', proficiency: 90, order: 17 },
  { _id: '18', name: 'DHT11 Sensor', icon: 'Activity', category: 'Hardware & IoT', proficiency: 85, order: 18 },
  { _id: '19', name: 'IR & Ultrasonic Sensors', icon: 'Activity', category: 'Hardware & IoT', proficiency: 85, order: 19 },
  { _id: '20', name: 'Sound Sensor & LEDs', icon: 'Sparkles', category: 'Hardware & IoT', proficiency: 85, order: 20 }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    _id: 'p1',
    title: 'StudyMateAI - Subject PDF Into Smart Mock Test',
    slug: 'studymate-ai',
    description: 'Upload any subject PDF and AI automatically extracts key concepts, definitions, and algorithms to generate a strict timed MCQ mock test with a study-first analytics dashboard.',
    longDescription: [
      'PDF to MCQ Engine — Upload any subject PDF and AI automatically extracts key concepts, definitions, and algorithms to generate a grounded question bank strictly from your material without hallucination.',
      'Strict Timed Mock Test — Take a randomized exam with a hard 60-second-per-question countdown timer; expired questions auto-lock, auto-advance, and the test auto-submits on timeout — simulating real exam pressure.',
      'Study-First Result Dashboard — After submission, a full review interface shows your score, topic-wise mastery bars, and filterable error analysis (Correct / Wrong / Unanswered).'
    ].join('\n\n'),
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80'
    ],
    techStack: ['Python', 'HTML', 'CSS', 'Flask'],
    category: 'AI / ML',
    liveUrl: 'https://ai-studymate-nyw2.onrender.com/',
    githubUrl: 'https://github.com/Santhanakumar-28/AI-StudyMate',
    featured: true,
    order: 1
  },
  {
    _id: 'p2',
    title: 'ChurnAI - Customer Churn Prediction Project',
    slug: 'churn-ai',
    description: 'A full-stack customer churn prediction web application powered by Scikit-learn and Flask, with secure SQLite and PostgreSQL database integration for customer records and prediction history.',
    longDescription: [
      'The project uses SQLite as the primary database.',
      'All customer details, user accounts, and prediction history are stored securely in SQLite instead of local files.',
      'The Flask application connects to the PostgreSQL server using a database connection string to perform CRUD operations.'
    ].join('\n\n'),
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'
    ],
    techStack: ['SQLite', 'HTML', 'CSS', 'Python', 'Flask', 'Scikit-learn'],
    category: 'Full-Stack',
    githubUrl: 'https://github.com/Santhanakumar-28/CustomerChurn',
    featured: true,
    order: 2
  }
];

export const INITIAL_EXPERIENCES: Experience[] = [
  {
    _id: 'e1',
    company: 'Code Bind Technologies',
    role: 'Web Development Intern',
    location: 'Chennai, India',
    description: [
      'Worked on web application development and developed a Student Online Registration Portal using HTML, CSS, and JavaScript.',
      'Enabled students to enter and submit their registration details through a user-friendly and responsive interface.'
    ],
    startDate: '2025-06-01',
    endDate: '2025-06-30',
    current: false,
    techStack: ['HTML', 'CSS', 'JavaScript', 'Web Development'],
    order: 1
  }
];

export const INITIAL_EDUCATION: Education[] = [
  {
    _id: 'ed1',
    institution: 'Easwari Engineering College (SRM Group), Anna University',
    degree: 'B.Tech – Artificial Intelligence & Data Science (3rd Year)',
    field: 'Artificial Intelligence & Data Science',
    startDate: '2024-08-01',
    endDate: '2028-05-31',
    current: true,
    grade: 'CGPA: 8.5',
    description: 'Pursuing B.Tech in Artificial Intelligence & Data Science with strong focus on Python, Machine Learning, SQL, backend APIs, and Raspberry Pi hardware integration.',
    order: 1
  },
  {
    _id: 'ed2',
    institution: 'STATEBOARD',
    degree: 'Class 12',
    field: 'Higher Secondary',
    startDate: '2023-06-01',
    endDate: '2024-05-31',
    current: false,
    grade: 'Percentage: 89.3%',
    description: 'Completed higher secondary education.',
    order: 2
  },
  {
    _id: 'ed3',
    institution: 'STATEBOARD',
    degree: 'Class 10',
    field: 'Secondary School',
    startDate: '2021-06-01',
    endDate: '2022-05-31',
    current: false,
    grade: 'Percentage: 81.6%',
    description: 'Completed secondary education.',
    order: 3
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [];

export const INITIAL_BLOG_POSTS: BlogPost[] = [];

export const CODING_PROFILES: CodingProfile[] = [
  {
    platform: 'LeetCode',
    username: 'Santhanakumar',
    profileUrl: 'https://leetcode.com',
    icon: 'Code',
    stats: {
      problemsSolved: 600,
      badge: '100 Days Badge 2025 | 50 Days Badge 2025, 2026'
    }
  },
  {
    platform: 'CodeChef',
    username: 'Santhanakumar',
    profileUrl: 'https://www.codechef.com',
    icon: 'Code',
    stats: {
      problemsSolved: 150,
      badge: '150+ Problems Solved'
    }
  }
];
