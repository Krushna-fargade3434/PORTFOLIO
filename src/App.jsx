import './App.css';
import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/navbar';
import Footer from './components/footer';

// Lazy-load all pages for route-based code splitting
const Home         = lazy(() => import('./pages/home'));
const About        = lazy(() => import('./pages/about'));
const Experience   = lazy(() => import('./pages/experience'));
const Skills       = lazy(() => import('./pages/skills'));
const Projects     = lazy(() => import('./pages/projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Contact      = lazy(() => import('./pages/contact'));
const NotFound     = lazy(() => import('./pages/NotFound'));

function PageLoader() {
  return (
    <div
      className="flex items-center justify-center min-h-[40vh]"
      role="status"
      aria-label="Loading page"
    >
      <div
        style={{
          width: 32, height: 32,
          border: '3px solid var(--border)',
          borderTopColor: 'var(--accent)',
          borderRadius: '50%',
          animation: 'spin 0.7s linear infinite',
        }}
      />
    </div>
  );
}

function App() {
  // Scroll-based nav border
  useEffect(() => {
    const onScroll = () => document.body.classList.toggle('scrolled', window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // System theme detection on first visit
  useEffect(() => {
    if (!localStorage.getItem('theme')) {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const theme = prefersDark ? 'dark' : 'light';
      localStorage.setItem('theme', theme);
      document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : '');
    }
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: 'var(--bg-page)', color: 'var(--text-primary)' }}
    >
      {/* Skip to main content — accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 btn-primary z-[200]"
        style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
      >
        Skip to main content
      </a>

      <Navbar />

      <main
        id="main-content"
        className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-14"
        tabIndex={-1}
      >
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/"               element={<Navigate to="/home" replace />} />
            <Route path="/home"           element={<Home />} />
            <Route path="/about"          element={<About />} />
            <Route path="/experience"     element={<Experience />} />
            <Route path="/skills"         element={<Skills />} />
            <Route path="/projects"       element={<Projects />} />
            <Route path="/projects/:id"   element={<ProjectDetail />} />
            <Route path="/contact"        element={<Contact />} />
            <Route path="*"              element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default App;
