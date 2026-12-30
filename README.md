# Het Jani — Multi-Page Developer Portfolio

Personal multi-page work & projects portfolio built with **React**, **React Router**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Pages
- `/` — **Home**: Hero introduction, portrait, featured live projects, and capabilities preview
- `/projects` — **Projects**: Filterable gallery of live websites with quick links
- `/projects/:id` — **Case Study**: Dedicated detail page for each project (VeloxPlay, CarExchange, QuickLook)
- `/about` — **About & Skills**: Overview, stats, services, and categorized tech stack
- `/contact` — **Contact**: Copyable email/phone, profiles, and message form

## Featured Live Projects
- **Market Lens** — `https://marketlens.atoatechnologies.website/`
- **VeloxPlay** — `https://veloxplay.vercel.app`
- **CarExchange** — `https://car-exchange.vercel.app`
- **QuickLook** — `https://quick-look-two.vercel.app`

## Run Locally
```bash
npm install
npm run dev
```

## Build & Deploy to Vercel
```bash
npm run build
```
Includes `vercel.json` so direct page visits and refreshes on `/projects`, `/about`, and `/contact` work seamlessly on Vercel.
