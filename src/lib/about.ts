import type { Project, Talk } from '@/types/about';

export const mockProjects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'Modern e-commerce solution with real-time inventory management and payment processing.',
    image: 'ecommerce-platform',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL']
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'Collaborative task management tool with real-time updates and team collaboration features.',
    image: 'task-management',
    technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io']
  },
  {
    id: '3',
    title: 'Weather Dashboard',
    description: 'Interactive weather dashboard with forecasts, maps, and location-based alerts.',
    image: 'weather-dashboard',
    technologies: ['Vue.js', 'Express', 'Weather API', 'Chart.js']
  },
  {
    id: '4',
    title: 'Social Media Analytics',
    description: 'Analytics platform for social media metrics, engagement tracking, and reporting.',
    image: 'social-analytics',
    technologies: ['Angular', 'Python', 'Redis', 'D3.js']
  }
];

export const mockTalks: Talk[] = [
  {
    id: '1',
    title: 'Building Scalable Web Applications',
    summary: 'Learn the principles and best practices for creating web applications that can handle growth and maintain performance.',
    thumbnail: 'scalable-web-apps',
    duration: '45 minutes'
  },
  {
    id: '2',
    title: 'Modern Frontend Development',
    summary: 'Explore the latest tools, frameworks, and techniques in modern frontend development and user experience design.',
    thumbnail: 'modern-frontend',
    duration: '30 minutes'
  }
];
