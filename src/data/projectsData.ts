import { Project } from '../types/project';

export const projectsData: Project[] = [
  {
    id: 'invocraft-admin',
    title: 'Invocraft Admin Panel',
    shortDescription: 'Modern admin dashboard built with a clean modular architecture.',
    fullDescription: 'Invocraft Admin Panel is a high-performance administration dashboard designed for seamless data management and operational oversight. It features real-time visualization and complex data handling structured using a highly scalable component-based architecture. Note: Frontend built with Vite and Tailwind CSS, prepared for direct Laravel integration.',
    thumbnailUrl: '/og-image.png',
    galleryUrls: ['/og-image.png'],
    category: 'Full Stack',
    status: 'Completed',
    techStack: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'Tailwind CSS' },
      { name: 'Laravel' }
    ],
    features: [
      { title: 'Modular Architecture', description: 'Highly reusable components following pristine React standards.' },
      { title: 'Responsive Dashboard', description: 'Optimized metric cards and tables for all screen sizes.' },
      { title: 'API Ready', description: 'Structured hooks prepared for Laravel REST API digestion.' }
    ],
    tags: ['Dashboard', 'Admin Panel'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
    year: '2024'
  },
  {
    id: 'invocraft-billing',
    title: 'Invocraft Billing & Khata Management',
    shortDescription: 'Billing and khata management system for shop owners.',
    fullDescription: 'A comprehensive billing and finance tracking system tailored specifically for small to medium scale shop owners. It simplifies ledger tracking, invoice generation, and financial overview with a clean user experience utilizing deep database integration.',
    thumbnailUrl: '/og-image.png',
    galleryUrls: ['/og-image.png'],
    category: 'Full Stack',
    status: 'Completed',
    techStack: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'Laravel' },
      { name: 'MySQL' }
    ],
    features: [
      { title: 'Khata Tracking', description: 'Digital ledger for managing ongoing customer accounts seamlessly.' },
      { title: 'Automated Invoicing', description: 'Dynamic bill generation tailored for fast-paced retail checkouts.' },
      { title: 'Secure Backend', description: 'Laravel-powered backend fortified with strong security policies.' }
    ],
    tags: ['Billing', 'Retail', 'Dashboard'],
    featured: true,
    year: '2024'
  },
  {
    id: 'merchant-inventory',
    title: 'Merchant Inventory Management Service',
    shortDescription: 'A Web-Based Tool For Small Shopkeepers To Manage Products, Customers, Billing, And Sales.',
    fullDescription: 'A Web-Based Tool For Small Shopkeepers To Manage Products, Customers, Billing, And Sales. It Simplifies Inventory Tracking, Automates Billing, And Offers Reports For Better Business Decisions.',
    thumbnailUrl: '/og-image.png',
    galleryUrls: ['/og-image.png'],
    category: 'Backend',
    status: 'Completed',
    techStack: [
      { name: 'PHP' },
      { name: 'MySQL' },
      { name: 'HTML / CSS' }
    ],
    features: [
      { title: 'Inventory Tracking', description: 'Simplifies Inventory Tracking.' },
      { title: 'Automated Billing', description: 'Automates Billing.' },
      { title: 'Business Reports', description: 'Offers Reports For Better Business Decisions.' }
    ],
    tags: ['Inventory', 'Retail', 'Web-Based'],
    githubUrl: 'https://github.com',
    featured: true,
    year: '2025'
  },
  {
    id: 'quizy-mind',
    title: 'QUIZY MIND',
    shortDescription: 'A Quiz-Based Mobile App For iOS That Lets Users Test Their Knowledge On Various Topics.',
    fullDescription: 'A Quiz-Based Mobile App For iOS That Lets Users Test Their Knowledge On Various Topics Through Interactive Multiple-Choice Quizzes. It Offers A Smooth, User-Friendly Experience, Making Learning Fun And Engaging.',
    thumbnailUrl: '/og-image.png',
    galleryUrls: ['/og-image.png'],
    category: 'Mobile App',
    status: 'Completed',
    techStack: [
      { name: 'Swift' },
      { name: 'iOS' }
    ],
    features: [
      { title: 'Interactive Quizzes', description: 'Test knowledge on various topics.' },
      { title: 'User-Friendly Experience', description: 'Smooth experience making learning fun.' }
    ],
    tags: ['iOS', 'Mobile', 'Quiz'],
    githubUrl: 'https://github.com',
    featured: true,
    year: '2023'
  }
];
