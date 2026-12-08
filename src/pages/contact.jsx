import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import SEOHead from '../components/SEOHead';
import { meta, pageSEO } from '../data/portfolio';

const contactWays = [
  { title: 'Email',    value: meta.email,                             href: `mailto:${meta.email}`,   icon: '✉️', external: false },
  { title: 'LinkedIn', value: 'linkedin.com/in/krushna-fargade3434',  href: meta.linkedin,             icon: '🔗', external: true  },
  { title: 'GitHub',   value: 'github.com/Krushna-fargade3434',       href: meta.github,               icon: '🐙', external: true  },
  { title: 'LeetCode', value: 'leetcode.com/u/KrushnaFargade',        href: meta.leetcode,             icon: '💻', external: true  },
];

function Contact() {
  return (
    <>
      <SEOHead title={pageSEO.contact.title} description={pageSEO.contact.description} />
      <AnimatedSection className="py-6">
        <div className="mx-auto max-w-4xl flex flex-col gap-10">

          <SectionHeading
            eyebrow="Contact"
            title="Get in Touch"
            description="I'm open to entry-level software engineering roles, full-stack development opportunities, and meaningful technical collaborations. Feel free to reach out to discuss opportunities, projects, or ideas."
            align="center"
          />

          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">

            {/* Left — direct channels */}
            <div className="flex flex-col gap-4">
              <h2 className="text-card-heading" style={{ color: 'var(--text-primary)' }}>
                Direct Channels
              </h2>
              {contactWays.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  className="card flex items-center gap-4 p-4"
                  aria-label={`${item.title}: ${item.value}`}
                >
                  <span
                    className="shrink-0 rounded-lg p-2.5 text-lg"
                    style={{ background: 'var(--card-bg-alt)' }}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                      {item.title}
                    </p>
                    <p className="text-small mt-0.5 truncate" style={{ color: 'var(--text-secondary)' }}>
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Right — contact form */}
            <div className="flex flex-col gap-4">
              <h2 className="text-card-heading" style={{ color: 'var(--text-primary)' }}>
                Send a Message
              </h2>
              <ContactForm />
            </div>
          </div>

        </div>
      </AnimatedSection>
    </>
  );
}

export default Contact;
