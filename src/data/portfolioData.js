export const PROFILE = {
  name: 'Het Jani',
  shortName: 'HJ',
  role: 'Software Developer',
  headlineIntro: "Hi, I'm Het Jani",
  tagline: 'I build websites, web apps & AI tools that just work.',
  plainPitch:
    'I am a Software Developer from Ahmedabad, India. I turn ideas into fast, mobile-friendly websites and full-stack web applications — handling everything from the design users see to the backend, database, payments, and AI features behind the scenes.',
  location: 'Ahmedabad, Gujarat',
  timezone: 'Asia/Kolkata',
  email: 'hetjaniwork@gmail.com',
  phone: '+91 9638048710',
  phoneHref: 'tel:+919638048710',
  github: 'https://github.com/hetjani2102',
  githubHandle: '@hetjani2102',
  linkedin: 'https://linkedin.com/in/het-jani-8513b931b',
  photo: '/images/het-jani.jpg',
  availability: 'Available for Projects & Collaborations',
  summary:
    'I enjoy building practical web applications that are easy to use and reliable under the hood. I work across both frontend (React, Next.js, Vue.js, HTML/CSS/JS) and backend (Laravel, PHP, MySQL, Node.js), plus third-party APIs, payment gateways, and AI features powered by the Google Gemini API.',
  stats: [
    { value: '4', label: 'Live Websites', note: 'Deployed & ready to try' },
    { value: '150+', label: 'Commits / Year', note: 'Active coding on GitHub' },
    { value: '10+', label: 'Technologies', note: 'Frontend, backend & AI' },
    { value: '100%', label: 'Full-Stack', note: 'UI, API & database' },
  ],
  quickSummary: [
    {
      number: '01',
      title: 'What I Do',
      text: 'I design and build complete websites and web apps that look great on phones, tablets, and desktops.',
    },
    {
      number: '02',
      title: 'My Tech Focus',
      text: 'Frontend (React, Next.js, Vue.js), Backend (Laravel, PHP, Node.js), Databases (MySQL), and Google Gemini AI.',
    },
    {
      number: '03',
      title: 'Explore My Work',
      text: 'Try live demos of all 4 projects below, read how each one works, or browse open-source code on GitHub.',
    },
  ],
};

export const SERVICES = [
  {
    code: '01',
    title: 'Websites & Clean UI',
    plain:
      'Responsive, fast-loading websites and landing pages that work smoothly on every phone and laptop screen.',
    tools: 'React.js · Next.js · Vue.js · HTML · CSS',
  },
  {
    code: '02',
    title: 'Full-Stack Web Apps',
    plain:
      'Complete applications with user login, dashboards, databases, and clean backend APIs connecting everything together.',
    tools: 'Laravel · PHP · MySQL · Node.js',
  },
  {
    code: '03',
    title: 'Stores & Payment Gateways',
    plain:
      'Online shopping stores with product filters, carts, coupons, and secure third-party payment gateway integration.',
    tools: 'E-Commerce · REST APIs · Payments',
  },
  {
    code: '04',
    title: 'AI-Powered Features',
    plain:
      'Adding smart automation, assistants, and content features directly into websites using the Google Gemini API.',
    tools: 'Google Gemini API · API Integration',
  },
];

export const MARQUEE_ITEMS = [
  'Websites & Web Apps',
  'React.js',
  'Laravel & PHP',
  'Next.js',
  'Vue.js',
  'MySQL',
  'Google Gemini AI',
  'Payment Gateways',
  'REST APIs',
  'Node.js & Express',
  'WordPress',
  'Responsive Design',
];

