import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import ExperienceCard from '../components/ExperienceCard';
import SEOHead from '../components/SEOHead';
import { experience, pageSEO } from '../data/portfolio';

const professional = experience.filter((e) => e.type === 'professional');
const leadership   = experience.filter((e) => e.type === 'leadership');

function Experience() {
  return (
    <>
      <SEOHead title={pageSEO.experience.title} description={pageSEO.experience.description} />
      <AnimatedSection className="py-6">
      <div className="mx-auto max-w-3xl">

        <SectionHeading
          eyebrow="Experience"
          title="Experience"
          description="Professional internship and leadership roles that have shaped my technical and collaborative abilities."
        />

        {/* Professional */}
        <section className="mt-10">
          <h2
            className="text-small font-semibold uppercase mb-4"
            style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}
          >
            Professional
          </h2>
          <div className="flex flex-col gap-4">
            {professional.map((item, i) => (
              <ExperienceCard key={i} item={item} />
            ))}
          </div>
        </section>

        {/* Leadership */}
        <section className="mt-10">
          <h2
            className="text-small font-semibold uppercase mb-4"
            style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}
          >
            Leadership
          </h2>
          <div className="flex flex-col gap-4">
            {leadership.map((item, i) => (
              <ExperienceCard key={i} item={item} />
            ))}
          </div>
        </section>

        {/* Asset note */}
        <p
          className="mt-10 text-small rounded-lg border px-4 py-3"
          style={{ color: 'var(--text-secondary)', borderColor: 'var(--border)', background: 'var(--card-bg-alt)' }}
        >
          📄 <strong>Note:</strong> An internship completion certificate from Anvistar ITS Pvt. Ltd. is available upon request. A public link will be added once approved for display.
        </p>

      </div>
    </AnimatedSection>
    </>
  );
}

export default Experience;
