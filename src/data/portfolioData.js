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
      'I am a Computer Science Engineering undergraduate (2027 batch, CGPA 7.32) at Government Engineering College, Sheikhpura, with strong skills in HTML5, CSS3, JavaScript, React.js, Tailwind CSS, and responsive UI design.',
    summary:
      'I am Vandana Bharti, a Computer Science Engineering undergraduate (2027 batch, CGPA 7.32) at Government Engineering College, Sheikhpura, with strong skills in frontend development using HTML5, CSS3, JavaScript, React.js, Tailwind CSS, and responsive UI design. I have completed a 6-week Web Development Internship at InternPe, earned NPTEL Cloud Computing (Elite) certification, and am currently building an E-Commerce website. I am eager to start my career as a Frontend Developer and grow through real-world projects.',
    email: 'iamvandanabharti@gmail.com',
    phone: '+91-8757176521',
    phoneHref: 'tel:+918757176521',
    github: 'https://github.com/vandu-12',
    linkedin: 'https://www.linkedin.com/in/vandana-webdev',
    // Stored in public/Vandana_Bharti_Resume.pdf (replace file anytime to update)
resumeUrl: `${import.meta.env.BASE_URL}updated_Resume_Vandana.pdf.pdf`,
resumeFileName: "updated_Resume_Vandana.pdf.pdf",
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
      title: 'Programming Languages',
      category: 'Code',
      items: ['Java', 'JavaScript', 'C'],
    },
    {
      title: 'Database & Tools',
      category: 'Workflow',
      items: ['MySQL', 'Git', 'GitHub', 'VS Code'],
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
        'Completed a 6-week internship covering HTML, CSS, and JavaScript.',
        'Worked through structured frontend development workflows and practical UI tasks.',
        'Successfully completed the program and received an internship certificate.',
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Frontend Workflows'],
    },
  ],

  projects: [
    {
      id: 'shopeasy-ecommerce',
      title: 'E-Commerce Website (ShopEasy)',
      period: 'Nov 2026 – Dec 2026',
      status: 'Completed',
      category: 'React & Tailwind',
      featured: true,
      description:
        'Building an online shopping website where users can browse products and view product details through a clean, responsive interface.',
      highlights: [
        'Developed with React.js, Tailwind CSS, and JavaScript.',
        'Focused on reusable UI components and mobile-friendly layouts.',
      ],
      tech: ['React.js', 'Tailwind CSS', 'JavaScript', 'Responsive UI'],
      liveUrl: 'https://vandu-12.github.io/ShopEasy-Ecommerce/',
      githubUrl: 'https://github.com/vandu-12/ShopEasy-Ecommerce',
    },
    {
      id: 'mp3-music-player',
      title: 'MP3 Music Player',
      period: 'Frontend Project',
      status: 'Completed',
      category: 'HTML / CSS / JS',
      featured: false,
      description:
        'An interactive web-based MP3 music player featuring play/pause controls, track navigation, progress bar, and responsive UI.',
      highlights: [
        'Built with HTML5, CSS3, JavaScript, and HTML Audio controls.',
        'Designed for smooth playback controls and clean layout across devices.',
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Audio API'],
      // Placeholders: paste your live link and GitHub repo link below
      liveUrl: '',
      githubUrl: '',
    },
    {
      id: 'personal-portfolio',
      title: 'Personal Portfolio Website',
      period: 'Aug 2026 – Nov 2026',
      status: 'Completed',
      category: 'React & Tailwind',
      featured: false,
      description:
        'A responsive portfolio website that showcases skills, projects, experience, and contact details to recruiters in one place.',
      highlights: [
        'Built using React.js, Tailwind CSS, and JavaScript.',
        'Structured for clean presentation and easy online sharing.',
      ],
      tech: ['React.js', 'Tailwind CSS', 'JavaScript'],
      liveUrl: 'https://vandu-12.github.io/personal-portfolio/',
      githubUrl: 'https://github.com/vandu-12/personal-portfolio',
    },
    {
      id: 'basic-calculator',
      title: 'Basic Calculator',
      period: 'Jun 2025',
      status: 'Completed',
      category: 'HTML / CSS / JS',
      featured: false,
      description:
        'A calculator for everyday arithmetic operations such as addition, subtraction, multiplication, and division.',
      highlights: [
        'Built using HTML, CSS, and JavaScript.',
        'Practiced DOM manipulation and clean event-handling logic.',
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'DOM Manipulation'],
      // Placeholders: paste your live link and GitHub repo link below
      liveUrl: '',
      githubUrl: '',
    },
    {
      id: 'image-gallery',
      title: 'Image Gallery',
      period: 'Jun 2025',
      status: 'Completed',
      category: 'HTML / CSS / JS',
      featured: false,
      description:
        'A responsive gallery that displays images in a neat grid layout so users can view them easily on any screen size.',
      highlights: [
        'Built using HTML, CSS, and JavaScript.',
        'Designed with a responsive CSS Grid and Flexbox layout.',
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'CSS Grid & Flexbox'],
      // Placeholders: paste your live link and GitHub repo link below
      liveUrl: '',
      githubUrl: '',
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
      title: 'MERN Stack Development',
      issuer: 'Edulogy',
    },
    {
      title: 'Web Development Internship Certificate',
      issuer: 'InternPe',
    },
    {
      title:
        'CCNA (M1, M2, M3), Python Essentials (L1 & L2), Introduction to Modern AI, Cybersecurity Essentials',
      issuer: 'Cisco Networking Academy',
    },
  ],
};
