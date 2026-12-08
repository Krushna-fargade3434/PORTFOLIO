import { meta } from '../data/portfolio';

const links = [
  { label: 'GitHub',   href: meta.github },
  { label: 'LinkedIn', href: meta.linkedin },
  { label: 'LeetCode', href: meta.leetcode },
  { label: 'Email',    href: `mailto:${meta.email}` },
];

function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">

        <div className="text-center sm:text-left">
          <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
            {meta.name}
          </p>
          <p className="text-small" style={{ color: 'var(--text-secondary)' }}>
            {meta.role}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              className="footer-link"
            >
              {link.label}
            </a>
          ))}
        </div>

        <p className="text-small text-center sm:text-right" style={{ color: 'var(--text-secondary)' }}>
          © {new Date().getFullYear()} {meta.name}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
