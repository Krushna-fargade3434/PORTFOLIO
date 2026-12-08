import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import SEOHead from '../components/SEOHead';
import { skillGroups, pageSEO } from '../data/portfolio';

function Skills() {
  return (
    <>
      <SEOHead title={pageSEO.skills.title} description={pageSEO.skills.description} />
      <AnimatedSection className="py-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technical Skills"
          description="A practical toolkit built through coursework, personal projects, and professional experience."
          align="center"
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="card p-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-base">{group.icon}</span>
                <h3 className="text-card-heading" style={{ color: 'var(--text-primary)' }}>
                  {group.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="badge">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-small text-center" style={{ color: 'var(--text-secondary)' }}>
          Skills are listed based on verified project usage and coursework — no proficiency percentages.
        </p>
      </div>
    </AnimatedSection>
    </>
  );
}

export default Skills;
