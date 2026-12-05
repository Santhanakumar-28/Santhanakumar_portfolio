import { Project, Skill, Experience, Education, Certification, Achievement, Testimonial, BlogPost, CodingProfile } from '../types';

const BASE_URL = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const PERSONAL_INFO = {
  name: 'Santhanakumar',
  fullName: 'Santhanakumar S',
  title: 'AI & Data Science Undergraduate',
  subtitles: [
    'Building Intelligent Edge Computing Solutions',
    'Developing AI & Machine Learning Models',
    'Creating IoT & Embedded Systems',
    'Solving Real-World Problems with Data'
  ],
  bio: 'AI & Data Science undergraduate with hands-on experience in Artificial Intelligence, IoT, Embedded Systems, and Raspberry Pi development. Passionate about building intelligent edge computing solutions that solve real-world problems. Strong foundation in Python, C, SQL, Machine Learning fundamentals, and hardware-software integration with a continuous drive to learn and innovate.',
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
  completedProjects: '10+',
  satisfiedClients: '0+',
  codeCommits: '200+'
};

export const INITIAL_SKILLS: Skill[] = [
  // Programming Languages
  { _id: '1', name: 'Python', icon: 'Terminal', category: 'Programming', proficiency: 90, order: 1 },
  { _id: '2', name: 'Java', icon: 'Code2', category: 'Programming', proficiency: 80, order: 2 },
  { _id: '3', name: 'SQL', icon: 'Database', category: 'Programming', proficiency: 85, order: 3 },
  { _id: '4', name: 'C', icon: 'FileCode', category: 'Programming', proficiency: 80, order: 4 },

  // AI & Machine Learning
  { _id: '5', name: 'Machine Learning', icon: 'Brain', category: 'AI & ML', proficiency: 85, order: 5 },
  { _id: '6', name: 'Computer Vision', icon: 'Eye', category: 'AI & ML', proficiency: 80, order: 6 },
  { _id: '7', name: 'YOLOv8 & TF', icon: 'Sparkles', category: 'AI & ML', proficiency: 75, order: 7 },
  { _id: '8', name: 'NumPy & Pandas', icon: 'Table', category: 'AI & ML', proficiency: 90, order: 8 },

  // Embedded Systems & IoT
  { _id: '9', name: 'Raspberry Pi 4', icon: 'Cpu', category: 'IoT & Hardware', proficiency: 95, order: 9 },
  { _id: '10', name: 'GPIO Programming', icon: 'Settings', category: 'IoT & Hardware', proficiency: 90, order: 10 },
  { _id: '11', name: 'Sensor Interface', icon: 'Activity', category: 'IoT & Hardware', proficiency: 90, order: 11 },
  { _id: '12', name: 'Socket Prog.', icon: 'Network', category: 'IoT & Hardware', proficiency: 80, order: 12 },

  // Web & Tools
  { _id: '13', name: 'Flask / PHP', icon: 'Globe', category: 'Web & Tools', proficiency: 75, order: 13 },
  { _id: '14', name: 'MySQL', icon: 'Database', category: 'Web & Tools', proficiency: 85, order: 14 },
  { _id: '15', name: 'Git & GitHub', icon: 'GitBranch', category: 'Web & Tools', proficiency: 90, order: 15 },
  { _id: '16', name: 'Power BI / Excel', icon: 'BarChart', category: 'Web & Tools', proficiency: 85, order: 16 }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    _id: 'p1',
    title: 'AI-Predictive Maintenance System',
    slug: 'ai-predictive-maintenance',
    description: 'An AI-powered predictive maintenance system that continuously monitors vehicle sensor data to detect potential component failures.',
    longDescription: 'Developed an AI-powered predictive maintenance system that continuously monitors vehicle sensor data. It detects potential component failures before they occur, alerts users with maintenance recommendations to improve safety, reduce downtime, and lower repair costs. Optimized the system for real-time Monitoring and Maintenance.',
    thumbnail: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80'
    ],
    techStack: ['Python', 'HTML/CSS', 'TensorFlow', 'Flask', 'Scikit-learn'],
    category: 'AI / ML',
    liveUrl: '#',
    githubUrl: 'https://github.com/Santhanakumar-28',
    featured: true,
    order: 1
  },
  {
    _id: 'p2',
    title: 'SRM Bottleneck Analysis System',
    slug: 'srm-bottleneck-analysis',
    description: 'A PHP-based web application to monitor machine ON/OFF status, production quantity, and downtime in a manufacturing environment.',
    longDescription: 'Developed a PHP-based web application to monitor machine ON/OFF status, production quantity, and downtime in a manufacturing environment. Implemented role-based access for admin and operators, machine tracking, and shift-wise production logging. Designed the system to identify production bottlenecks and improve operational efficiency using data visualization (Power BI integration).',
    thumbnail: 'https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=1200&q=80'
    ],
    techStack: ['PHP', 'MySQL', 'HTML/CSS', 'JavaScript', 'Power BI'],
    category: 'Full-Stack',
    liveUrl: '#',
    githubUrl: 'https://github.com/Santhanakumar-28',
    featured: true,
    order: 2
  }
];

export const INITIAL_EXPERIENCES: Experience[] = [
  {
    _id: 'e1',
    company: 'SARAM Project Expo',
    role: 'Participant & Developer',
    location: 'Chennai',
    description: [
      'Showcased an AI-Powered Healthcare Web Application to judges and industry attendees.',
      'Demonstrated AI-driven health suggestions, real-time interaction, and scalable backend capabilities.'
    ],
    startDate: '2024-01-01',
    current: true,
    techStack: ['AI', 'Web App', 'Backend'],
    order: 1
  },
  {
    _id: 'e2',
    company: 'Genesis Hackathon',
    role: 'Team Member',
    location: 'Easwari Engineering College',
    description: [
      'Enhanced a healthcare app with SOS emergency alerts and real-time doctor connectivity features.',
      'Collaborated in a team to deliver a fully functional healthtech solution within the hackathon timeline.'
    ],
    startDate: '2023-01-01',
    endDate: '2023-12-31',
    current: false,
    techStack: ['App Development', 'Teamwork'],
    order: 2
  }
];

export const INITIAL_EDUCATION: Education[] = [
  {
    _id: 'ed1',
    institution: 'Easwari Engineering College, Anna University',
    degree: 'B.Tech – Artificial Intelligence & Data Science (3rd Year)',
    field: 'Artificial Intelligence & Data Science',
    startDate: '2024-08-01',
    endDate: '2028-05-31',
    current: true,
    grade: 'CGPA: 8.5',
    description: 'Relevant Coursework: Data Structures & Algorithms, Database Management Systems, Machine Learning Fundamentals, Artificial Intelligence, Internet of Things, Computer Networks.',
    order: 1
  },
  {
    _id: 'ed2',
    institution: 'STATEBOARD',
    degree: 'Class 12',
    field: 'Higher Secondary',
    startDate: '2022-06-01',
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
    startDate: '2020-06-01',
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
    username: '100_days_challenge',
    profileUrl: 'https://leetcode.com',
    icon: 'Code',
    stats: { problemsSolved: 100, rating: 1500, badge: 'Ongoing' }
  }
];
