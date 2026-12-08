# Krushna Fargade — Portfolio

Personal portfolio website built with React, Vite, Tailwind CSS v4, and Framer Motion.

**Live:** https://krushna-portfolio.vercel.app

---

## Technology Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Framework   | React 19 + Vite 8                   |
| Styling     | Tailwind CSS v4 + CSS Variables     |
| Animation   | Framer Motion                       |
| Routing     | React Router v7                     |
| Contact     | Web3Forms (serverless email)        |
| Hosting     | Vercel                              |

---

## Features

- Responsive design (320px – 1920px)
- Light and dark mode with system preference detection and localStorage persistence
- Route-based code splitting (lazy loading per page)
- Project case studies with architecture diagrams
- Project filtering and search
- Functional contact form (Web3Forms integration)
- SEO metadata, Open Graph, and structured data
- sitemap.xml and robots.txt
- Custom 404 page
- WCAG 2.2 AA accessibility improvements
- Skip-to-content navigation
- Reduced-motion support

---

## Project Structure

```
PORTFOLIO/
├── public/
│   ├── portfolio-logo.png       # Site favicon and logo
│   ├── self-img.png             # Profile photograph
│   ├── RESUME-KRUSHNA.pdf       # Downloadable resume
│   ├── screenshots/             # Project screenshots (add manually)
│   ├── sitemap.xml
│   └── robots.txt
├── src/
│   ├── data/
│   │   └── portfolio.js         # All portfolio content (single source of truth)
│   ├── components/
│   │   ├── navbar.jsx
│   │   ├── footer.jsx
│   │   ├── AnimatedSection.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ExperienceCard.jsx
│   │   ├── EducationCard.jsx
│   │   ├── CertCard.jsx
│   │   ├── ContactForm.jsx
│   │   ├── ArchDiagram.jsx
│   │   └── SEOHead.jsx
│   ├── pages/
│   │   ├── home.jsx
│   │   ├── about.jsx
│   │   ├── experience.jsx
│   │   ├── skills.jsx
│   │   ├── projects.jsx
│   │   ├── ProjectDetail.jsx
│   │   ├── contact.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx
│   ├── App.css                  # Design tokens + global styles
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── vercel.json
├── .env.example
└── package.json
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# → http://localhost:5173

# Production build
npm run build

# Preview production build locally
npm run preview
```

---

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

| Variable             | Purpose                          | Required |
|----------------------|----------------------------------|----------|
| VITE_WEB3FORMS_KEY   | Web3Forms access key for contact form | For contact form |

**Get your Web3Forms key:**
1. Go to https://web3forms.com/
2. Enter your email address
3. Copy the access key sent to your inbox
4. Add it to `.env` as `VITE_WEB3FORMS_KEY`

---

## Updating Portfolio Content

All portfolio content lives in **`src/data/portfolio.js`**.

- **Personal info, links, resume path** → `meta` object
- **Stat cards on homepage** → `highlights` array
- **Education** → `education` array
- **Experience and leadership** → `experience` array
- **Skills** → `skillGroups` array
- **Projects** → `projects` array (set `featured: true` for the top 3)
- **Case study details** → `caseStudy` object inside each featured project
- **Certifications** → `certifications` array
- **Page SEO titles/descriptions** → `pageSEO` object

---

## Adding Project Screenshots

1. Take a screenshot of your live application.
2. Save it as `public/screenshots/[project-id].png` (e.g. `public/screenshots/minigpt.png`).
3. Update the `image` field for that project in `src/data/portfolio.js`:
   ```js
   image: '/screenshots/minigpt.png',
   ```

---

## Deployment (Vercel)

The `vercel.json` file configures SPA routing so direct page URLs work correctly.

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

**Environment variables on Vercel:**
- Go to your project → Settings → Environment Variables
- Add `VITE_WEB3FORMS_KEY` with your Web3Forms key

---

## Updating the Resume

Replace `public/RESUME-KRUSHNA.pdf` with your updated resume file.
The download link is configured in `src/data/portfolio.js` under `meta.resume`.

---

## Production URL

Update `meta.siteUrl` in `src/data/portfolio.js` and the canonical/OG URLs in `index.html` and `public/sitemap.xml` when your production domain changes.

---

## Contact

Krushna Fargade — fargaderadhakrushna2004@gmail.com
