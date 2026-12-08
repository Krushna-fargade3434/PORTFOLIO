import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import { meta } from '../data/portfolio';

const contactWays = [
  { title: 'Email',    value: meta.email,                             href: `mailto:${meta.email}`,   icon: '✉️', external: false },
  { title: 'LinkedIn', value: 'linkedin.com/in/krushna-fargade3434',  href: meta.linkedin,             icon: '🔗', external: true  },
  { title: 'GitHub',   value: 'github.com/Krushna-fargade3434',       href: meta.github,               icon: '🐙', external: true  },
  { title: 'LeetCode', value: 'leetcode.com/u/KrushnaFargade',        href: meta.leetcode,             icon: '💻', external: true  },
];

function Contact() {
  return (
    <AnimatedSection className="py-6">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Contact"
          title="Get in Touch"
          description="I'm open to entry-level software engineering roles, full-stack development opportunities, and meaningful technical collaborations. Feel free to reach out to discuss opportunities, projects, or ideas."
          align="center"
        />

        {/* CTA email button */}
        <div className="mt-8 text-center">
          <a href={`mailto:${meta.email}`} className="btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '0.9375rem' }}>
            Send me an email ✉
          </a>
        </div>

        {/* Contact channels */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {contactWays.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              className="card flex items-center gap-4 p-5"
            >
              <span
                className="shrink-0 rounded-lg p-2.5 text-lg"
                style={{ background: 'var(--card-bg-alt)' }}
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

        {/* Contact form note */}
        <p
          className="mt-8 text-small text-center rounded-lg border px-4 py-3"
          style={{ color: 'var(--text-secondary)', borderColor: 'var(--border)', background: 'var(--card-bg-alt)' }}
        >
          📋 A fully functional contact form will be available in the next update.
        </p>
      </div>
    </AnimatedSection>
  );
}

export default Contact;
