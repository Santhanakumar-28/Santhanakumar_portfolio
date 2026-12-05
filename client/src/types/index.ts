export interface Project {
  _id: string;
  title: string;
  slug: string;
  description: string;
  longDescription?: string;
  thumbnail: string;
  images?: string[];
  techStack: string[];
  category: 'Full-Stack' | 'Frontend' | 'Backend' | 'AI / ML' | 'Mobile' | 'DevOps';
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  order: number;
  createdAt?: string;
}

export interface Skill {
  _id: string;
  name: string;
  icon: string;
  category:
    | 'Frontend'
    | 'Backend'
    | 'Database'
    | 'DevOps & Cloud'
    | 'Tools & Methods'
    | 'Programming'
    | 'Web Dev'
    | 'AI & ML'
    | 'APIs & Backend'
    | 'Databases'
    | 'Hardware & IoT'
    | 'IoT & Hardware'
    | 'Web & Tools';
  proficiency: number; // 0 - 100
  order: number;
}

export interface Experience {
  _id: string;
  company: string;
  role: string;
  location: string;
  description: string[];
  startDate: string;
  endDate?: string;
  current: boolean;
  techStack: string[];
  logo?: string;
  order: number;
}

export interface Education {
  _id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  grade?: string;
  description?: string;
  logo?: string;
  order: number;
}

export interface Certification {
  _id: string;
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  badgeUrl?: string;
}

export interface Achievement {
  _id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  icon?: string;
  metric?: string;
}

export interface Testimonial {
  _id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
  order: number;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImage: string;
  tags: string[];
  category: string;
  published: boolean;
  readTime: number;
  views: number;
  createdAt: string;
  updatedAt?: string;
}

export interface CodingProfile {
  platform: string;
  username: string;
  profileUrl: string;
  stats: {
    problemsSolved?: number;
    rating?: number;
    globalRank?: number;
    reputation?: number;
    badge?: string;
  };
  icon: string;
}

export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'admin';
}

export interface SiteStats {
  projectsCount: number;
  skillsCount: number;
  blogsCount: number;
  messagesCount: number;
  unreadMessagesCount: number;
}
