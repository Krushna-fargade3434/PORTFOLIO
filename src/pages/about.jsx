import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import EducationCard from '../components/EducationCard';
import CertCard from '../components/CertCard';
import SEOHead from '../components/SEOHead';
import { education, certifications, achievements, pageSEO } from '../data/portfolio';

const interests = [
  { icon: '🌐', label: 'Full-Stack Web Development' },
  { icon: '🤖', label: 'AI & LLM Integration' },
  { icon: '🗄️', label: 'Database Design & Optimization' },
  { icon: '🛠️', label: 'Software Architecture' },
  { icon: '☁️', label: 'Cloud & Deployment' },
];

function About() {
  return (
    <>
      <SEOHead title={pageSEO.about.title} description={pageSEO.about.description} />
      <AnimatedSection className="py-6">
      <div className="mx-auto max-w-5xl flex flex-col gap-12">

        {/* ── Introduction ── */}
        <section>
          <SectionHeading
            eyebrow="About"
            title="About Me"
            description={`I'm a final-year Computer Engineering student with a CGPA of 8.72/10 and a strong interest in full-stack software development. I enjoy building end-to-end web applications that combine responsive interfaces, secure backend systems, efficient database management, and modern technologies.\n\nHaving completed a six-month web development internship at Anvistar ITS Pvt. Ltd., I am focused on applying my technical knowledge to real-world engineering challenges and continuously improving my software development skills.`}
          />
        </section>

        {/* ── Education ── */}
        <section>
          <h2 className="text-card-heading mb-5 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            🎓 Education
          </h2>
          <div className="flex flex-col gap-3">
            {education.map((edu, i) => (
              <EducationCard key={i} edu={edu} isLatest={i === 0} />
            ))}
          </div>
        </section>

        {/* ── Interests ── */}
        <section>
          <h2 className="text-card-heading mb-5 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            💡 Development Interests
          </h2>
          <div className="flex flex-wrap gap-2">
            {interests.map(({ icon, label }) => (
              <span
                key={label}
                className="badge flex items-center gap-1.5"
                style={{ padding: '0.45rem 0.85rem', fontSize: '0.8125rem' }}
              >
                <span>{icon}</span>
                <span>{label}</span>
              </span>
            ))}
          </div>
        </section>

        {/* ── Leadership + Achievements (side by side on larger screens) ── */}
        <div className="grid gap-6 lg:grid-cols-2">

          {/* Leadership */}
          <section>
            <h2 className="text-card-heading mb-5 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              🏅 Leadership
            </h2>
            <div className="card p-5">
              <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                Core Team — Tech & Development Co-Lead
              </p>
              <p className="text-small mt-0.5 font-medium" style={{ color: 'var(--accent)' }}>
                AWS SBG, VPKBIET
              </p>
              <p className="text-small mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                August 2026 – Present · Baramati
              </p>
            </div>
          </section>

          {/* Achievements */}
          <section>
            <h2 className="text-card-heading mb-5 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              🏆 Achievements
            </h2>
            {achievements.map((a) => (
              <div key={a.title} className="card p-5">
                <div className="flex items-start gap-3">
                  <span style={{ fontSize: '1.4rem' }}>{a.icon}</span>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                      {a.title}
                    </p>
                    <p className="text-small mt-1" style={{ color: 'var(--text-secondary)' }}>
                      {a.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </section>
        </div>

        {/* ── Certifications ── */}
        <section>
          <h2 className="text-card-heading mb-5 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            📜 Certifications
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {certifications.map((cert) => (
              <CertCard key={cert.title} cert={cert} />
            ))}
          </div>
        </section>

      </div>
    </AnimatedSection>
    </>
  );
}

export default About;
