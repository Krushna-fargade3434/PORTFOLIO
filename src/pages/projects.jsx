import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import SEOHead from '../components/SEOHead';
import { projects, projectFilters, pageSEO } from '../data/portfolio';

function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    let list = activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.filterTags?.includes(activeFilter));

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.tech.some((t) => t.toLowerCase().includes(q)) ||
          p.category.toLowerCase().includes(q),
      );
    }
    return list;
  }, [activeFilter, query]);

  const featured   = filtered.filter((p) => p.featured);
  const additional = filtered.filter((p) => !p.featured);

  return (
    <>
      <SEOHead title={pageSEO.projects.title} description={pageSEO.projects.description} />
      <AnimatedSection className="py-6">
        <div className="mx-auto max-w-6xl flex flex-col gap-10">

          <SectionHeading
            eyebrow="Projects"
            title="Projects"
            description="Full-stack applications, learning projects, and explorations built with modern technologies."
          />

          {/* ── Filter bar ── */}
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            {/* Category filters */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
              {projectFilters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  aria-pressed={activeFilter === f.id}
                  className="text-small font-medium px-3 py-1.5 rounded-lg border transition"
                  style={{
                    borderColor: activeFilter === f.id ? 'var(--accent)' : 'var(--border)',
                    background:  activeFilter === f.id ? 'var(--accent)' : 'var(--bg-page)',
                    color:       activeFilter === f.id ? '#fff'           : 'var(--text-secondary)',
                    cursor: 'pointer',
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title or tech…"
              aria-label="Search projects"
              className="rounded-lg border px-3 py-1.5 text-small"
              style={{
                borderColor: 'var(--border)',
                background: 'var(--bg-page)',
                color: 'var(--text-primary)',
                outline: 'none',
                minWidth: 200,
              }}
            />

            {(activeFilter !== 'all' || query) && (
              <button
                onClick={() => { setActiveFilter('all'); setQuery(''); }}
                className="text-small font-medium"
                style={{ color: 'var(--accent)', cursor: 'pointer', background: 'none', border: 'none' }}
                aria-label="Reset filters"
              >
                Reset ✕
              </button>
            )}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="text-center py-16" role="status" aria-live="polite">
              <p style={{ fontSize: '2rem' }}>🔍</p>
              <p className="text-card-heading mt-3" style={{ color: 'var(--text-primary)' }}>No projects found</p>
              <p className="text-small mt-2" style={{ color: 'var(--text-secondary)' }}>
                Try a different filter or search term.
              </p>
              <button
                onClick={() => { setActiveFilter('all'); setQuery(''); }}
                className="btn-secondary mt-4"
              >
                Show all projects
              </button>
            </div>
          )}

          {/* Featured */}
          {featured.length > 0 && (
            <section aria-label="Featured projects">
              <h2 className="text-card-heading mb-5" style={{ color: 'var(--text-primary)' }}>
                Featured Projects
              </h2>
              <div className="grid gap-5 md:grid-cols-3">
                {featured.map((p) => (
                  <div key={p.id} className="flex flex-col gap-2">
                    <ProjectCard project={p} featured />
                    {p.caseStudy && (
                      <Link
                        to={`/projects/${p.id}`}
                        className="btn-secondary w-full justify-center text-xs"
                        style={{ padding: '0.45rem 1rem' }}
                      >
                        View Case Study →
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Additional */}
          {additional.length > 0 && (
            <section aria-label="Additional projects">
              <div className="flex items-center gap-3 mb-5">
                <h2 className="text-card-heading" style={{ color: 'var(--text-primary)' }}>
                  Additional Projects
                </h2>
                <span className="badge">Learning & Exploration</span>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {additional.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            </section>
          )}

          {/* Screenshot note */}
          <p
            className="text-small rounded-lg border px-4 py-3"
            style={{ color: 'var(--text-secondary)', borderColor: 'var(--border)', background: 'var(--card-bg-alt)' }}
          >
            📸 <strong>Asset note:</strong> Project images use Unsplash placeholders.
            Replace with actual screenshots at <code>public/screenshots/[id].png</code> and update the <code>image</code> field in <code>src/data/portfolio.js</code>.
          </p>
        </div>
      </AnimatedSection>
    </>
  );
}

export default Projects;
