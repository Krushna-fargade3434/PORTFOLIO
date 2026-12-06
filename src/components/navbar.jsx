import { NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Navbar() {
    const [open, setOpen] = useState(false);
    const [dark, setDark] = useState(() => {
        return localStorage.getItem('theme') === 'dark';
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', dark ? 'dark' : '');
        localStorage.setItem('theme', dark ? 'dark' : 'light');
    }, [dark]);

    return (
        <nav className="site-nav fixed w-full top-0 z-50" role="navigation" aria-label="Main navigation">
            <div className="nav-content max-w-6xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
                <NavLink to="/home" className="flex items-center gap-3" aria-label="Homepage">
                    <img src="/portfolio-logo.png" alt="Krushna Fargade logo" className="h-10 w-10 rounded-full object-cover ring-2 ring-[color:var(--accent)]/25" />
                    <div className="leading-tight">
                        <p className="font-semibold text-[color:var(--text-primary)] tracking-wide">KRUSHNA</p>
                        <p className="text-xs uppercase tracking-[0.25em] text-[color:var(--text-secondary)]">Portfolio</p>
                    </div>
                </NavLink>

                <div className="flex items-center gap-2 md:hidden">
                    <button
                        onClick={() => setDark(!dark)}
                        aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
                        className="rounded-full border border-[color:var(--border)] bg-[color:var(--card-bg)] p-2 text-[color:var(--text-primary)]"
                    >
                        {dark ? '☀️' : '🌙'}
                    </button>
                    <button className="rounded-full border border-[color:var(--border)] bg-[color:var(--card-bg)] p-2 text-[color:var(--text-primary)]" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open} aria-controls="primary-navigation">
                        {open ? '✕' : '☰'}
                    </button>
                </div>

                <div id="primary-navigation" className={`${open ? 'flex' : 'hidden'} md:flex nav-links gap-6 md:gap-8`}>
                    <NavLink to="/home" onClick={() => setOpen(false)} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>
                    <NavLink to="/about" onClick={() => setOpen(false)} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>About</NavLink>
                    <NavLink to="/skills" onClick={() => setOpen(false)} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>Skills</NavLink>
                    <NavLink to="/projects" onClick={() => setOpen(false)} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>Projects</NavLink>
                    <NavLink to="/contact" onClick={() => setOpen(false)} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>Contact</NavLink>
                    {open && (
                        <a href="/RESUME-KRUSHNA.pdf" className="btn-primary self-start" download onClick={() => setOpen(false)}>
                            Resume
                        </a>
                    )}
                </div>

                <div className="hidden md:flex items-center gap-3">
                    <button
                        onClick={() => setDark(!dark)}
                        aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
                        className="rounded-full border border-[color:var(--border)] bg-[color:var(--card-bg)] p-2 text-[color:var(--text-primary)] transition hover:border-[color:var(--accent)]"
                    >
                        {dark ? '☀️' : '🌙'}
                    </button>
                    <a href="/RESUME-KRUSHNA.pdf" className="btn-primary" download>
                        Resume
                    </a>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;