export const PROJECTS = [
  {
    id: 'marketlens',
    index: '01',
    title: 'Market Lens',
    subtitle: 'Autonomous AI Marketing Platform',
    whatItIs:
      'An AI marketing platform that learns a brand’s products and voice to automatically generate 30-day strategies, social posts, paid ads, email drips, and content calendars.',
    category: 'AI / SaaS',
    year: '2026',
    status: 'Live Product',
    liveUrl: 'https://marketlens.atoatechnologies.website/',
    repoUrl: null,
    image: '/images/marketlens.png',
    accent: '#f97316',
    accentBg: '#0b0e14',
    summary:
      'Market Lens is an autonomous AI marketing SaaS built to replace expensive monthly agency retainers. It remembers a business’s product catalog, brand voice, audience, and competitors in a Persistent Knowledge Vault — then synthesizes full growth campaigns across social media, paid ads, email flows, and content calendars in under 30 seconds.',
    howIBuiltIt: [
      'Designed a high-contrast dark SaaS interface featuring a hero KPI showcase (3.8x ROAS, 10,000+ campaigns, 100% brand voice alignment, <30s synthesis) and clear pricing tiers (Starter $0, Plus $29, Pro $79).',
      'Built an interactive 5-tab Product Tour workspace allowing visitors to preview the Strategy Engine, Social Engine, 3-Angle Ad Matrix, 4-Day Email Flow, and Omnichannel Scheduler without logging in.',
      'Integrated multi-tier SaaS features including Persistent Knowledge Vault memory, AI image/video generation tiers, automated social scheduling, and printable/white-label PDF campaign reports.',
    ],
    highlights: [
      '5 interactive AI engines: Strategy, Social, Ad Matrix, Email Flow & Scheduler',
      'Persistent Knowledge Vault storing brand voice, products & audience details',
      'Multi-channel support for Instagram, LinkedIn, Facebook, Meta & Google Ads',
      'Tiered SaaS pricing plans ($0 / $29 / $79) with PDF & white-label reports',
    ],
    tech: ['AI Workflows', 'SaaS Product', 'Full-Stack Web', 'Auth & Pricing Tiers', 'PDF Reports', 'Dark UI'],
    metrics: [
      { k: 'Synthesis', v: '< 30 Seconds' },
      { k: 'Engines', v: '5 AI Modules' },
      { k: 'Pricing', v: '$0 / $29 / $79' },
    ],
  },
  {
    id: 'veloxplay',
    index: '02',
    title: 'VeloxPlay',
    subtitle: 'Movie & TV Show Streaming Website',
    whatItIs:
      'A Netflix-style website where anyone can search trending movies and TV shows and stream them right in the browser.',
    category: 'Full-Stack',
    year: '2026',
    status: 'Live Website',
    liveUrl: 'https://veloxplay.vercel.app',
    repoUrl: 'https://github.com/hetjani2102/netflix_clone',
    image: '/images/veloxplay.png',
    accent: '#ef4444',
    accentBg: '#090a0f',
    summary:
      'A dark, cinema-style streaming web app. Visitors can browse trending films and TV series, search instantly by name, view show details, and watch using multi-server playback.',
    howIBuiltIt: [
      'Designed a clean dark movie-theater interface (#090a0f) using React 18, React Router 7, and Vite so browsing feels fast on both desktop and mobile.',
      'Connected backend APIs with Express 5, SQLite database, secure login support (JWT + bcrypt), and HLS.js video streaming.',
      'Plugged in the TMDB movie API so trending movies, TV shows, posters, and search results stay fresh automatically.',
    ],
    highlights: [
      'Search movies & TV shows in real time',
      'Clean poster grid for Trending, Movies & Series sections',
      'Multi-server video playback support with HLS.js',
      'Works smoothly on desktop and mobile browsers',
    ],
    tech: ['React 18', 'Vite', 'React Router 7', 'Express 5', 'SQLite', 'HLS.js', 'TMDB API'],
    metrics: [
      { k: 'Type', v: 'Streaming App' },
      { k: 'Data', v: 'TMDB Movie API' },
      { k: 'Updates', v: '77 Commits' },
    ],
  },
  {
    id: 'car-exchange',
    index: '03',
    title: 'CarExchange',
    subtitle: 'Used Car Marketplace for Gujarat',
    whatItIs:
      'An online car marketplace where buyers can explore certified pre-owned cars, check inspection reports, and book a test drive.',
    category: 'Marketplace',
    year: '2026',
    status: 'Live Website',
    liveUrl: 'https://car-exchange.vercel.app',
    repoUrl: 'https://github.com/hetjani2102/car-exchange',
    image: '/images/car-exchange.png',
    accent: '#2563eb',
    accentBg: '#f8fafc',
    summary:
      'A trustworthy platform built for Gujarat car buyers and sellers. Features account sign-in plus a one-click "Try Demo" option, 140-point inspection badges, transparent pricing, and doorstep test-drive booking.',
    howIBuiltIt: [
      'Built a clean React 18 + Vite interface with separate Sign In, Create Account, and instant read-only "Try Demo" modes so anyone can explore easily.',
      'Clearly showcased buyer trust signals: 140-point technical inspection, zero brokerage commission, 7-day money-back trial, and ₹999 refundable booking holds.',
      'Created easy-to-scan vehicle cards with valuation indicators, multi-photo carousels, and doorstep test-drive booking flows.',
    ],
    highlights: [
      'Try Demo button lets visitors preview cars without signing up',
      '140-point inspection & valuation details clearly presented',
      'Zero commission & doorstep test-drive booking workflow',
      'Clean, bright layout designed for buyer confidence',
    ],
    tech: ['React 18', 'Vite', 'JavaScript', 'Responsive UI', 'Marketplace UX'],
    metrics: [
      { k: 'Location', v: 'Gujarat, India' },
      { k: 'Checks', v: '140-Point Cert.' },
      { k: 'Brokerage', v: '0% Fee' },
    ],
  },
  {
    id: 'quick-look',
    index: '04',
    title: 'QuickLook',
    subtitle: 'Online Skincare Shopping Store',
    whatItIs:
      'A complete skincare e-commerce store ("Soothing Bliss") with category filters, shopping cart, discount codes, and a backend order API.',
    category: 'E-Commerce',
    year: '2026',
    status: 'Live Website',
    liveUrl: 'https://quick-look-two.vercel.app',
    repoUrl: 'https://github.com/hetjani2102/quick_look',
    image: '/images/quick-look.png',
    accent: '#7c2d3e',
    accentBg: '#fdf8f4',
    summary:
      'A warm, welcoming online shop for natural skincare products (serums, lotions, face wash, sunscreen & more). Includes Indian Rupee (₹) pricing, coupon code WELCOME10, persistent cart, and a tested Node.js backend API.',
    howIBuiltIt: [
      'Built an approachable, easy-to-shop storefront with Bootstrap, custom CSS, and JavaScript featuring category tabs and price sorting.',
      'Saved shopping cart items in browser storage so users never lose their selected products when refreshing.',
      'Created a Node.js + Express 5 backend API to handle orders, GST tax, and coupon discounts — verified with automated unit tests.',
    ],
    highlights: [
      'Filter products easily by category & sort by price/featured',
      'Add to cart with saved cart items & WELCOME10 coupon (10% off)',
      'Backend order service handles GST calculation automatically',
      'Includes automated unit tests for pricing reliability',
    ],
    tech: ['Node.js', 'Express 5', 'REST API', 'JavaScript', 'Bootstrap', 'Unit Tests'],
    metrics: [
      { k: 'Currency', v: 'INR (₹)' },
      { k: 'Coupon', v: 'WELCOME10' },
      { k: 'Backend', v: 'Express 5 API' },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    code: '01',
    title: 'Frontend',
    subtitle: 'What users see & click',
    description: 'Building clean, responsive screens that work smoothly on phones, tablets & laptops.',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Next.js', 'Vue.js', 'Bootstrap'],
  },
  {
    id: 'backend',
    code: '02',
    title: 'Backend',
    subtitle: 'The logic behind the scenes',
    description: 'Powering forms, logins, business rules, custom plugins, and API endpoints.',
    items: ['PHP', 'Laravel', 'Node.js', 'Express.js'],
  },
  {
    id: 'database',
    code: '03',
    title: 'Database',
    subtitle: 'Storing & organizing data',
    description: 'Saving user accounts, products, orders, and application records reliably.',
    items: ['MySQL', 'Oracle', 'SQLite'],
  },
  {
    id: 'ai',
    code: '04',
    title: 'AI Integration',
    subtitle: 'Smart automated features',
    description: 'Adding helpful AI-powered tools and responses directly into web applications.',
    items: ['Google Gemini API'],
  },
  {
    id: 'tools',
    code: '05',
    title: 'Tools',
    subtitle: 'Daily workflow software',
    description: 'Version control, code editing, collaboration, and database administration.',
    items: ['Git', 'GitHub', 'VS Code', 'phpMyAdmin'],
  },
  {
    id: 'concepts',
    code: '06',
    title: 'Core Strengths',
    subtitle: 'How I connect everything',
    description: 'Practical engineering skills used to turn separate pieces into finished products.',
    items: [
      'REST APIs',
      'Third-Party API Integration',
      'Payment Gateway Integration',
      'Responsive Design',
      'Backend Integration',
      'OOP',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share Your Idea',
    description:
      'Tell me what you want to build, who will use it, and your timeline — no technical jargon needed.',
  },
  {
    step: '02',
    title: 'Plan & Layout',
    description:
      'I map out the pages, key features, and a clean mobile-friendly design so you know exactly what you are getting.',
  },
  {
    step: '03',
    title: 'Build & Connect',
    description:
      'I code the frontend, backend, database, APIs, payment gateways, or AI tools with regular progress updates.',
  },
  {
    step: '04',
    title: 'Test & Launch',
    description:
      'Everything is tested on phones and desktops, published live online, and handed over cleanly so you can grow.',
  },
];

export const WHY_WORK_WITH_ME = [
  {
    title: 'Mobile-First & Fast',
    detail: 'Every site is built to look sharp and scroll smoothly on phones, tablets, and laptops.',
  },
  {
    title: 'Plain-English Updates',
    detail: 'Clear, honest communication at every step so you always know what is ready and what is next.',
  },
  {
    title: 'Complete Delivery',
    detail: 'From interface design to database, payments, and live deployment — one developer handles it end-to-end.',
  },
  {
    title: 'Clean Code Handover',
    detail: 'Organized, maintainable code pushed cleanly to GitHub so future updates stay simple.',
  },
];

export const PROJECT_TYPES = [
  'Business Website',
  'Full-Stack Web App',
  'Online Store / Payments',
  'AI Feature / Tool',
  'Redesign or Fix',
];

export const CLIENT_FAQS = [
  {
    q: 'What kind of projects can you build for me?',
    a: 'Business websites, landing pages, custom web apps with logins and dashboards, online stores with cart & payment gateways, and AI-powered tools using the Google Gemini API.',
  },
  {
    q: 'How do we get started on a project?',
    a: 'Just pick your project type in the form and send a short message describing what you need. I will reply quickly to discuss scope, features, and next steps.',
  },
  {
    q: 'Will my website work well on mobile phones?',
    a: 'Yes. Every website and app I build is responsive and tested across phones, tablets, and desktop screens before going live.',
  },
  {
    q: 'Can you deploy the site live when it is finished?',
    a: 'Yes — I can help push your project to GitHub and deploy it live on platforms like Vercel so your customers can visit it immediately.',
  },
];
