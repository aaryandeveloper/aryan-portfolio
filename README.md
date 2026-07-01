# Aryan Bhatt — Portfolio

<div align="center">

![Aryan Bhatt Portfolio](./public/og-image.svg)

**Senior Software Engineer · WordPress Technical Lead · WooCommerce Specialist**

[![License: MIT](https://img.shields.io/badge/License-MIT-cyan.svg)](./LICENSE)
[![Vite](https://img.shields.io/badge/Built%20with-Vite-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Deploy](https://img.shields.io/badge/Deploy-GitHub%20Pages-blue)](https://pages.github.com/)

[Live Demo](#deployment) · [Features](#features) · [Setup](#getting-started) · [Contact](#contact)

</div>

---

## Overview

A production-ready, single-page portfolio showcasing **7+ years** of experience in WordPress, WooCommerce, API integrations, and performance engineering. Built with **Vite**, optimized for SEO, accessibility, and Core Web Vitals.

## Features

- **Modern UI** — Dark theme with particle effects, terminal animation, and scroll reveals
- **Fully Responsive** — Mobile navigation, adaptive grids, touch-friendly interactions
- **SEO Optimized** — Meta tags, Open Graph, Twitter Cards, JSON-LD structured data
- **Performance First** — Reduced motion support, lazy particle count on mobile, gzip/brotli compression
- **Accessible** — Skip link, semantic HTML, ARIA labels, keyboard navigation
- **Production Build** — Minified CSS/JS with Vite + asset compression

## Screenshots

<table>
  <tr>
    <td align="center"><strong>Hero Section</strong><br><img src="./docs/screenshots/hero.png" alt="Hero section with animated terminal" width="400"><br><em>Animated terminal &amp; typing effect</em></td>
    <td align="center"><strong>Projects</strong><br><img src="./docs/screenshots/projects.png" alt="Projects grid showcase" width="400"><br><em>8 featured case studies</em></td>
  </tr>
  <tr>
    <td align="center"><strong>Skills</strong><br><img src="./docs/screenshots/skills.png" alt="Skills and tech stack section" width="400"><br><em>Tech stack overview</em></td>
    <td align="center"><strong>Contact</strong><br><img src="./docs/screenshots/contact.png" alt="Contact section with form" width="400"><br><em>Contact form &amp; info</em></td>
  </tr>
  <tr>
    <td align="center" colspan="2"><strong>Full Page Overview</strong><br><img src="./docs/screenshots/mobile.png" alt="Portfolio sections overview" width="600"><br><em>Skills &amp; projects layout</em></td>
  </tr>
</table>

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Build | Vite 6, ESLint 9 |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Fonts | Space Grotesk, Inter, JetBrains Mono |
| Deploy | GitHub Pages |
| SEO | sitemap.xml, robots.txt, Schema.org JSON-LD |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ (20 recommended)
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/aaryandeveloper/aryan-portfolio.git
cd aryan-portfolio

# Install dependencies
npm install
```

### Development

```bash
# Start dev server at http://localhost:5173
npm run dev
```

### Production Build

```bash
# Build optimized assets to dist/
npm run build

# Preview production build locally
npm run preview
```

### Linting

```bash
# Run ESLint
npm run lint

# Auto-fix lint issues
npm run lint:fix
```

## Project Structure

```
aryan-portfolio/
├── public/
│   ├── favicon.svg       # Site favicon
│   ├── og-image.svg      # Open Graph preview image
│   ├── robots.txt        # Search engine directives
│   └── sitemap.xml       # SEO sitemap
├── src/
│   ├── css/main.css      # Styles (responsive, animations)
│   └── js/main.js        # Interactive features
├── docs/screenshots/     # README screenshot assets
├── .github/workflows/    # GitHub Pages CI/CD
├── index.html            # Entry point + SEO meta
├── vite.config.js        # Build + compression config
├── vercel.json           # Vercel deployment config
└── package.json
```

## Deployment

### GitHub Pages

1. Push to `main` branch on GitHub
2. Go to **Settings → Pages → Build and deployment**
3. Set source to **GitHub Actions**
4. The workflow in `.github/workflows/deploy.yml` builds and deploys automatically

**Live URL:** `https://<username>.github.io/<repo-name>/`

> Update `canonical`, `og:url`, and `sitemap.xml` URLs if your repo name differs from `aryan-portfolio`.

### Environment Variables

1. Push to `main` branch on GitHub
2. Go to **Settings → Pages → Build and deployment**
3. Set source to **GitHub Actions**
4. The workflow in `.github/workflows/deploy.yml` builds and deploys automatically

**Live URL:** `https://<username>.github.io/<repo-name>/`

> Update `canonical`, `og:url`, and `sitemap.xml` URLs if your repo name differs from `aryan-portfolio`.

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_BASE_PATH` | Asset base path for subpath deploys | `/` |
| `VITE_SITE_URL` | Full site URL for SEO (future use) | — |

For GitHub Pages subpath deployment, the CI workflow sets `VITE_BASE_PATH=/<repo-name>/` automatically.

## Customization

1. **Contact info** — Update email, phone, and social links in `index.html`
2. **SEO URLs** — Update canonical, OG, and sitemap URLs to match your domain
3. **Projects** — Edit project cards in the `#projects` section
4. **Structured data** — Modify JSON-LD in `<head>` of `index.html`
5. **OG image** — Replace `public/og-image.svg` with a 1200×630 PNG for best social previews

## Scripts Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build with compression |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint on source files |
| `npm run lint:fix` | Fix auto-fixable lint issues |

## Performance

- Particle count reduced on mobile (35 vs 80)
- Custom cursor disabled on touch devices
- Animations respect `prefers-reduced-motion`
- Canvas animation pauses when tab is hidden
- Gzip + Brotli compression on build
- Long-cache headers for static assets (Vercel)

## License

This project is licensed under the [MIT License](./LICENSE).

## Contact

**Aryan Bhatt** — Senior Software Engineer

- Email: [aryanbhatt5300@gmail.com](mailto:aryanbhatt5300@gmail.com)
- LinkedIn: [linkedin.com/in/aryan-bhatt](https://linkedin.com/in/aryan-bhatt)
- GitHub: [github.com/aaryandeveloper](https://github.com/aaryandeveloper)

---

<div align="center">

Built with precision in India · © 2026 Aryan Bhatt

</div>
