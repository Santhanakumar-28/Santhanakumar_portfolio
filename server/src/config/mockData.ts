import type { Request } from 'express';

export type DBKind = 'mongo' | 'mock';

export const getDBKind = (): DBKind => {
  return process.env.DB_KIND === 'mongo' ? 'mongo' : 'mock';
};

export const mockProjects = () => {
  return [
    {
      _id: 'mock_project_1',
      title: 'Aurora Portfolio Platform',
      slug: 'aurora-portfolio-platform',
      description: 'A futuristic space-themed portfolio with 3D animations.',
      longDescription: 'Built with React, Vite, and a Node/Express API. Designed with glassmorphism and GPU-friendly visuals.',
      thumbnail: '/images/projects/aurora-thumb.png',
      images: ['/images/projects/aurora-1.png', '/images/projects/aurora-2.png'],
      techStack: ['React', 'Vite', 'Express', 'MongoDB'],
      category: 'Full-Stack',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example',
      featured: true,
      order: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      _id: 'mock_project_2',
      title: 'Magnetic UI Kit',
      slug: 'magnetic-ui-kit',
      description: 'A component library featuring magnetic hover and reveal animations.',
      longDescription: 'Motion-first UI kit with consistent interaction patterns and accessible defaults.',
      thumbnail: '/images/projects/magnetic-thumb.png',
      images: ['/images/projects/magnetic-1.png'],
      techStack: ['React', 'Framer Motion', 'GSAP'],
      category: 'Frontend',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example',
      featured: false,
      order: 2,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];
};

export const mockSkills = () => {
  return [
    {
      _id: 'mock_skill_1',
      name: 'TypeScript',
      icon: 'Code2',
      category: 'Frontend',
      proficiency: 92,
      order: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      _id: 'mock_skill_2',
      name: 'Node.js',
      icon: 'Server',
      category: 'Backend',
      proficiency: 85,
      order: 2,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];
};

export const mockExperiences = () => {
  return [
    {
      _id: 'mock_exp_1',
      company: 'Nebula Labs',
      role: 'Software Engineer',
      location: 'Remote',
      description: ['Built REST APIs and UI features', 'Integrated WebGL/3D visuals'],
      startDate: '2023',
      endDate: 'Present',
      current: true,
      techStack: ['Node', 'Express', 'React', 'Three.js'],
      order: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];
};

export const mockBlogs = () => {
  return [
    {
      _id: 'mock_blog_1',
      title: 'Designing Neon Glassmorphism',
      slug: 'designing-neon-glassmorphism',
      content: 'A deep dive into glassmorphism, blur layers, and performance considerations.',
      excerpt: 'Glassmorphism: the neon way.',
      coverImage: '/images/blog/glass-cover.png',
      tags: ['UI', 'Performance'],
      category: 'Engineering',
      published: true,
      readTime: 6,
      views: 12,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];
};

export const mockContactInbox = () => {
  return [
    {
      _id: 'mock_contact_1',
      name: 'Demo User',
      email: 'demo@example.com',
      subject: 'Hello',
      message: 'This is a mock message because MongoDB is disabled.',
      read: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];
};

