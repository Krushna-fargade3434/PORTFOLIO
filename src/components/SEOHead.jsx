import { useEffect } from 'react';
import { meta } from '../data/portfolio';

/**
 * SEOHead — sets document.title and updates meta tags per page.
 * Works with client-side rendering without requiring react-helmet.
 */
function SEOHead({ title, description }) {
  useEffect(() => {
    if (title) document.title = title;

    const setMeta = (name, content, attr = 'name') => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    if (description) {
      setMeta('description', description);
      setMeta('og:description', description, 'property');
      setMeta('twitter:description', description, 'name');
    }
    if (title) {
      setMeta('og:title', title, 'property');
      setMeta('twitter:title', title, 'name');
    }
    setMeta('og:site_name', meta.name, 'property');
  }, [title, description]);

  return null;
}

export default SEOHead;
