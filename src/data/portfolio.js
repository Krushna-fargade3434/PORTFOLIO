// ─── Central portfolio data ──────────────────────────────────────────────────
// All pages import from here. Update once, reflects everywhere.

export const meta = {
  name: 'Krushna Fargade',
  role: 'Full-Stack Developer',
  tagline: 'Computer Engineering Student',
  location: 'Pune, India',
  email: 'fargaderadhakrushna2004@gmail.com',
  phone: '+91 77967 76096',
  github: 'https://github.com/Krushna-fargade3434',
  linkedin: 'https://www.linkedin.com/in/krushna-fargade3434',
  leetcode: 'https://leetcode.com/u/KrushnaFargade/',
  resume: '/RESUME-KRUSHNA.pdf',
};

export const highlights = [
  { value: '8.72', unit: '/10', label: 'Academic CGPA' },
  { value: '6',    unit: ' Months', label: 'Internship Experience' },
  { value: '3+',   unit: '',  label: 'Featured Projects' },
  { value: '2027', unit: '',  label: 'Expected Graduation' },
];

export const education = [
  {
    degree: 'B.Tech — Computer Engineering',
    institution: "Vidya Pratishthan's KBIET, Baramati",
    fullName: "Vidya Pratishthan's Kamalnayan Bajaj Institute of Engineering and Technology",
    duration: '2023 – 2027',
    status: 'Pursuing',
    score: 'CGPA: 8.72 / 10',
  },
  {
    degree: 'HSC (Science)',
    institution: 'Vidyadham Junior College of Science, Shirur',
    duration: '2023',
    status: 'Completed',
    score: '74.17%',
  },
  {
    degree: 'SSC',
    institution: 'Vidyadham Prashala, Shirur',
    duration: '2021',
    status: 'Completed',
    score: '93%',
  },
];

export const experience = [
  {
    type: 'professional',
    title: 'Web Developer Intern',
    org: 'Anvistar ITS Pvt. Ltd.',
    location: 'Pune, Maharashtra',
    duration: 'June 2026 – November 2026',
    status: 'Completed',
    responsibilities: [
      'Developed full-stack web applications involving frontend development, backend API integration, and database management.',
      'Contributed to a Java-based web application using Maven for project builds and dependency management.',
    ],
  },
  {
    type: 'leadership',
    title: 'Core Team — Tech & Development Co-Lead',
    org: 'AWS SBG, VPKBIET',
    location: 'Baramati',
    duration: 'August 2026 – Present',
    status: 'Active',
    responsibilities: [
      'Co-leading the Tech and Development vertical of the AWS SBG core team at VPKBIET.',
    ],
  },
];

export const achievements = [
  {
    title: 'Winner — Kurukshetra Chess Competition',
    detail: 'College Level, 2025 · VPKBIET · Represented the Computer Engineering Department and secured first place.',
    icon: '♟️',
  },
];

export const certifications = [
  {
    title: 'Full Stack Web Development',
    provider: 'Apna College (Delta)',
    href: 'https://www.apnacollege.in/certificate_v2/68d3fa0826af06db09016814/user/68a5c12cb5cb699ad508be85',
  },
  {
    title: 'Full Stack Bootcamp',
    provider: 'Udemy — Dr. Angela Yu',
    href: 'https://www.udemy.com/certificate/UC-6b736f70-f43f-46fa-beb5-5a68344525fa/',
  },
  {
    title: 'Database Management Systems',
    provider: 'NPTEL',
    href: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS18S63950020001349148',
  },
  {
    title: 'Business Intelligence & Analytics',
    provider: 'NPTEL',
    href: 'https://nptel.ac.in/noc/Ecertificate/?q=NPTEL26CS64S15010018704786782',
  },
  {
    title: 'Programming in Java',
    provider: 'NPTEL',
    href: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL24CS105S56870017604220527',
  },
  {
    title: 'Python for Data Science',
    provider: 'NPTEL',
    href: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS104S43180052609139767',
  },
];

export const skillGroups = [
  {
    title: 'Programming Languages',
    icon: '💬',
    items: ['Java', 'C++', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    title: 'Frontend Development',
    icon: '🖼️',
    items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'EJS'],
  },
  {
    title: 'Backend Development',
    icon: '⚙️',
    items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Java Web'],
  },
  {
    title: 'Databases & Platforms',
    icon: '🗄️',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase', 'Supabase'],
  },
  {
    title: 'Development Tools',
    icon: '🧰',
    items: ['Git', 'GitHub', 'Docker', 'VS Code', 'MongoDB Atlas'],
  },
  {
    title: 'Deployment & Hosting',
    icon: '🚀',
    items: ['Vercel', 'Netlify', 'Railway'],
  },
  {
    title: 'AI Integration',
    icon: '🤖',
    items: ['OpenAI API', 'REST AI APIs'],
  },
];

// Featured = top 3 for homepage + featured section
export const projects = [
  {
    id: 'minigpt',
    featured: true,
    title: 'MiniGPT',
    category: 'Full-Stack · AI',
    description:
      'A full-stack AI chat assistant with OpenAI API integration, MongoDB-backed conversation history, REST API chat management, markdown and syntax-highlighted code rendering, and typewriter-style responses.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'OpenAI API'],
    live: 'https://mini-gptx.vercel.app',
    github: 'https://github.com/Krushna-fargade3434/MiniGPT',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    // Replace image with actual screenshot: /screenshots/minigpt.png
  },
  {
    id: 'paytrax',
    featured: true,
    title: 'PayTrax',
    category: 'Full-Stack · Finance · PWA',
    description:
      'A personal finance tracker with income, expense, and budget management, financial summaries and charts, Supabase authentication, PostgreSQL with Row-Level Security, Progressive Web App support, offline caching, and route-based code splitting.',
    tech: ['React.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    live: 'https://paytrax.vercel.app',
    github: 'https://github.com/Krushna-fargade3434/PAYTRAX.git',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bookmycorner',
    featured: true,
    title: 'BookMyCorner',
    category: 'Full-Stack · Marketplace',
    description:
      'A full-stack rental marketplace with listing CRUD, full-text search and 10 category filters, Cloudinary image uploads, Passport.js authentication, owner-only listing authorization, reviews, MVC architecture, and Joi validation.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Passport.js', 'Cloudinary', 'Bootstrap'],
    live: 'https://bookmycorner34.netlify.app/listings',
    github: 'https://github.com/Krushna-fargade3434/BookMyCorner.git',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'weatheriq',
    featured: false,
    title: 'WeatherIQ',
    category: 'Frontend · API',
    description:
      'A responsive weather dashboard with live forecasts, city search, and clean UI transitions.',
    tech: ['React.js', 'Material-UI', 'JavaScript', 'OpenWeatherMap API', 'Vite'],
    live: 'https://weather-dost-pied.vercel.app/',
    github: 'https://github.com/Krushna-fargade3434/WeatherIQ',
    image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'scriblet',
    featured: false,
    title: 'Scriblet',
    category: 'Full-Stack · PWA',
    description:
      'A secure notes app with authentication, search, theme customization, and PWA support.',
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    live: 'https://scriblet.vercel.app/',
    github: 'https://github.com/Krushna-fargade3434/SCRIBLET',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'zerodha',
    featured: false,
    title: 'Zerodha Clone',
    category: 'Full-Stack · Educational Clone',
    description:
      'An educational trading platform clone with authentication, dashboard, portfolio, holdings, and order management. Built for learning purposes.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    live: 'https://zerodha-frontend34.netlify.app/',
    github: 'https://github.com/Krushna-fargade3434/ZERODHA.git',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80',
  },
];
