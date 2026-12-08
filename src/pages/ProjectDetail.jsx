import { useParams, Link, Navigate } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';
import ArchDiagram from '../components/ArchDiagram';
import SEOHead from '../components/SEOHead';
import { projects } from '../data/portfolio';

function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) return <Navigate to="/projects" replace />;
  if (!project.caseStudy) return <Navigate to="/projects" replace />;

  const cs = project.caseStudy;
  const related = projects.filter((p) => p.id !== id && p.featured).slice(0, 2);

  return (
    <>
      <SEOHead
        title={`${project.title} — Krushna Fargade`}
        description={cs.tagline}
      />

      <AnimatedSection className="py-6">
        <div className="mx-auto max-w-4xl flex flex-col gap-10">

          {/* Back nav */}
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-small font-medium transition"
            style={{ color: 'var(--text-secondary)' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
            aria-label="Back to all projects"
          >
            ← Back to Projects
          </Link>

          {/* Header */}
          <header>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-eyebrow mb-2" style={{ color: 'var(--accent)' }}>
                  {project.category}
                </p>
                <h1 className="text-page-heading" style={{ color: 'var(--text-primary)' }}>
                  {project.title}
                </h1>
                <p className="text-body mt-3 max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
                  {cs.tagline}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className="btn-primary">
                    Live Demo ↗
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost">
                    GitHub ↗
                  </a>
                )}
              </div>
            </div>
          </header>

          {/* Hero image */}
          <div
            className="rounded-2xl overflow-hidden border"
            style={{ borderColor: 'var(--border)', background: 'var(--card-bg-alt)', aspectRatio: '16/9' }}
          >
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              className="w-full h-full object-cover"
              loading="eager"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>
          {cs.screenshotNote && (
            <p className="text-small rounded-lg border px-4 py-3 -mt-6"
              style={{ color: 'var(--text-secondary)', borderColor: 'var(--border)', background: 'var(--card-bg-alt)' }}>
              📸 {cs.screenshotNote}
            </p>
          )}

          {/* Problem + Solution */}
          <div className="grid gap-6 md:grid-cols-2">
            <section className="card p-6 flex flex-col gap-3">
              <h2 className="text-card-heading flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                🎯 Problem Statement
              </h2>
              <p className="text-body" style={{ color: 'var(--text-secondary)' }}>{cs.problem}</p>
            </section>
            <section className="card p-6 flex flex-col gap-3">
              <h2 className="text-card-heading flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                💡 Solution
              </h2>
              <p className="text-body" style={{ color: 'var(--text-secondary)' }}>{cs.solution}</p>
            </section>
          </div>

          {/* Key Features */}
          {cs.features?.length > 0 && (
            <section>
              <h2 className="text-card-heading mb-4" style={{ color: 'var(--text-primary)' }}>
                ✦ Key Features
              </h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {cs.features.map((f) => (
                  <li
                    key={f}
                    className="flex gap-2 text-small rounded-lg border px-4 py-3"
                    style={{ borderColor: 'var(--border)', background: 'var(--card-bg)', color: 'var(--text-secondary)' }}
                  >
                    <span style={{ color: 'var(--accent)', flexShrink: 0 }}>✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Tech Stack */}
          {cs.techDetails?.length > 0 && (
            <section>
              <h2 className="text-card-heading mb-4" style={{ color: 'var(--text-primary)' }}>
                ⚙️ Technology Stack
              </h2>
              <div className="card overflow-hidden">
                {cs.techDetails.map((t, i) => (
                  <div
                    key={t.label}
                    className="flex gap-4 px-5 py-3 text-small"
                    style={{
                      borderTop: i > 0 ? '1px solid var(--border)' : 'none',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span className="font-semibold shrink-0 w-24" style={{ color: 'var(--text-primary)' }}>
                      {t.label}
                    </span>
                    <span>{t.value}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Tech badges */}
          <section>
            <h2 className="text-card-heading mb-3" style={{ color: 'var(--text-primary)' }}>
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="badge" style={{ padding: '0.4rem 0.9rem', fontSize: '0.8125rem' }}>{t}</span>
              ))}
            </div>
          </section>

          {/* Architecture */}
          {cs.architecture && (
            <section>
              <h2 className="text-card-heading mb-4" style={{ color: 'var(--text-primary)' }}>
                🏗 Application Architecture
              </h2>
              <ArchDiagram variant={cs.architecture} />
              <p className="text-small mt-2" style={{ color: 'var(--text-secondary)' }}>
                Conceptual architecture based on the implemented stack. Verify against the repository for exact topology.
              </p>
            </section>
          )}

          {/* Security */}
          {cs.security?.length > 0 && (
            <section>
              <h2 className="text-card-heading mb-4" style={{ color: 'var(--text-primary)' }}>
                🔒 Security Considerations
              </h2>
              <ul className="flex flex-col gap-2">
                {cs.security.map((s) => (
                  <li
                    key={s}
                    className="flex gap-2 text-small rounded-lg border px-4 py-3"
                    style={{ borderColor: 'var(--border)', background: 'var(--card-bg)', color: 'var(--text-secondary)' }}
                  >
                    <span style={{ color: 'var(--accent)', flexShrink: 0 }}>🔐</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Challenges */}
          {cs.challenges?.length > 0 && (
            <section>
              <h2 className="text-card-heading mb-4" style={{ color: 'var(--text-primary)' }}>
                🧩 Technical Challenges
              </h2>
              <div className="flex flex-col gap-4">
                {cs.challenges.map((c) => (
                  <div key={c.challenge} className="card p-5">
                    <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                      {c.challenge}
                    </p>
                    <p className="text-small mt-2" style={{ color: 'var(--text-secondary)' }}>
                      {c.resolution}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Related projects */}
          {related.length > 0 && (
            <section>
              <h2 className="text-card-heading mb-4" style={{ color: 'var(--text-primary)' }}>
                Related Projects
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {related.map((r) => (
                  <Link
                    key={r.id}
                    to={`/projects/${r.id}`}
                    className="card flex gap-4 p-4 items-center"
                  >
                    <div
                      className="rounded-lg overflow-hidden shrink-0"
                      style={{ width: 72, height: 52, background: 'var(--card-bg-alt)' }}
                    >
                      <img
                        src={r.image}
                        alt={r.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{r.title}</p>
                      <p className="text-small" style={{ color: 'var(--text-secondary)' }}>{r.category}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Bottom nav */}
          <div className="flex justify-between items-center pt-4" style={{ borderTop: '1px solid var(--border)' }}>
            <Link to="/projects" className="btn-secondary">← All Projects</Link>
            <div className="flex gap-3">
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost">GitHub ↗</a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" className="btn-primary">Live Demo ↗</a>
              )}
            </div>
          </div>

        </div>
      </AnimatedSection>
    </>
  );
}

export default ProjectDetail;
