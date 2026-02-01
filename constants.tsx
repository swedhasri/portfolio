
import { Skill, Project, Education } from './types';

export const SKILLS: Skill[] = [
  { name: 'Full Stack Dev (AI)', percentage: 90, icon: 'fa-robot' },
  { name: 'IT Support', percentage: 85, icon: 'fa-headset' },
  { name: 'Cyber Security', percentage: 75, icon: 'fa-shield-halved' },
  { name: 'HTML / CSS / JS', percentage: 95, icon: 'fa-code' },
  { name: 'Prompt Engineering', percentage: 88, icon: 'fa-wand-magic-sparkles' },
  { name: 'Website Development', percentage: 92, icon: 'fa-laptop-code' }
];

export const PROJECTS: Project[] = [
  {
    title: 'AI Smart Assistant Portal',
    description: 'A comprehensive web dashboard integrated with multiple AI models to assist users in productivity tracking and automated task generation.',
    image: 'https://picsum.photos/seed/project1/800/450',
    liveLink: '#',
    githubLink: '#',
    tags: ['React', 'Gemini API', 'Tailwind']
  },
  {
    title: 'SecureNet Scanner',
    description: 'A cybersecurity-focused tool designed to scan basic website vulnerabilities and provide security recommendations based on OWASP standards.',
    image: 'https://picsum.photos/seed/project2/800/450',
    liveLink: '#',
    githubLink: '#',
    tags: ['JavaScript', 'Security', 'Node.js']
  }
];

export const EDUCATION: Education[] = [
  {
    degree: 'B.Tech Computer and Communication Engineering',
    institution: 'Sri Manakula Vinayagar Engineering College, Puducherry',
    period: '2025 – 2029'
  },
  {
    degree: 'Class 12 – Higher Secondary',
    institution: 'Krishnasamy Memorial Matriculation Higher Secondary School',
    period: 'Completed',
    score: '75%'
  },
  {
    degree: 'Class 10 – Secondary',
    institution: 'Krishnasamy Memorial Matriculation Higher Secondary School',
    period: 'Completed',
    score: '80%'
  }
];
