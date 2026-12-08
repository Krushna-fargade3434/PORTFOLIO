import { NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { meta } from '../data/portfolio';

const navItems = [
  { to: '/home',       label: 'Home' },
  { to: '/about',      label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/skills',     label: 'Skills' },
  { to: '/projects',   label: 'Projects' },
  { to: '/contact',    label: 'Contact' },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : '');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <nav className="site-nav fixed w-full top-0 z-50" role="navigation" aria-label="Main navigation">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">

        {/* Logo */}
        <NavLink to="/home" className="flex items-center gap-2.5 shrink-0" aria-label="Homepage">
          <img
            src="/portfolio-logo.png"
            alt="Krushna Fargade logo"
            className="h-9 w-9 rounded-full object-cover"
            style={{ border: '2px solid var(--border)' }}
          />
          <div className="leading-tight hidden sm:block">
            <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)', letterSpacing: '0.03em' }}>KRUSHNA</p>
            <p className="text-xs uppercase" style={{ color: 'var(--text-secondary)', letterSpacing: '0.2em' }}>Portfolio</p>
          </div>
        </NavLink>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* Desktop right controls */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            onClick={() => setDark(!dark)}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-lg border p-2 text-sm transition"
            style={{ borderColor: 'var(--border)', background: 'var(--card-bg-alt)', color: 'var(--text-primary)' }}
          >
            {dark ? '☀️' : '🌙'}
          </button>
          <a href={meta.resume} className="btn-primary" download style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }}>
            Resume
          </a>
        </div>

        {/* Mobile right controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setDark(!dark)}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-lg border p-2 text-sm"
            style={{ borderColor: 'var(--border)', background: 'var(--card-bg-alt)', color: 'var(--text-primary)' }}
          >
            {dark ? '☀️' : '🌙'}
          </button>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="rounded-lg border p-2 text-sm font-medium"
            style={{ borderColor: 'var(--border)', background: 'var(--card-bg-alt)', color: 'var(--text-primary)' }}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div
          id="mobile-nav"
          className="md:hidden absolute left-3 right-3 top-14 rounded-xl border p-4 flex flex-col gap-1 z-50"
          style={{ background: 'var(--card-bg)', borderColor: 'var(--border)', boxShadow: '0 12px 32px var(--shadow-md)' }}
        >
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm font-medium transition ${isActive ? 'active' : ''}`
              }
              style={({ isActive }) => ({
                color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                background: isActive ? 'var(--card-bg-alt)' : 'transparent',
              })}
            >
              {label}
            </NavLink>
          ))}
          <div className="border-t mt-1 pt-3" style={{ borderColor: 'var(--border)' }}>
            <a
              href={meta.resume}
              download
              onClick={() => setOpen(false)}
              className="btn-primary w-full justify-center"
              style={{ fontSize: '0.8125rem' }}
            >
              Download Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
