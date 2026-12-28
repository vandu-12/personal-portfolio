/**
 * Central portfolio configuration based on Vandana Bharti's resume.
 *
 * HOW TO UPDATE LINKS:
 * Paste any URL (e.g. "https://github.com/vandu-12/project-name" or
 * "https://vandu-12.github.io/project-name/") into `liveUrl` or `githubUrl`.
 * Empty strings ("") display a clean "Coming Soon" state until you add a link.
 */
export const portfolioData = {
  profile: {
    name: 'Vandana Bharti',
    initials: 'VB',
    role: 'Frontend Developer',
    subtitle: 'Frontend Developer | B.Tech CSE',
    availability: 'Open to Frontend Developer & Internship Roles',
    collegeBadge: 'B.Tech CSE · Batch 2023–2027',
    cgpa: '7.32 / 10',
    location: 'Government Engineering College, Sheikhpura',
    heroSummary:
      'I am a Computer Science Engineering undergraduate (2027 batch, CGPA 7.32) at Government Engineering College, Sheikhpura, skilled in HTML5, CSS3, JavaScript (ES6+), React.js, Tailwind CSS, and responsive UI design — currently building EasySeva - Government Document Guide.',
    summary:
      'I am Vandana Bharti, a Computer Science Engineering undergraduate (2027 batch, CGPA 7.32) at Government Engineering College, Sheikhpura, skilled in frontend development using HTML5, CSS3, JavaScript (ES6+), React.js, Tailwind CSS, and responsive UI design. I completed a 6-week Web Development Internship at InternPe, am certified in NPTEL Cloud Computing (Elite), and am currently building EasySeva - Government Document Guide. Eager to start a career as a Frontend Developer and grow through real-world projects.',
    email: 'iamvandanabharti@gmail.com',
    phone: '+91-8757176521',
    phoneHref: 'tel:+918757176521',
    github: 'https://github.com/vandu-12',
    linkedin: 'https://www.linkedin.com/in/vandana-webdev',
    // Stored in public/Vandana_Bharti_Resume.pdf (replace file anytime to update)
    resumeUrl: './Vandana_Bharti_Resume.pdf',
    resumeFileName: 'Vandana_Bharti_Resume.pdf',
  },

  highlights: [
    { label: 'Degree', value: 'B.Tech CSE (2027)' },
    { label: 'CGPA', value: '7.32 / 10' },
    { label: 'Experience', value: 'InternPe (6 Weeks)' },
    { label: 'Certification', value: 'NPTEL Cloud (Elite)' },
  ],

  skillGroups: [
    {
      title: 'Frontend Development',
      category: 'Primary Focus',
      items: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'React.js',
        'Tailwind CSS',
        'Responsive UI',
      ],
    },
    {
      title: 'Backend Basics',
      category: 'Server',
      items: ['Node.js', 'Express.js'],
    },
    {
      title: 'Database',
      category: 'Data',
      items: ['MySQL', 'SQL', 'TiDB Cloud'],
    },
    {
      title: 'API & Integration',
      category: 'Integrations',
      items: ['REST API', 'Fetch API', 'Gemini API (AI Chatbot)'],
    },
    {
      title: 'Tools & Deployment',
      category: 'Workflow',
      items: ['Git', 'GitHub', 'VS Code', 'Vercel', 'npm', 'Vite'],
    },
    {
      title: 'Programming Languages',
      category: 'Code',
      items: ['Java', 'JavaScript (ES6+)', 'C'],
    },
    {
      title: 'Core Computer Science',
      category: 'Foundations',
      items: [
        'Data Structures & Algorithms',
        'OOP',
        'Operating Systems',
        'DBMS',
        'Software Engineering',
        'Computer Networks',
      ],
    },
  ],

  experience: [
    {
      role: 'Web Development Intern',
      company: 'InternPe',
      mode: 'Remote',
      period: 'Mar 2026 – May 2026',
      points: [
        'Completed a 6-week internship covering HTML5, CSS3, and JavaScript, delivering structured frontend workflow tasks and earning an internship certificate.',
        'Built My Image Gallery and Digital Calculator during the internship, gaining hands-on practical experience in DOM manipulation, event handling, and responsive UI layouts.',
      ],
      tags: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'My Image Gallery',
        'Digital Calculator',
      ],
    },
  ],

  projects: [
    {
      id: 'easyseva-guide',
      title: 'EasySeva - Government Document Guide',
      period: 'Dec 2026 – Present',
      status: 'In Progress',
      category: 'Full-Stack & AI',
      featured: true,
      description:
        'Building a bilingual guide for Bihar government services with structured document requirement pages, an AI Chatbot assistant, and user feedback workflow.',
      highlights: [
        'Developed with React.js, Tailwind CSS, Node.js, REST APIs, and TiDB Cloud.',
        'Integrated Gemini API chatbot and admin/feedback modules, deployed on Vercel.',
      ],
      tech: [
        'React.js',
        'Tailwind CSS',
        'Node.js',
        'TiDB Cloud',
        'Gemini API',
        'Vercel',
      ],
      liveUrl: 'https://easyseva-bihar.vercel.app/',
      githubUrl: 'https://github.com/vandu-12/easyseva-bihar',
    },
    {
      id: 'ai-resume-analyzer',
      title: 'AI-Resume Analyzer',
      period: 'Dec 2026',
      status: 'Completed',
      category: 'Full-Stack & AI',
      featured: true,
      description:
        'Full-stack career and resume analysis web application where users upload PDF resumes to receive AI-driven feedback, skill insights, and interview guidance.',
      highlights: [
        'Implemented JWT user authentication, PDF parsing, and MySQL persistence.',
        'Built with React.js, Node.js, Express, REST APIs, and Gemini API, deployed on Vercel.',
      ],
      tech: ['React.js', 'Node.js', 'MySQL', 'REST API', 'Gemini API', 'Vercel'],
      liveUrl: 'https://career-ai-web-seven.vercel.app/',
      githubUrl: 'https://github.com/vandu-12/career-ai-resume-analyzer',
    },
    {
      id: 'shopeasy-ecommerce',
      title: 'E-Commerce Website (ShopEasy)',
      period: 'Nov 2026 – Dec 2026',
      status: 'Completed',
      category: 'HTML / CSS / JS',
      featured: false,
      description:
        'Online shopping storefront featuring product browsing, real-time product search, interactive shopping cart with item counter, and live total calculation.',
      highlights: [
        'Built using HTML5, CSS3, and JavaScript with dynamic DOM updates.',
        'Includes responsive product cards, search filtering, and checkout flow.',
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
      liveUrl: 'https://vandu-12.github.io/ShopEasy-Ecommerce/',
      githubUrl: 'https://github.com/vandu-12/ShopEasy-Ecommerce',
    },
    {
      id: 'personal-portfolio',
      title: 'Personal Portfolio Website',
      period: 'Aug 2026 – Nov 2026',
      status: 'Completed',
      category: 'React & Tailwind',
      featured: false,
      description:
        'A responsive portfolio website that showcases skills, projects, experience, resume download, and contact details to recruiters in one place.',
      highlights: [
        'Built using React.js, Tailwind CSS, JavaScript, and Vite.',
        'Deployed on GitHub Pages with Light/Dark theme support and downloadable PDF resume.',
      ],
      tech: ['React.js', 'Tailwind CSS', 'JavaScript', 'Vite'],
      liveUrl: 'https://vandu-12.github.io/personal-portfolio/',
      githubUrl: 'https://github.com/vandu-12/personal-portfolio',
    },
    {
      id: 'mp3-music-player',
      title: 'MP3 Music Player',
      period: 'Jul 2026',
      status: 'Completed',
      category: 'HTML / CSS / JS',
      featured: false,
      description:
        'An interactive web-based MP3 music player featuring play/pause controls, next/previous track navigation, clickable progress bar, and playlist selection.',
      highlights: [
        'Built with HTML5, CSS3, JavaScript, and HTML Audio controls.',
        'Displays track artwork, duration/current time, and responsive player layout.',
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Audio API'],
      liveUrl: 'https://vandu-12.github.io/Music-MP3-Player/',
      githubUrl: 'https://github.com/vandu-12/Music-MP3-Player',
    },
    {
      id: 'digital-calculator',
      title: 'Digital Calculator',
      period: 'Mar 2026 – May 2026',
      status: 'Completed',
      category: 'HTML / CSS / JS',
      featured: false,
      description:
        'A responsive Digital Calculator built during the InternPe internship to perform arithmetic operations with AC clear, DEL backspace, and percentage controls.',
      highlights: [
        'Built using HTML5, CSS3, and JavaScript with clean DOM manipulation and event handling.',
        'Features a user-friendly keypad layout for addition, subtraction, multiplication, division, and percentage.',
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'DOM Manipulation'],
      liveUrl: 'https://vandu-12.github.io/Digital-Calculator/',
      githubUrl: 'https://github.com/vandu-12/Digital-Calculator',
    },
    {
      id: 'my-image-gallery',
      title: 'My Image Gallery',
      period: 'Mar 2026 – May 2026',
      status: 'Completed',
      category: 'HTML / CSS / JS',
      featured: false,
      description:
        'A responsive Image Gallery web app featuring category filtering, live image search, modal preview, and image download support.',
      highlights: [
        'Built with HTML5, CSS3, and JavaScript using responsive CSS Grid and Flexbox layouts.',
        'Supports instant search and category filters (Nature, Mountains, Travel, Web Dev, and more).',
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'CSS Grid & Flexbox'],
      liveUrl: 'https://vandu-12.github.io/Image-Gallery/',
      githubUrl: 'https://github.com/vandu-12/Image-Gallery',
    },
  ],

  education: [
    {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'Government Engineering College, Sheikhpura',
      period: 'Batch 2023 – 2027',
      score: 'CGPA: 7.32 / 10',
    },
    {
      degree: 'ADCA (Advanced Diploma in Computer Applications)',
      institution: 'Tanya Technology',
      period: '2021 – 2022',
      score: '81%',
    },
    {
      degree: 'Senior Secondary (12th), BSEB',
      institution: 'Bihar School Examination Board',
      period: '2021',
      score: '76.00%',
    },
    {
      degree: 'Secondary (10th), CBSE',
      institution: 'Central Board of Secondary Education',
      period: '2019',
      score: '83.00%',
    },
  ],

  certifications: [
    {
      title: 'Cloud Computing (Elite)',
      issuer: 'NPTEL · IIT Kharagpur',
    },
    {
      title: 'Web Development Internship Certificate',
      issuer: 'InternPe',
    },
    {
      title:
        'CCNA (M1, M2, M3), Python Essentials (L1 & L2), Introduction to Modern AI',
      issuer: 'Cisco Networking Academy',
    },
  ],
};
