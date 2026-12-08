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
  siteUrl: 'https://krushna-portfolio.vercel.app',
};

export const highlights = [
  { value: '8.72', unit: '/10',      label: 'Academic CGPA' },
  { value: '6',    unit: ' Months',  label: 'Internship Experience' },
  { value: '3+',   unit: '',         label: 'Featured Projects' },
  { value: '2027', unit: '',         label: 'Expected Graduation' },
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

// ─── Project filter tags (used on Projects page filter bar) ──────────────────
export const projectFilters = [
  { id: 'all',       label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'frontend',  label: 'Frontend' },
  { id: 'ai',        label: 'AI Integration' },
  { id: 'pwa',       label: 'PWA' },
];

export const projects = [
  {
    id: 'minigpt',
    featured: true,
    title: 'MiniGPT',
    category: 'Full-Stack · AI',
    filterTags: ['fullstack', 'ai'],
    description:
      'A full-stack AI chat assistant with OpenAI API integration, MongoDB-backed conversation history, REST API chat management, markdown and syntax-highlighted code rendering, and typewriter-style responses.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'OpenAI API'],
    live: 'https://mini-gptx.vercel.app',
    github: 'https://github.com/Krushna-fargade3434/MiniGPT',
    // Replace with actual screenshot: public/screenshots/minigpt.png
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    caseStudy: {
      tagline: 'An AI-powered chat assistant with persistent conversation history.',
      problem:
        'Most AI chat tools are either gated behind subscriptions or lack persistence — conversations reset on every session, making them impractical for ongoing technical assistance.',
      solution:
        'MiniGPT provides a full-stack AI chat interface that stores conversation threads in MongoDB, so users can continue prior discussions, review chat history, and manage multiple independent sessions.',
      features: [
        'OpenAI Chat Completions API integration',
        'MongoDB-backed persistent conversation threads',
        'Markdown rendering with syntax-highlighted code blocks',
        'Typewriter-style streamed response rendering',
        'REST API for chat session creation, retrieval, and deletion',
        'Responsive React interface with light and dark support',
      ],
      architecture: 'minigpt',
      techDetails: [
        { label: 'Frontend', value: 'React.js — component-based UI, state management via useState/useEffect' },
        { label: 'Backend',  value: 'Node.js + Express.js — RESTful API server, chat session management' },
        { label: 'Database', value: 'MongoDB — stores conversation documents with message arrays' },
        { label: 'AI',       value: 'OpenAI Chat Completions API — gpt-3.5-turbo / gpt-4 endpoint' },
        { label: 'Hosting',  value: 'Vercel (frontend) · Railway or similar (backend)' },
      ],
      security: [
        'OpenAI API key stored as server-side environment variable — never exposed to the client',
        'API requests proxied through the Express backend',
      ],
      challenges: [
        {
          challenge: 'Rendering streamed responses in real time',
          resolution: 'Implemented incremental state updates to append tokens as they arrive from the OpenAI stream, producing the typewriter effect without blocking the UI.',
        },
        {
          challenge: 'Persisting conversation context across sessions',
          resolution: 'Stored full message arrays per session in MongoDB, allowing the backend to reconstruct the conversation context on each API call.',
        },
      ],
      screenshotNote: 'Actual screenshots pending — replace public/screenshots/minigpt-*.png with real captures from the live application.',
    },
  },
  {
    id: 'paytrax',
    featured: true,
    title: 'PayTrax',
    category: 'Full-Stack · Finance · PWA',
    filterTags: ['fullstack', 'pwa'],
    description:
      'A personal finance tracker with income, expense, and budget management, financial summaries and charts, Supabase authentication, PostgreSQL with Row-Level Security, Progressive Web App support, offline caching, and route-based code splitting.',
    tech: ['React.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    live: 'https://paytrax.vercel.app',
    github: 'https://github.com/Krushna-fargade3434/PAYTRAX.git',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    caseStudy: {
      tagline: 'A Progressive Web App for personal income, expense, and budget management.',
      problem:
        'Personal finance tools are either too complex for everyday use or too simple to provide meaningful insights. A lightweight, installable PWA that handles multi-category transactions and visualizes spending patterns fills this gap.',
      solution:
        'PayTrax is a full-stack PWA built with React and TypeScript, using Supabase for authentication and PostgreSQL with Row-Level Security to ensure each user accesses only their own data. Financial summaries and charts give users immediate visibility into spending behavior.',
      features: [
        'Income, expense, and budget entry with category classification',
        'Financial summary dashboard with charts',
        'Supabase email authentication',
        'PostgreSQL database with Row-Level Security per user',
        'Progressive Web App — installable, offline-capable',
        'Route-based code splitting for performance',
        'TypeScript throughout for type safety',
      ],
      architecture: 'paytrax',
      techDetails: [
        { label: 'Frontend',  value: 'React.js + TypeScript — typed components, Tailwind CSS styling' },
        { label: 'Auth',      value: 'Supabase Auth — email/password, session management' },
        { label: 'Database',  value: 'PostgreSQL via Supabase — Row-Level Security policies per user' },
        { label: 'PWA',       value: 'Service worker, Web App Manifest, offline caching' },
        { label: 'Hosting',   value: 'Vercel with route-based code splitting' },
      ],
      security: [
        'Supabase Row-Level Security ensures users cannot read or modify other users\' data at the database level',
        'Supabase keys used only on the client per their public anon key model — no sensitive server-side secrets in frontend',
        'TypeScript prevents unintended type coercions in financial calculations',
      ],
      challenges: [
        {
          challenge: 'Ensuring per-user data isolation without a custom backend',
          resolution: 'Used Supabase Row-Level Security policies that tie every table row to the authenticated user\'s UUID, enforced at the database level regardless of the query source.',
        },
        {
          challenge: 'PWA offline reliability',
          resolution: 'Configured a service worker with a cache-first strategy for static assets and a network-first strategy for dynamic data, allowing the app shell to load offline.',
        },
      ],
      screenshotNote: 'Actual screenshots pending — replace public/screenshots/paytrax-*.png with real captures from the live application.',
    },
  },
  {
    id: 'bookmycorner',
    featured: true,
    title: 'BookMyCorner',
    category: 'Full-Stack · Marketplace',
    filterTags: ['fullstack'],
    description:
      'A full-stack rental marketplace with listing CRUD, full-text search and 10 category filters, Cloudinary image uploads, Passport.js authentication, owner-only listing authorization, reviews, MVC architecture, and Joi validation.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Passport.js', 'Cloudinary', 'Bootstrap'],
    live: 'https://bookmycorner34.netlify.app/listings',
    github: 'https://github.com/Krushna-fargade3434/BookMyCorner.git',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
    caseStudy: {
      tagline: 'A full-stack rental listing marketplace with authentication, reviews, and cloud image uploads.',
      problem:
        'Rental platforms typically require significant infrastructure. This project demonstrates how a production-quality CRUD marketplace with authentication, authorization, media uploads, and reviews can be built with a focused Node.js and MongoDB stack.',
      solution:
        'BookMyCorner implements a server-rendered MVC application using Express and EJS, Passport.js for session-based authentication, Cloudinary for image storage, and MongoDB for all data persistence. Owner-only authorization protects listings from unauthorized edits.',
      features: [
        'Listing creation, editing, and deletion with owner-only authorization',
        'Full-text search and 10 category filters',
        'Cloudinary-based image upload and storage',
        'Passport.js local strategy authentication with session management',
        'User reviews with owner restriction (users cannot review their own listings)',
        'Joi schema validation for all incoming data',
        'MVC architecture with clear separation of routes, controllers, and models',
      ],
      architecture: 'bookmycorner',
      techDetails: [
        { label: 'Frontend',    value: 'EJS templates — server-rendered HTML with Bootstrap styling' },
        { label: 'Backend',     value: 'Node.js + Express.js — MVC pattern, RESTful routes' },
        { label: 'Database',    value: 'MongoDB + Mongoose — listings, users, reviews collections' },
        { label: 'Auth',        value: 'Passport.js local strategy — session-based authentication' },
        { label: 'Media',       value: 'Cloudinary — image upload, transformation, and CDN delivery' },
        { label: 'Validation',  value: 'Joi — server-side schema validation for all form inputs' },
      ],
      security: [
        'Session secret stored as an environment variable',
        'Authorization middleware verifies listing ownership before allowing edits or deletes',
        'Joi validation prevents malformed or oversized inputs from reaching the database',
        'Cloudinary credentials stored server-side only',
      ],
      challenges: [
        {
          challenge: 'Implementing owner-only listing authorization',
          resolution: 'Created an isOwner middleware that compares the authenticated user\'s ID against the listing\'s author field before allowing edit or delete operations.',
        },
        {
          challenge: 'Handling image uploads without storing files on the server',
          resolution: 'Used multer-storage-cloudinary to stream uploads directly to Cloudinary, storing only the returned URL and public_id in MongoDB.',
        },
      ],
      screenshotNote: 'Actual screenshots pending — replace public/screenshots/bookmycorner-*.png with real captures from the live application.',
    },
  },
  {
    id: 'weatheriq',
    featured: false,
    title: 'WeatherIQ',
    category: 'Frontend · API',
    filterTags: ['frontend'],
    description: 'A responsive weather dashboard with live forecasts, city search, and clean UI transitions.',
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
    filterTags: ['fullstack', 'pwa'],
    description: 'A secure notes app with authentication, search, theme customization, and PWA support.',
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
    filterTags: ['fullstack'],
    description: 'An educational trading platform clone with authentication, dashboard, portfolio, holdings, and order management. Built for learning purposes.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    live: 'https://zerodha-frontend34.netlify.app/',
    github: 'https://github.com/Krushna-fargade3434/ZERODHA.git',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80',
  },
];

// Page-level SEO metadata
export const pageSEO = {
  home: {
    title: 'Krushna Fargade | Full-Stack Developer Portfolio',
    description: 'Portfolio of Krushna Fargade, a Computer Engineering student and Full-Stack Developer specializing in modern web development, REST APIs, databases, and AI-powered applications.',
  },
  about: {
    title: 'About — Krushna Fargade',
    description: 'Learn about Krushna Fargade — Computer Engineering student, full-stack developer, NPTEL-certified, and internship-experienced software engineer based in Pune, India.',
  },
  experience: {
    title: 'Experience — Krushna Fargade',
    description: 'Professional experience of Krushna Fargade including a web development internship at Anvistar ITS and leadership at AWS SBG VPKBIET.',
  },
  skills: {
    title: 'Skills — Krushna Fargade',
    description: 'Technical skills of Krushna Fargade: React.js, Node.js, Express.js, MongoDB, PostgreSQL, TypeScript, Python, Java, and more.',
  },
  projects: {
    title: 'Projects — Krushna Fargade',
    description: 'Featured full-stack projects by Krushna Fargade including MiniGPT, PayTrax, and BookMyCorner.',
  },
  contact: {
    title: 'Contact — Krushna Fargade',
    description: 'Get in touch with Krushna Fargade for software engineering roles, collaborations, and technical projects.',
  },
};
