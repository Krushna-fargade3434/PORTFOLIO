function Footer() {
  const links = [
    { label: 'GitHub',   href: 'https://github.com/Krushna-fargade3434' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/krushna-fargade3434' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/KrushnaFargade/' },
    { label: 'Email',    href: 'mailto:fargaderadhakrushna2004@gmail.com' },
  ];

  return (
    <footer
      className="mt-auto"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Left — name + role */}
        <div className="text-center sm:text-left">
          <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
            Krushna Fargade
          </p>
          <p className="text-small" style={{ color: 'var(--text-secondary)' }}>
            Full-Stack Developer
          </p>
        </div>

        {/* Centre — links */}
        <div className="flex flex-wrap items-center justify-center gap-3">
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

        {/* Right — copyright */}
        <p className="text-small text-center sm:text-right" style={{ color: 'var(--text-secondary)' }}>
          © {new Date().getFullYear()} Krushna Fargade
        </p>

      </div>
    </footer>
  );
}

export default Footer;
