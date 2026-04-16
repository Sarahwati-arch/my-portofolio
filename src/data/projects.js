export const projects = [
  {
    id: 1,
    title: 'IoT Smart Home System',
    description:
      'Full-stack IoT solution with real-time sensor monitoring, automated device control, and a responsive dashboard built with React and Node.js.',
    tags: ['React', 'Node.js', 'MQTT', 'IoT', 'Firebase'],
    category: 'iot',
    featured: true,
    size: 'large',
    links: { github: '#', live: '#' },
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    description:
      'Full-featured online store with payment integration, admin dashboard, inventory management, and real-time order tracking.',
    tags: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Stripe'],
    category: 'web',
    featured: true,
    size: 'large',
    links: { github: '#', live: '#' },
  },
  {
    id: 3,
    title: '3D Product Configurator',
    description:
      'Interactive 3D product viewer with real-time customization, material editing, and AR preview capabilities.',
    tags: ['Three.js', 'React', 'WebGL', 'Node.js'],
    category: '3d',
    featured: true,
    size: 'medium',
    links: { github: '#', live: '#' },
  },
  {
    id: 4,
    title: 'Health Tracking App',
    description:
      'Mobile-first health monitoring application with wearable device integration and AI-powered insights.',
    tags: ['React Native', 'Firebase', 'Python', 'TensorFlow'],
    category: 'mobile',
    featured: true,
    size: 'medium',
    links: { github: '#', live: '#' },
  },
  {
    id: 5,
    title: 'Smart Agriculture Monitor',
    description:
      'IoT-based soil and weather monitoring system with predictive analytics for crop management.',
    tags: ['Python', 'IoT', 'MQTT', 'React', 'TensorFlow'],
    category: 'iot',
    featured: false,
    size: 'small',
    links: { github: '#', live: '#' },
  },
  {
    id: 6,
    title: 'Learning Management System',
    description:
      'Comprehensive LMS with video streaming, quiz engine, progress tracking, and certificate generation.',
    tags: ['Laravel', 'Vue.js', 'MySQL', 'FFmpeg'],
    category: 'web',
    featured: false,
    size: 'small',
    links: { github: '#', live: '#' },
  },
  {
    id: 7,
    title: 'Portfolio 3D Experience',
    description:
      'Award-winning portfolio website with WebGL animations, 3D interactions, and immersive scroll experiences.',
    tags: ['Three.js', 'GSAP', 'React', 'WebGL'],
    category: '3d',
    featured: false,
    size: 'small',
    links: { github: '#', live: '#' },
  },
  {
    id: 8,
    title: 'Task Management App',
    description:
      'Collaborative task manager with real-time updates, Kanban boards, and team communication features.',
    tags: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    category: 'web',
    featured: false,
    size: 'small',
    links: { github: '#', live: '#' },
  },
];

export const projectCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'iot', label: 'IoT' },
  { id: '3d', label: '3D' },
];
