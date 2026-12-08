import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import SEOHead from '../components/SEOHead';
import { meta, highlights, projects, skillGroups, experience, pageSEO } from '../data/portfolio';

const MotionDiv = motion.div;
const featuredProjects = projects.filter((p) => p.featured);

function Home() {
  return (
    <>
      <SEOHead title={pageSEO.home.title} description={pageSEO.home.description} />
      <div className="flex flex-col gap-20 py-6">

      {/* ══ 1. Hero ══════════════════════════════════════════════════════════════ */}
      <AnimatedSection className="min-h-[72vh] grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <MotionDiv
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-eyebrow" style={{ color: 'var(--accent)' }}>Software Developer</p>

          <h1 className="text-hero mt-3" style={{ color: 'var(--text-primary)' }}>
            Hi, I'm{' '}
            <span style={{ color: 'var(--accent)' }}>{meta.name}</span>
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-section-heading font-medium" style={{ color: 'var(--text-primary)' }}>
              {meta.role}
            </span>
            <span style={{ color: 'var(--border)', fontSize: '1.2rem' }}>·</span>
            <span className="text-section-heading font-medium" style={{ color: 'var(--text-secondary)' }}>
              {meta.tagline}
            </span>
          </div>

          <p className="text-body mt-5 max-w-xl" style={{ color: 'var(--text-secondary)' }}>
            Final-year Computer Engineering student with hands-on experience in full-stack development,
            building responsive web applications, secure backend systems, and AI-powered solutions
            using modern technologies.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/projects" className="btn-primary">View Projects</Link>
            <a href={meta.resume} className="btn-secondary" download>Download Resume</a>
            <a href={meta.github} target="_blank" rel="noreferrer" className="btn-ghost">GitHub ↗</a>
            <a href={meta.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">LinkedIn ↗</a>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <span className="badge">📍 {meta.location}</span>
            <span className="badge">Open to Internships</span>
            <span className="badge">Available for Full-Time Roles</span>
          </div>
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="flex justify-center lg:justify-end"
        >
          <img
            src="/self-img.png"
            alt={meta.name}
            className="hero-image h-64 w-64 rounded-2xl object-cover sm:h-72 sm:w-72 lg:h-80 lg:w-80"
            loading="eager"
          />
        </MotionDiv>
      </AnimatedSection>

      {/* ══ 2. Highlights ════════════════════════════════════════════════════════ */}
      <AnimatedSection delay={0.05}>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {highlights.map((h) => (
            <div
              key={h.label}
              className="card text-center py-5 px-3"
            >
              <p className="font-bold" style={{ fontSize: 'clamp(1.6rem,3.5vw,2.2rem)', color: 'var(--accent)', lineHeight: 1 }}>
                {h.value}<span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{h.unit}</span>
              </p>
              <p className="text-small mt-2" style={{ color: 'var(--text-secondary)' }}>{h.label}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* ══ 3. Featured Projects ═════════════════════════════════════════════════ */}
      <AnimatedSection delay={0.05}>
        <SectionHeading
          eyebrow="Projects"
          title="Featured Projects"
          description="A selection of my strongest full-stack work."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {featuredProjects.map((p) => (
            <ProjectCard key={p.id} project={p} featured />
          ))}
        </div>
        <div className="mt-6 flex">
          <Link to="/projects" className="btn-secondary">View All Projects →</Link>
        </div>
      </AnimatedSection>

      {/* ══ 4. Experience Preview ════════════════════════════════════════════════ */}
      <AnimatedSection delay={0.05}>
        <SectionHeading
          eyebrow="Experience"
          title="Professional Experience"
        />
        <div className="mt-6 card p-5">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <p className="text-card-heading" style={{ color: 'var(--text-primary)' }}>
                {experience[0].title}
              </p>
              <p className="text-small mt-0.5 font-medium" style={{ color: 'var(--accent)' }}>
                {experience[0].org}
              </p>
            </div>
            <span className="badge" style={{ color: 'var(--text-secondary)' }}>
              {experience[0].status}
            </span>
          </div>
          <p className="text-small mt-2" style={{ color: 'var(--text-secondary)' }}>
            📍 {experience[0].location} &nbsp;·&nbsp; 🗓 {experience[0].duration}
          </p>
        </div>
        <div className="mt-4">
          <Link to="/experience" className="btn-secondary">View Full Experience →</Link>
        </div>
      </AnimatedSection>

      {/* ══ 5. Skills Preview ════════════════════════════════════════════════════ */}
      <AnimatedSection delay={0.05}>
        <SectionHeading
          eyebrow="Skills"
          title="Technical Skills"
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.slice(0, 3).map((group) => (
            <div key={group.title} className="card p-4">
              <div className="flex items-center gap-2 mb-3">
                <span>{group.icon}</span>
                <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{group.title}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span key={item} className="badge">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <Link to="/skills" className="btn-secondary">View All Skills →</Link>
        </div>
      </AnimatedSection>

      {/* ══ 6. Contact CTA ═══════════════════════════════════════════════════════ */}
      <AnimatedSection delay={0.05}>
        <div
          className="rounded-2xl border p-8 sm:p-10 text-center"
          style={{ borderColor: 'var(--border)', background: 'var(--card-bg)' }}
        >
          <p className="text-eyebrow mb-3" style={{ color: 'var(--accent)' }}>Contact</p>
          <h2 className="text-section-heading" style={{ color: 'var(--text-primary)' }}>
            Open to opportunities
          </h2>
          <p className="text-body mt-3 mx-auto max-w-lg" style={{ color: 'var(--text-secondary)' }}>
            I'm available for entry-level software engineering roles, full-stack development opportunities,
            and meaningful technical collaborations.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${meta.email}`} className="btn-primary">Get in Touch ✉</a>
            <Link to="/contact" className="btn-secondary">Contact Page →</Link>
          </div>
        </div>
      </AnimatedSection>

    </div>
    </>
  );
}

export default Home;
