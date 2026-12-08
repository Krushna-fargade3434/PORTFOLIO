import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';

function NotFound() {
  return (
    <>
      <SEOHead title="Page Not Found — Krushna Fargade" description="The page you're looking for doesn't exist." />
      <div
        className="min-h-[65vh] flex flex-col items-center justify-center text-center px-4 gap-6"
        role="main"
        aria-labelledby="not-found-heading"
      >
        <p style={{ fontSize: '4rem', lineHeight: 1 }} aria-hidden="true">404</p>
        <h1 id="not-found-heading" className="text-page-heading" style={{ color: 'var(--text-primary)' }}>
          Page not found
        </h1>
        <p className="text-body max-w-md" style={{ color: 'var(--text-secondary)' }}>
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link to="/home" className="btn-primary">Return Home</Link>
          <Link to="/projects" className="btn-secondary">View Projects</Link>
        </div>
      </div>
    </>
  );
}

export default NotFound;
