
import { Project, SkillGroup, Education, Interest } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'predictive-maintenance',
    title: 'Industrial Predictive Maintenance Pipeline',
    role: 'AI/ML Engineer',
    description: 'An end-to-end hybrid DL/ML system designed to forecast aircraft engine failure points and calculate Remaining Useful Life (RUL).',
    problem: 'Unexpected engine failures in aviation lead to massive operational costs and safety risks. Traditional threshold-based monitoring lacks the temporal context required for accurate forecasting.',
    features: [
      'Hybrid LSTM-Random Forest architecture for temporal & static feature extraction',
      'Advanced Feature Engineering: Expanded sensor data from 24 to 71 features using rolling window statistics',
      'Automated training pipeline with early stopping to prevent overfitting on degradation patterns'
    ],
    highlights: [
      'Engineered a multi-layer LSTM to capture long-term dependencies in sensor time-series data.',
      'Decision: Implemented a dual-head output for binary failure classification and RUL regression.',
      'Achieved 97.2% accuracy in predicting imminent failures across unseen engine batches.'
    ],
    techStack: ['Python', 'TensorFlow', 'Keras', 'Scikit-learn', 'Time-Series Analysis', 'NumPy', 'Pandas'],
    outcome: 'A high-precision forecasting tool that enables proactive rather than reactive maintenance scheduling.'
  },
  {
    id: 'meal-planner',
    title: 'MERN-Stack Meal Planning Platform',
    role: 'Full Stack Developer',
    description: 'A comprehensive recipe management and meal planning ecosystem focused on high-performance media handling and stateless authentication.',
    problem: 'Users need a centralized, responsive platform to manage culinary data and user-specific recipes without the latency of traditional monolithic architectures.',
    features: [
      'RESTful API Infrastructure: Built with Express.js and Node.js to handle complex recipe and user CRUD operations',
      'Dynamic Media Pipeline: Integrated Multer and Cloudinary for server-side image optimization and persistent storage',
      'Stateless Security: Implemented JWT-based authentication for secure, scalable session management'
    ],
    highlights: [
      'Architected a flexible MongoDB schema using Mongoose ODM to handle polymorphic recipe data.',
      'Designed a fluid single-page experience (SPA) using React.js and React Router for zero-refresh navigation.',
      'Implemented robust input validation and server-side logic to ensure data integrity across high-concurrency requests.'
    ],
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Mongoose', 'Cloudinary', 'Multer', 'React Router'],
    outcome: 'A production-grade full-stack application that centralizes recipe organization and simplifies the food planning lifecycle.'
  },
  {
    id: 'chat-app',
    title: 'High-Concurrency Real-Time Communication Platform',
    role: 'Lead Backend Developer',
    description: 'A production-grade messaging system leveraging bi-directional synchronization and secure media persistence.',
    problem: 'Real-time applications often suffer from state synchronization issues and unoptimized media handling, leading to poor user experience on low-bandwidth connections.',
    features: [
      'Stateful bi-directional communication using WebSockets (Socket.IO)',
      'Secure Authentication: JWT-based stateless auth with refresh token rotation',
      'Media Optimization: Server-side integration with Cloudinary for automated image compression'
    ],
    highlights: [
      'Decision: Chose a modular MVC architecture to separate concerns and ensure backend scalability.',
      'Optimized MongoDB indexing for message retrieval, reducing query latency by 40%.',
      'Implemented robust middleware for input validation and rate limiting.'
    ],
    techStack: ['Node.js', 'Express.js', 'Socket.IO', 'MongoDB', 'JWT', 'Cloudinary', 'TypeScript'],
    outcome: 'A resilient, low-latency chat ecosystem capable of handling concurrent media-heavy streams.'
  },
  {
    id: 'smart-canteen',
    title: 'Grab-n-Go: Enterprise Canteen Management System',
    role: 'Full Stack Engineer',
    description: 'A digitized campus food ecosystem integrating real-time stock management, student portals, and administrative analytics.',
    problem: 'Legacy canteen operations relied on manual tracking, causing significant stock wastage and peak-hour bottlenecks during campus rush hours.',
    features: [
      'Normalized Database Design: 3NF MySQL schema ensuring zero data redundancy',
      'Automated Workflows: Triggers and stored procedures for real-time inventory decrementation',
      'Admin Analytics: Dashboard visualizing sales trends and high-demand items'
    ],
    highlights: [
      'Built a responsive student-facing portal with real-time order tracking and status updates.',
      'Decision: Used MySQL triggers to maintain inventory integrity across high-volume transactions.',
      'Integrated bcrypt-based security for student and admin authentication.'
    ],
    techStack: ['React', 'Node.js', 'MySQL', 'Tailwind CSS', 'TypeScript', 'Express.js'],
    outcome: 'Reduced operational overhead and wait times by automating the entire order-to-delivery lifecycle.'
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Core Systems & Languages',
    skills: ['Python', 'C/C++', 'Java', 'TypeScript', 'JavaScript', 'MySQL']
  },
  {
    category: 'AI / Machine Learning',
    skills: ['TensorFlow', 'Keras', 'PyTorch', 'Scikit-learn', 'LSTM', 'NLP', 'Computer Vision']
  },
  {
    category: 'Backend & Architecture',
    skills: ['Node.js', 'Express.js', 'MVC Design', 'REST APIs', 'WebSockets', 'Mongoose']
  },
  {
    category: 'Frontend Engineering',
    skills: ['React.js', 'Tailwind CSS', 'React Router', 'State Management', 'Responsive Design']
  },
  {
    category: 'Infrastructure & Tools',
    skills: ['MongoDB', 'MySQL', 'Git/GitHub', 'Cloudinary', 'Docker', 'Linux/Bash', 'npm/Yarn']
  }
];

export const EDUCATION: Education[] = [
  {
    period: '2023 – 2027',
    institution: 'PES University',
    degree: 'B.Tech in Computer Science (Artificial Intelligence & Machine Learning)',
    location: 'Bengaluru, India'
  },
  {
    period: '2019 – 2021',
    institution: 'Narayana PU College',
    degree: 'Pre-University (PCM) - 81%',
    location: 'Bengaluru, India'
  }
];

export const INTERESTS: Interest[] = [
  { name: 'Marathon Running', icon: '🏃‍♂️' },
  { name: 'Functional Fitness', icon: '🏋️‍♂️' },
  { name: 'Technical Photography', icon: '📸' },
  { name: 'Post-Production', icon: '🎞️' }
];

export const MINDSET = [
  {
    title: 'Architecture First',
    description: 'I believe robust software starts with data modeling and system design, not just syntax. I prioritize modularity and separation of concerns.'
  },
  {
    title: 'Data-Driven Decisions',
    description: 'Whether it is optimizing a database query or tuning a neural network, I rely on metrics and benchmarking to guide engineering choices.'
  },
  {
    title: 'Scalability & Performance',
    description: 'I design systems with growth in mind, considering how bi-directional data streams or ML pipelines handle high concurrency.'
  }
];
