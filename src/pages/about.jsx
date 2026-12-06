import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';

const certifications = [
  { title: 'Full Stack Web Development', provider: 'Apna College', href: 'https://www.apnacollege.in/certificate_v2/68d3fa0826af06db09016814/user/68a5c12cb5cb699ad508be85' },
  { title: 'Full Stack Bootcamp', provider: 'Dr. Angela Yu', href: 'https://www.udemy.com/certificate/UC-6b736f70-f43f-46fa-beb5-5a68344525fa/' },
  { title: 'Database Management Systems', provider: 'NPTEL', href: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS18S63950020001349148' },
  { title: 'Business Intelligence & Analytics', provider: 'NPTEL', href: 'https://nptel.ac.in/noc/Ecertificate/?q=NPTEL26CS64S15010018704786782' },
  { title: 'Programming in Java', provider: 'NPTEL', href: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL24CS105S56870017604220527' },
  { title: 'Python for Data Science', provider: 'NPTEL', href: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS104S43180052609139767' },
];

const achievements = [
  { title: 'Chess Winner', detail: 'Kurukshetra Chess Competition — College Level, 2025', icon: '♟️' },
  { title: 'Internship', detail: 'Hands-on experience building full-stack web products and shipping user-facing features.', icon: '💼' },
];

function About() {
  return (
    <AnimatedSection className="py-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="About"
          title="A builder with strong product intuition"
          description="I’m a final-year Computer Engineering student passionate about Full Stack Development, AI, scalable software architecture, and solving real-world problems. I enjoy building responsive applications using React, Node.js, MongoDB, and modern web technologies."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[1.75rem] border border-[color:var(--border)] bg-[color:var(--card-bg)]/80 p-7 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-[color:var(--accent)]/10 p-2 text-xl">🎓</div>
              <h3 className="text-xl font-semibold text-[color:var(--text-primary)]">Education</h3>
            </div>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-page)]/70 p-4">
                <p className="font-semibold text-[color:var(--text-primary)]">B.Tech Computer Engineering (Pursuing) • 2023–2026</p>
                <p className="mt-1 text-sm text-[color:var(--text-secondary)]">VBKBIET, Baramati — CGPA: 8.72/10</p>
              </div>
              <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-page)]/70 p-4">
                <p className="font-semibold text-[color:var(--text-primary)]">HSC • 2023</p>
                <p className="mt-1 text-sm text-[color:var(--text-secondary)]">Vidyadham Junior College, Shirur — 74.17%</p>
              </div>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-[color:var(--border)] bg-[color:var(--card-bg)]/80 p-7 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-[color:var(--accent)]/10 p-2 text-xl">✨</div>
              <h3 className="text-xl font-semibold text-[color:var(--text-primary)]">Quick Facts</h3>
            </div>
            <div className="mt-6 space-y-3 text-sm text-[color:var(--text-secondary)]">
              <div className="flex items-center gap-3 rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-page)]/70 p-3"><span>📍</span><span>Based in Pune, India</span></div>
              <div className="flex items-center gap-3 rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-page)]/70 p-3"><span>💡</span><span>Interested in web apps, AI, and scalable systems</span></div>
              <div className="flex items-center gap-3 rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-page)]/70 p-3"><span>🚀</span><span>Available for internships and full-time roles</span></div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h3 className="text-xl font-semibold text-[color:var(--text-primary)]">Certifications</h3>
            <div className="mt-5 grid gap-3">
              {certifications.map((item) => (
                <a key={item.title} href={item.href} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-2xl border border-[color:var(--border)] bg-[color:var(--card-bg)]/80 p-4 transition hover:-translate-y-1 hover:border-[color:var(--accent)] hover:shadow-[0_16px_32px_rgba(15,23,42,0.08)]">
                  <div>
                    <p className="font-medium text-[color:var(--text-primary)]">{item.title}</p>
                    <p className="mt-1 text-sm text-[color:var(--text-secondary)]">{item.provider}</p>
                  </div>
                  <span className="rounded-full border border-[color:var(--border)] bg-[color:var(--bg-page)] px-3 py-1 text-sm text-[color:var(--accent)]">View Certificate ↗</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-[color:var(--text-primary)]">Achievements</h3>
            <div className="mt-5 grid gap-3">
              {achievements.map((item) => (
                <div key={item.title} className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--card-bg)]/80 p-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <p className="font-semibold text-[color:var(--text-primary)]">{item.title}</p>
                      <p className="mt-1 text-sm text-[color:var(--text-secondary)]">{item.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

export default About;