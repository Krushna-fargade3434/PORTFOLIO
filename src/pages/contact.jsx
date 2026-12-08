import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';

const contactWays = [
  { title: 'Email',    value: 'fargaderadhakrushna2004@gmail.com', href: 'mailto:fargaderadhakrushna2004@gmail.com', icon: '✉️' },
  { title: 'Phone',    value: '+91 77967 76096',                   href: 'tel:+917796776096',                        icon: '📞' },
  { title: 'GitHub',   value: 'github.com/Krushna-fargade3434',    href: 'https://github.com/Krushna-fargade3434',   icon: '🐙' },
  { title: 'LinkedIn', value: 'linkedin.com/in/krushna-fargade3434', href: 'https://www.linkedin.com/in/krushna-fargade3434', icon: '🔗' },
];

function Contact() {
  return (
    <AnimatedSection className="py-6">
      <div className="mx-auto max-w-4xl text-center">
        <SectionHeading
          eyebrow="Contact"
          title="Get in Touch"
          description="Open to new opportunities, collaborations, and engineering conversations. Feel free to reach out."
          align="center"
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {contactWays.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
              className="card flex items-center gap-4 p-5 text-left"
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
                <p
                  className="text-small mt-0.5 truncate"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {item.value}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

export default Contact;
