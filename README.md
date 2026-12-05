# Lakshya Giri — Developer Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live%20Site-lakshportfolio--fawn.vercel.app-2563EB?style=for-the-badge&logo=vercel&logoColor=white)](https://lakshportfolio-fawn.vercel.app/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=0B1120)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11.x-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

A modern, responsive, dark-first developer portfolio built for **Lakshya Giri** — Computer Science Engineering undergraduate at Lovely Professional University and Full-Stack Developer.

**Live URL:** [https://lakshportfolio-fawn.vercel.app/](https://lakshportfolio-fawn.vercel.app/)

---

## Highlights & Features

- **Editorial Dark & Light Theme:** Deep obsidian/navy aesthetic with electric blue accents, subtle pointer spotlight, and persistent Dark/Light theme switching (`useTheme`).
- **Interactive Hero & Resume Preview:** Animated role typewriter, framed portrait, direct PDF download (`Finalized_CV.pdf`), and an in-app CV preview modal (`ResumeModal`).
- **Categorized Technical Skills:** Filterable skills showcase across Programming Languages, Frontend & Web UI, Backend & APIs, Databases, Dev Tools & Security, and Soft Skills (`Skills.jsx`).
- **Featured Projects Showcase:** Interactive architectural system blueprints, feature breakdowns, repository links, and project detail modals for:
  - **Gradech — Homework Submission & Grading System** (`React.js`, `Node.js`, `Express.js`, `MongoDB`, `REST APIs`, `Vite`)
  - **Vaccine Management System** (`HTML5`, `CSS3`, `JavaScript`, `PHP`, `MySQL`)
  - **Campus Parcel Manager (CPM)** (`Python`, `Django`, `HTML5`, `CSS3`)
  - **ReviewLens — Customer Review Insights Engine** (`Python`, `AI Analysis`, `NLP Workflows`)
- **Experience, Achievements & Verified Credentials:** Timeline and gallery featuring **NPTEL Social Networks (Elite + Silver Medal, 75%)**, **CSE Pathshala C Programming Summer Training**, **TryHackMe Top 10% Global Ranking**, **100+ DSA Problems Solved**, **Infosys Springboard** coursework, and **CyberSec Symposium 2.0**, with an interactive certificate lightbox (`CertificateModal`).
- **GitHub Activity Integration:** Live GitHub REST API telemetry (`useGitHubData`) with `/rate_limit` preflight checks, `sessionStorage` caching, repository language breakdown, language filters, and automatic fallback to a verified snapshot when unauthenticated API limits apply.
- **Validated Contact Flow:** Client-side validation, FormSubmit integration, error handling with pre-filled `mailto:` fallback, and one-click email copy (`Contact.jsx`).
- **Accessibility & SEO:** Semantic HTML landmarks, `prefers-reduced-motion` support (`MotionConfig`), custom SVG favicon, Open Graph/canonical metadata, and `robots.txt`.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Build** | React 18, Vite 6 |
| **Styling** | Tailwind CSS 3.4, PostCSS, Autoprefixer |
| **Motion & Icons** | Framer Motion, Lucide React |
| **Fonts** | Space Grotesk, Plus Jakarta Sans, JetBrains Mono |
| **Deployment** | Vercel (`vite` preset) |

---

## Project Structure

```text
├── public/
│   ├── Finalized_CV.pdf          # Downloadable & previewable resume
│   ├── favicon.svg               # Custom LG geometric icon
│   └── robots.txt                # Search crawler configuration
├── src/
│   ├── assets/
│   │   ├── profile.jpg           # Optimized portrait photo
│   │   └── certificates/         # Verified training & certification images
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── BackToTop.jsx
│   │   ├── CertificateModal.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── GitHub.jsx
│   │   ├── Hero.jsx
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── ProjectPreview.jsx
│   │   ├── Projects.jsx
│   │   ├── ResumeModal.jsx
│   │   ├── SectionHeader.jsx
│   │   ├── Skills.jsx
│   │   └── SpotlightBackground.jsx
│   ├── data/
│   │   └── portfolioData.js      # Centralized portfolio content & verified snapshot
│   ├── hooks/
│   │   ├── useActiveSection.js   # Scroll-spy navbar state
│   │   ├── useGitHubData.js      # GitHub API fetcher with rate-limit guard & fallback
│   │   └── useTheme.js           # Persistent dark/light theme hook
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Getting Started Locally

### Prerequisites

- **Node.js** 18+ (verified on Node v24)
- **npm** 9+

### Installation & Commands

```bash
# Clone the repository
git clone https://github.com/lakshya0052005/Portfolio.git
cd Portfolio

# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview
```

---

## Deployment

This project is deployed on **Vercel** using the **Vite** framework preset (`npm run build` outputting to `dist/`).

```bash
# Deploy directly to production with Vercel CLI
npx vercel --prod
```

---

## Connect

- **Portfolio:** [https://lakshportfolio-fawn.vercel.app/](https://lakshportfolio-fawn.vercel.app/)
- **GitHub:** [github.com/lakshya0052005](https://github.com/lakshya0052005)
- **LinkedIn:** [linkedin.com/in/lakshyagiri057](https://www.linkedin.com/in/lakshyagiri057/)
- **Email:** [girilakshya598@gmail.com](mailto:girilakshya598@gmail.com)
