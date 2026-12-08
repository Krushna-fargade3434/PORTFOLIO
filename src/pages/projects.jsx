import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/portfolio';

const featured   = projects.filter((p) => p.featured);
const additional = projects.filter((p) => !p.featured);

function Projects() {
  return (
    <AnimatedSection className="py-6">
      <div className="mx-auto max-w-6xl flex flex-col gap-14">

        {/* Featured */}
        <section>
          <SectionHeading
            eyebrow="Projects"
            title="Featured Projects"
            description="Full-stack applications that demonstrate end-to-end engineering capabilities."
          />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.id} project={p} featured />
            ))}
          </div>
        </section>

        {/* Additional */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-card-heading" style={{ color: 'var(--text-primary)' }}>
              Additional Projects
            </h2>
            <span className="badge">Learning & Exploration</span>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {additional.map((p) => (
              <ProjectCard key={p.id} project={p} featured={false} />
            ))}
          </div>
        </section>

        {/* Screenshot note */}
        <p
          className="text-small rounded-lg border px-4 py-3"
          style={{ color: 'var(--text-secondary)', borderColor: 'var(--border)', background: 'var(--card-bg-alt)' }}
        >
          📸 <strong>Asset note:</strong> Project images currently use placeholder photography from Unsplash.
          Replace with actual screenshots at <code>public/screenshots/[id].png</code> and update the <code>image</code> field in <code>src/data/portfolio.js</code>.
        </p>
      </div>
    </AnimatedSection>
  );
}

export default Projects;
