import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';

const MotionArticle = motion.article;

const projects = [
  {
    title: 'BookMyCorner',
    description: 'A full-stack rental marketplace with cloud-based uploads, secure authentication, and polished listing management.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Passport.js', 'Cloudinary', 'Bootstrap'],
    live: 'https://bookmycorner34.netlify.app/listings',
    github: 'https://github.com/Krushna-fargade3434/BookMyCorner.git',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'MiniGPT',
    description: 'An AI chat assistant with persistent conversation threads, markdown rendering, and a responsive React interface.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'OpenAI API'],
    live: 'https://mini-gptx.vercel.app',
    github: 'https://github.com/Krushna-fargade3434/MiniGPT',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'PayTrax',
    description: 'A personal finance tracker with interactive analytics, secure Supabase auth, and a modern dashboard.',
    tech: ['React.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    live: 'https://paytrax.vercel.app',
    github: 'https://github.com/Krushna-fargade3434/PAYTRAX.git',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'WeatherIQ',
    description: 'A responsive weather dashboard with live forecasts, city search, and clean UI transitions.',
    tech: ['React.js', 'Material-UI', 'JavaScript', 'OpenWeatherMap API', 'Vite'],
    live: 'https://weather-dost-pied.vercel.app/',
    github: 'https://github.com/Krushna-fargade3434/WeatherIQ',
    image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Scriblet',
    description: 'A secure notes app with authentication, search, theme customization, and PWA support.',
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'PWA'],
    live: 'https://scriblet.vercel.app/',
    github: 'https://github.com/Krushna-fargade3434/SCRIBLET',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Zerodha Clone',
    description: 'A full-stack trading platform clone with authentication, dashboard, portfolio, holdings, and order management.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    live: 'https://zerodha-frontend34.netlify.app/',
    github: 'https://github.com/Krushna-fargade3434/ZERODHA.git',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80',
  },
];

function Projects() {
  return (
    <AnimatedSection className="py-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Projects"
          description="Selected projects that reflect my full-stack experience, product thinking, and technical depth."
          align="center"
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <MotionArticle
              key={project.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="card flex flex-col h-full overflow-hidden"
            >
              {/* Image */}
              <div className="h-44 overflow-hidden" style={{ background: 'var(--card-bg-alt)' }}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-card-heading" style={{ color: 'var(--text-primary)' }}>
                  {project.title}
                </h3>
                <p className="text-small mt-2 flex-1" style={{ color: 'var(--text-secondary)' }}>
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span key={tech} className="badge">{tech}</span>
                  ))}
                </div>

                <div className="mt-5 flex gap-3">
                  <a href={project.live} target="_blank" rel="noreferrer" className="btn-primary text-xs px-4 py-2">
                    Live Demo ↗
                  </a>
                  <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost text-xs px-4 py-2">
                    GitHub ↗
                  </a>
                </div>
              </div>
            </MotionArticle>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

export default Projects;
