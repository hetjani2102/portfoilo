# Het Jani — Developer Portfolio

A fast, multi-page personal developer portfolio built with **React**, **React Router**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Designed with a focused dark **Obsidian & Electric Lime (`#d8ff4b`)** theme, crisp micro-interactions, and plain-English descriptions so any visitor immediately understands what I build.

## ✨ Highlights

- **Multi-Page Navigation** with smooth route transitions and animated active tab indicator
- **4 Featured Live Projects** with real desktop screenshots, category filters, and dedicated case-study pages
- **Lightweight & Fast Scrolling** — pure CSS radial glow lighting, GPU-friendly transitions, and an IntersectionObserver-paused hero canvas
- **Responsive Design** tailored for desktop, tablet, and mobile screens (with mobile overlay menu)
- **Clear Contact Options** — one-click copy for email & phone, direct social links, and a message form

## 🧭 Pages

| Route | Page | Description |
| :--- | :--- | :--- |
| `/` | **Home** | Hero introduction, portrait card, 3-point quick overview, tech marquee, featured projects, and capabilities snapshot |
| `/projects` | **Projects** | Filterable 2×2 gallery (`All`, `AI / SaaS`, `Full-Stack`, `Marketplace`, `E-Commerce`) with direct live links |
| `/projects/:id` | **Project Details** | Dedicated case-study page with full preview screenshot, key metrics, *How I Built It* steps, tech stack, and *Next Project* navigation |
| `/about` | **About & Skills** | Overview, key highlights, what I build, and categorized skills (`Frontend`, `Backend`, `Database`, `AI Integration`, `Tools`, `Core Strengths`) |
| `/contact` | **Contact** | Copyable email & phone cards, GitHub/LinkedIn links, and contact message form |

## 🚀 Featured Live Projects

| Project | Category | Live URL | Source Code |
| :--- | :--- | :--- | :--- |
| **Market Lens** | AI / SaaS | [marketlens.atoatechnologies.website](https://marketlens.atoatechnologies.website/) | Live Product |
| **VeloxPlay** | Full-Stack | [veloxplay.vercel.app](https://veloxplay.vercel.app) | [GitHub](https://github.com/hetjani2102/netflix_clone) |
| **CarExchange** | Marketplace | [car-exchange.vercel.app](https://car-exchange.vercel.app) | [GitHub](https://github.com/hetjani2102/car-exchange) |
| **QuickLook** | E-Commerce | [quick-look-two.vercel.app](https://quick-look-two.vercel.app) | [GitHub](https://github.com/hetjani2102/quick_look) |

## 🛠️ Tech Stack

- **Frontend:** React 18, React Router 7, Tailwind CSS 4, Framer Motion, Lucide React
- **Build Tool:** Vite 8
- **Typography:** Space Grotesk, Instrument Serif, Inter, JetBrains Mono
- **Deployment:** Vercel (SPA routing configured via `vercel.json`)

## 📂 Project Structure

```text
portfolio/
├── public/
│   └── images/            # Portrait & live project screenshots
├── src/
│   ├── components/        # Navbar, Footer, ProjectCard, HeroCanvas, Preloader, BrandIcons
│   ├── data/
│   │   └── portfolioData.js  # Single source of truth for profile, projects, services & skills
│   ├── pages/             # HomePage, ProjectsPage, ProjectDetailPage, AboutPage, ContactPage
│   ├── App.jsx            # Routes & animated page transitions
│   ├── index.css          # Theme tokens, grid utilities & button animations
│   └── main.jsx           # App entry with BrowserRouter
├── index.html
├── vercel.json            # SPA rewrite rules for multi-page routes
└── vite.config.js
```

## 💻 Run Locally

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Build production bundle
npm run build

# Preview production build
npm run preview
```

## 🌐 Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New… → Project**.
2. Import **`hetjani2102/portfoilo`**.
3. Keep the default Vite settings (`npm run build` → `dist`) and click **Deploy**.

`vercel.json` is included so refreshing or directly visiting `/projects`, `/projects/marketlens`, `/about`, or `/contact` works without 404 errors.

## 📬 Contact

- **GitHub:** [github.com/hetjani2102](https://github.com/hetjani2102)
- **LinkedIn:** [linkedin.com/in/het-jani-8513b931b](https://linkedin.com/in/het-jani-8513b931b)
- **Email:** hetjaniwork@gmail.com
