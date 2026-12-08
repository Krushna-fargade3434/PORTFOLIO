import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';

const certifications = [
  { title: 'Full Stack Web Development',       provider: 'Apna College',    href: 'https://www.apnacollege.in/certificate_v2/68d3fa0826af06db09016814/user/68a5c12cb5cb699ad508be85' },
  { title: 'Full Stack Bootcamp',               provider: 'Dr. Angela Yu',   href: 'https://www.udemy.com/certificate/UC-6b736f70-f43f-46fa-beb5-5a68344525fa/' },
  { title: 'Database Management Systems',       provider: 'NPTEL',           href: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS18S63950020001349148' },
  { title: 'Business Intelligence & Analytics', provider: 'NPTEL',           href: 'https://nptel.ac.in/noc/Ecertificate/?q=NPTEL26CS64S15010018704786782' },
  { title: 'Programming in Java',               provider: 'NPTEL',           href: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL24CS105S56870017604220527' },
  { title: 'Python for Data Science',           provider: 'NPTEL',           href: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS104S43180052609139767' },
];

function About() {
  return (
    <AnimatedSection className="py-6">
      <div className="mx-auto max-w-5xl">

        <SectionHeading
          eyebrow="About"
          title="About Me"
          description="I'm a final-year Computer Engineering student with a CGPA of 8.72/10 and a strong interest in full-stack software development. I enjoy building end-to-end web applications that combine responsive interfaces, secure backend systems, efficient database management, and modern technologies.

Having completed a six-month web development internship at Anvistar ITS Pvt. Ltd., I am focused on applying my technical knowledge to real-world engineering challenges and continuously improving my software development skills."
        />

        {/* ── Education + Quick Facts ── */}
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">

          {/* Education */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-5">
              <span style={{ color: 'var(--accent)' }}>🎓</span>
              <h3 className="text-card-heading" style={{ color: 'var(--text-primary)' }}>Education</h3>
            </div>
            <div className="space-y-3">
              <div className="rounded-lg border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg-page)' }}>
                <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                  B.Tech — Computer Engineering
                </p>
                <p className="text-small mt-1" style={{ color: 'var(--text-secondary)' }}>
                  Vidya Pratishthan's KBIET, Baramati
                </p>
                <p className="text-small" style={{ color: 'var(--text-secondary)' }}>
                  2023 – 2027 (Expected) &nbsp;·&nbsp; CGPA: 8.72/10
                </p>
              </div>
              <div className="rounded-lg border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg-page)' }}>
                <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>HSC</p>
                <p className="text-small mt-1" style={{ color: 'var(--text-secondary)' }}>
                  Vidyadham Junior College, Shirur &nbsp;·&nbsp; 2023 &nbsp;·&nbsp; 74.17%
                </p>
              </div>
            </div>
          </div>

          {/* Quick Facts */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-5">
              <span style={{ color: 'var(--accent)' }}>✦</span>
              <h3 className="text-card-heading" style={{ color: 'var(--text-primary)' }}>Quick Facts</h3>
            </div>
            <div className="space-y-2 text-small" style={{ color: 'var(--text-secondary)' }}>
              {[
                ['📍', 'Based in Pune, India'],
                ['💡', 'Interested in full-stack web apps and AI'],
                ['🚀', 'Open to internships and full-time roles'],
              ].map(([icon, text]) => (
                <div key={text} className="flex items-start gap-2 rounded-lg border px-3 py-2.5" style={{ borderColor: 'var(--border)', background: 'var(--bg-page)' }}>
                  <span>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Experience & Leadership ── */}
        <div className="mt-5 grid gap-5 lg:grid-cols-2">

          {/* Internship */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-5">
              <span style={{ color: 'var(--accent)' }}>💼</span>
              <h3 className="text-card-heading" style={{ color: 'var(--text-primary)' }}>Experience</h3>
            </div>
            <div className="rounded-lg border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg-page)' }}>
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                  Web Developer Intern
                </p>
                <span className="badge" style={{ background: 'var(--card-bg-alt)' }}>Completed</span>
              </div>
              <p className="text-small mt-1" style={{ color: 'var(--accent)' }}>
                Anvistar ITS Pvt. Ltd.
              </p>
              <p className="text-small" style={{ color: 'var(--text-secondary)' }}>
                Pune, Maharashtra
              </p>
              <p className="text-small mt-1" style={{ color: 'var(--text-secondary)' }}>
                June 2026 – November 2026 &nbsp;·&nbsp; Completed 30 Nov 2026
              </p>
            </div>
          </div>

          {/* Leadership */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-5">
              <span style={{ color: 'var(--accent)' }}>🏅</span>
              <h3 className="text-card-heading" style={{ color: 'var(--text-primary)' }}>Leadership & Achievements</h3>
            </div>
            <div className="space-y-3">
              <div className="rounded-lg border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg-page)' }}>
                <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                  Core Team — Tech & Development Co-Lead
                </p>
                <p className="text-small mt-1" style={{ color: 'var(--accent)' }}>AWS SBG, VPKBIET</p>
                <p className="text-small" style={{ color: 'var(--text-secondary)' }}>
                  August 2026 – Present
                </p>
              </div>
              <div className="rounded-lg border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg-page)' }}>
                <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                  ♟️ Winner — Kurukshetra Chess Competition
                </p>
                <p className="text-small mt-1" style={{ color: 'var(--text-secondary)' }}>
                  College Level, 2025 &nbsp;·&nbsp; Represented Computer Engineering Department
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Certifications ── */}
        <div className="mt-5">
          <h3 className="text-card-heading mb-4" style={{ color: 'var(--text-primary)' }}>Certifications</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {certifications.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="card flex items-center justify-between p-4"
              >
                <div>
                  <p className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>{item.title}</p>
                  <p className="text-small mt-0.5" style={{ color: 'var(--text-secondary)' }}>{item.provider}</p>
                </div>
                <span className="badge ml-3 shrink-0" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                  View ↗
                </span>
              </a>
            ))}
          </div>
        </div>

      </div>
    </AnimatedSection>
  );
}

export default About;
