import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';

const MotionDiv = motion.div;

function Home() {
  return (
    <AnimatedSection className="min-h-[78vh] grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] py-8 lg:py-12">

      {/* ── Text column ── */}
      <MotionDiv
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-eyebrow" style={{ color: 'var(--accent)' }}>Software Developer</p>

        <h1 className="text-hero mt-3" style={{ color: 'var(--text-primary)' }}>
          Hi, I'm{' '}
          <span style={{ color: 'var(--accent)' }}>Krushna Fargade</span>
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-section-heading font-medium" style={{ color: 'var(--text-primary)' }}>
            Full-Stack Developer
          </span>
          <span style={{ color: 'var(--border)' }}>·</span>
          <span className="text-section-heading font-medium" style={{ color: 'var(--text-secondary)' }}>
            Computer Engineering Student
          </span>
        </div>

        <p className="text-body mt-5 max-w-xl" style={{ color: 'var(--text-secondary)' }}>
          Final-year Computer Engineering student with hands-on experience in full-stack development,
          building responsive web applications, secure backend systems, and AI-powered solutions
          using modern technologies.
        </p>

        {/* ── Action buttons ── */}
        <div className="mt-7 flex flex-wrap gap-3">
          <Link to="/projects" className="btn-primary">View Projects</Link>
          <a href="/RESUME-KRUSHNA.pdf" className="btn-secondary" download>Download Resume</a>
          <a href="https://github.com/Krushna-fargade3434" target="_blank" rel="noreferrer" className="btn-ghost">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/krushna-fargade3434" target="_blank" rel="noreferrer" className="btn-ghost">LinkedIn ↗</a>
        </div>

        {/* ── Status chips ── */}
        <div className="mt-6 flex flex-wrap gap-2">
          <span className="badge">📍 Pune, India</span>
          <span className="badge">Open to Internships</span>
          <span className="badge">Available for Full-Time Roles</span>
        </div>
      </MotionDiv>

      {/* ── Photo column ── */}
      <MotionDiv
        initial={{ opacity: 0, x: 16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="flex justify-center lg:justify-end"
      >
        <img
          src="/self-img.png"
          alt="Krushna Fargade"
          className="hero-image h-64 w-64 rounded-2xl object-cover sm:h-72 sm:w-72 lg:h-88 lg:w-88"
          loading="eager"
        />
      </MotionDiv>

    </AnimatedSection>
  );
}

export default Home;
