export interface WebsiteProject {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'SaaS & Platforms' | 'E-Commerce & Corporate' | 'Hospitality & Lifestyle' | 'Institutions & Ministry';
  url: string;
  summary: string;
  highlights: string[];
  stack: string[];
  accentGradient: string;
  badgeText: string;
}

export const HERO_STATS = [
  { value: 14, suffix: '+', label: 'Live Production Websites' },
  { value: 500, suffix: '+', label: 'Creative & Digital Deliverables' },
  { value: 200, suffix: '+', label: 'Clients Served Worldwide' },
  { value: 6, suffix: ' Wks', label: 'Concept to Launch Timeline' },
];

export const WEBSITES: WebsiteProject[] = [
  {
    id: 'edujav',
    number: '01',
    title: 'EduJav School ERP',
    subtitle: 'All-in-One School Management SaaS Platform',
    category: 'SaaS & Platforms',
    url: 'https://edujav-frontend-t3hk.vercel.app/',
    summary:
      'Multi-role academic operations platform engineered for school proprietors, administrators, teachers, parents, and students with automated broadsheets, smart timetables, and Paystack fee reconciliation.',
    highlights: [
      'Role-based access control across 5 distinct stakeholder portals',
      'Conflict-free automated timetable generator & AI CBT practice lab',
      'Digital attendance tracking, broadsheet results & Paystack fee tracking',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Paystack'],
    accentGradient: 'from-blue-600 via-indigo-700 to-slate-900',
    badgeText: 'EdTech SaaS',
  },
  {
    id: 'vortex-apex',
    number: '02',
    title: 'VORTEX // APEX-01',
    subtitle: 'Interactive 3D WebGL Hypercar Telemetry & Configurator',
    category: 'SaaS & Platforms',
    url: 'https://vortex-iota-eosin.vercel.app/',
    summary:
      'Scroll-driven real-time 3D WebGL 2.0 showcase and interactive studio configurator for an aero-electric hypercar—featuring clickable 3D aero inspection pins, structural X-ray mode, live track telemetry, and 360° camera presets.',
    highlights: [
      'Real-time WebGL 2.0 PBR studio with 360° orbit controls & camera presets (Front 3/4, Rear Aero, Top Down, Wheel & Brake)',
      'Interactive 3D aero hotspot pins, Structural X-Ray scan mode & live track velocity telemetry',
      'Custom exterior finish, lighting toggle, and interactive spec sheet studio',
    ],
    stack: ['Next.js', 'Three.js / WebGL 2.0', 'TypeScript', 'Tailwind CSS'],
    accentGradient: 'from-cyan-700 via-blue-900 to-slate-950',
    badgeText: '3D WebGL Studio',
  },
  {
    id: 'aurelia',
    number: '02',
    title: 'Aurelia Estates',
    subtitle: 'Luxury Real Estate Showcase & Interactive ROI Simulator',
    category: 'E-Commerce & Corporate',
    url: 'https://aurelia-estates-kappa-one.vercel.app/',
    summary:
      'High-conversion architectural real estate platform featuring scroll-linked 96-frame visual storytelling, property portfolio filtering, and an interactive investor ROI calculator.',
    highlights: [
      'Smooth 96-frame canvas scroll sequence for flagship developments',
      'Interactive property investment & rental yield ROI simulator',
      'Mobile-first private viewing booking & advisor lead capture',
    ],
    stack: ['Next.js', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
    accentGradient: 'from-slate-900 via-blue-900 to-cyan-800',
    badgeText: 'Real Estate & Motion',
  },
  {
    id: 'lumiere',
    number: '03',
    title: 'Lumière Skin & Aesthetics',
    subtitle: 'Clinical Dermatology & Skincare E-Commerce Sanctuary',
    category: 'Hospitality & Lifestyle',
    url: 'https://lumiere-skin-omega.vercel.app/',
    summary:
      'Editorial clinic and apothecary storefront in Lekki Phase 1, Lagoscombining treatment menu booking for melanin-safe dermatology with a full skincare formula e-commerce store.',
    highlights: [
      'Interactive clinic treatment menu with category filters & pricing',
      'Integrated Lumière Apothecary product catalog & bag checkout',
      'Consultation scheduling & specialist credential showcase',
    ],
    stack: ['Next.js', 'Prisma', 'Tailwind CSS', 'Paystack', 'Resend'],
    accentGradient: 'from-rose-900 via-slate-800 to-blue-950',
    badgeText: 'Clinic & Store',
  },
  {
    id: 'swift3d',
    number: '03',
    title: 'Swift3D Logistics',
    subtitle: 'Interactive 3D Delivery Showcase & Booking Platform',
    category: 'SaaS & Platforms',
    url: 'https://swift3d.vercel.app/',
    summary:
      'Interactive 3D logistics and express delivery web experience featuring a real-time 3D delivery vehicle showcase, tactile editorial UI, and an instant dispatch booking flow.',
    highlights: [
      'Interactive Three.js 3D delivery scooter/fleet model with smooth camera motion',
      'Streamlined pickup-to-dropoff delivery booking and rate estimation workflow',
      'High-contrast editorial design built in Next.js, TypeScript, and Tailwind CSS',
    ],
    stack: ['Next.js', 'Three.js / R3F', 'TypeScript', 'Tailwind CSS'],
    accentGradient: 'from-blue-600 via-cyan-700 to-slate-950',
    badgeText: '3D Logistics Web',
  },
  {
    id: 'trustopath',
    number: '04',
    title: 'TrustoPath',
    subtitle: 'Modern Web Platform & Digital Service Experience',
    category: 'E-Commerce & Corporate',
    url: 'https://trustopath-web.vercel.app/',
    summary:
      'Clean, conversion-focused web platform engineered with responsive layouts, clear service storytelling, and fast edge delivery on Vercel.',
    highlights: [
      'Structured user journey engineered for clarity, trust, and rapid lead conversion',
      'Fully responsive mobile-first architecture with smooth interactive transitions',
      'Fast production deployment on Vercel with modern Next.js and Tailwind CSS',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    accentGradient: 'from-indigo-700 via-blue-800 to-slate-950',
    badgeText: 'Web Platform',
  },
  {
    id: 'javnet-main',
    number: '04',
    title: 'Javnet Technologies',
    subtitle: 'Digital Agency, Web Engineering & Tech Solutions Hub',
    category: 'E-Commerce & Corporate',
    url: 'https://javnet.com.ng/',
    summary:
      'Flagship agency platform showcasing custom web development, brand identity design, ATS resume writing, and verified hardware/software storefronts across Nigeria.',
    highlights: [
      'Service architecture spanning Web Design, Branding, Resumes & Software',
      'Filterable agency portfolio and direct WhatsApp project intake',
      'Unified bridge to Javnet Marketplace, Jiji.ng, and Konga storefronts',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'SEO Optimization'],
    accentGradient: 'from-blue-700 via-blue-800 to-slate-950',
    badgeText: 'Agency Flagship',
  },
  {
    id: 'javnet-market',
    number: '05',
    title: 'Javnet Marketplace',
    subtitle: 'Digital Software Licensing & PC Hardware Storefront',
    category: 'E-Commerce & Corporate',
    url: 'https://marketplace.javnet.com.ng/',
    summary:
      'Dedicated e-commerce storefront for genuine Windows, Microsoft Office, Server, and antivirus keys alongside laptops and PC accessories with Paystack checkout.',
    highlights: [
      'Instant digital license delivery & fixed transparent NGN pricing',
      'Secure Paystack card and bank transfer payment integration',
      'Categorized catalog across Software, Laptops, Desktops & Accessories',
    ],
    stack: ['Next.js', 'TypeScript', 'Paystack', 'E-Commerce'],
    accentGradient: 'from-sky-700 via-blue-800 to-indigo-950',
    badgeText: 'Digital Commerce',
  },
  {
    id: 'god-movement',
    number: '06',
    title: 'God Movement e.V.',
    subtitle: 'Bilingual Ministry & Church Media Platform (Germany)',
    category: 'Institutions & Ministry',
    url: 'https://godmovement.tv/',
    summary:
      'Bilingual (English/German) web platform for God Movement e.V. & Resurrection Family Church in Gütersloh, Germany built with a sermon archive, interactive prayer wall, and German legal compliance.',
    highlights: [
      'Full EN/DE language toggle with Impressum & Datenschutz compliance',
      'Sermon video/audio library, study notes & interactive Prayer Wall',
      'Sunday service planner with Gütersloh directions & online giving',
    ],
    stack: ['Next.js', 'i18n (EN/DE)', 'Media Streaming', 'Tailwind CSS'],
    accentGradient: 'from-indigo-800 via-blue-900 to-slate-900',
    badgeText: 'International / DE',
  },
  {
    id: 'restoran',
    number: '07',
    title: 'Restoran Fine Dining',
    subtitle: 'Luxury Wine Cellar & Culinary Reservation Experience',
    category: 'Hospitality & Lifestyle',
    url: 'https://restoran-nu-ten.vercel.app/',
    summary:
      'Atmospheric fine dining and vintage wine restaurant web application crafted with curated seasonal menus, chef profiles, private booth reservations, and sommelier concierge flows.',
    highlights: [
      'Tabbed multi-course culinary menu (Breakfast, Lunch, Dinner, Specials)',
      'Online table & private booth booking system for up to 6+ guests',
      'Editorial storytelling with master chef and sommelier profiles',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'UI/UX Design'],
    accentGradient: 'from-amber-900 via-stone-900 to-blue-950',
    badgeText: 'Hospitality',
  },
  {
    id: 'elis-glory',
    number: '08',
    title: "Eli's Glory Kiddies School",
    subtitle: 'Modern School Website, Admissions & Parent Portal',
    category: 'Institutions & Ministry',
    url: 'https://elisglory.vercel.app/',
    summary:
      'Welcoming, parent-friendly school web platform designed to streamline admissions inquiries, showcase early-years & primary programs, and support digital school fee workflows.',
    highlights: [
      'Clear admissions journey, curriculum breakdown & school calendar',
      'Database-backed student/parent portal architecture with Prisma & Neon',
      'Responsive mobile-first layout tailored for busy parents',
    ],
    stack: ['Next.js', 'Prisma', 'Neon PostgreSQL', 'Paystack'],
    accentGradient: 'from-blue-600 via-sky-700 to-slate-900',
    badgeText: 'Education Portal',
  },
  {
    id: 'olubay',
    number: '09',
    title: 'Olu Bay Dynamix',
    subtitle: 'Industrial Block Supply & Interstate Machine Deployment',
    category: 'E-Commerce & Corporate',
    url: 'https://olu-bay-dynamix.vercel.app/',
    summary:
      'B2B construction logistics and heavy-machinery web platform built for Abuja block supply and interstate industrial equipment deployment across Nigeria.',
    highlights: [
      'High-clarity B2B service breakdown for construction contractors',
      'Rapid quote request and interstate fleet deployment inquiry flow',
      'Fast Vite + React architecture engineered for low-bandwidth reliability',
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'],
    accentGradient: 'from-slate-800 via-blue-900 to-slate-950',
    badgeText: 'Industrial & B2B',
  },
  {
    id: 'fito',
    number: '10',
    title: 'Fito Web Application',
    subtitle: 'Full-Stack Interactive Web Platform',
    category: 'SaaS & Platforms',
    url: 'https://fito-xck4.onrender.com/',
    summary:
      'Full-stack web application deployed on Render featuring responsive dashboard views, structured user workflows, and modern API-driven architecture.',
    highlights: [
      'End-to-end full-stack architecture with live cloud deployment',
      'Clean, responsive user interface optimized across desktop and mobile',
      'Modular component structure built for rapid feature scaling',
    ],
    stack: ['Full-Stack Web', 'Node.js', 'React', 'Render'],
    accentGradient: 'from-cyan-800 via-blue-900 to-slate-900',
    badgeText: 'Full-Stack App',
  },
  {
    id: 'javnet-web-v2',
    number: '11',
    title: 'Javnet Web Studio Showcase',
    subtitle: 'Dedicated Web & Brand Services Landing Experience',
    category: 'E-Commerce & Corporate',
    url: 'http://javnet-web.vercel.app/',
    summary:
      'Focused conversion landing experience highlighting Javnet Technologies’ web development, brand visual creatives, and verified marketplace channels.',
    highlights: [
      'Streamlined service discovery for business websites & redesigns',
      'Direct storefront integration for software keys & tech accessories',
      'Fast-loading Vercel edge deployment with instant WhatsApp CTA',
    ],
    stack: ['Next.js', 'Tailwind CSS', 'Vercel', 'Conversion UI'],
    accentGradient: 'from-blue-800 via-indigo-900 to-slate-950',
    badgeText: 'Web Showcase',
  },
];

export const SERVICES = [
  {
    num: '01',
    title: 'Custom Web Design',
    description:
      'Editorial, conversion-focused websites designed from a blank canvas built around typography, clarity, and your brand authority.',
    tags: ['UI/UX Architecture', 'Design Systems', 'Responsive Layouts'],
  },
  {
    num: '02',
    title: 'Full-Stack Web Development',
    description:
      'Production-grade web applications powered by Next.js, React, TypeScript, Prisma, and PostgreSQL with fast load speeds and clean SEO.',
    tags: ['Next.js & React', 'TypeScript', 'Database & APIs'],
  },
  {
    num: '03',
    title: 'E-Commerce & Payment Flows',
    description:
      'Online stores, digital marketplaces, and school/clinic portals integrated with Paystack, automated receipts, and inventory controls.',
    tags: ['Paystack Checkout', 'Product Catalogs', 'Order Automation'],
  },
  {
    num: '04',
    title: 'Motion & Interactive Storytelling',
    description:
      'Scroll-linked animations, micro-interactions, and interactive calculators that turn static pages into memorable brand experiences.',
    tags: ['Framer Motion', 'Frame Sequences', 'Interactive Tools'],
  },
  {
    num: '05',
    title: 'Care, Hosting & Growth',
    description:
      'Domain/FTP setup, Vercel & cloud deployments, technical SEO, and ongoing updates so your website stays fast and reliable after launch.',
    tags: ['Vercel & Cloud', 'Technical SEO', 'Ongoing Support'],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    week: 'Week 1',
    title: 'Discover & Structure',
    detail: 'Clarify your business goals, target audience, sitemap, and core conversion flows before writing a single line of code.',
  },
  {
    step: '02',
    week: 'Weeks 2–3',
    title: 'Design & Prototype',
    detail: 'Craft mobile-first layouts, typography, and interactive states reviewed directly with you in the browser.',
  },
  {
    step: '03',
    week: 'Weeks 3–5',
    title: 'Engineer & Integrate',
    detail: 'Build pixel-accurate, fast-loading code with databases, Paystack payments, CMS tools, and smooth motion.',
  },
  {
    step: '04',
    week: 'Week 6',
    title: 'Launch & Support',
    detail: 'Deploy to production with custom domain SSL, SEO metadata, performance tuning, and post-launch care.',
  },
];

export const FAQS = [
  {
    q: 'How do we start a website project?',
    a: 'Send a short message via email or WhatsApp with your business name, goals, and any reference sites you admire. I will reply within 24 hours with a clear scope, timeline, and honest recommendation.',
  },
  {
    q: 'How long does it take to design and launch a website?',
    a: 'Focused business websites and landing pages typically launch in 1 to 2 weeks. Custom multi-page websites, e-commerce stores, and full-stack platforms take 3 to 6 weeks depending on features.',
  },
  {
    q: 'Can you integrate local and international payments or booking flows?',
    a: 'Yes. I regularly integrate Paystack (cards, bank transfers, USSD), consultation booking calendars, role-based portals, and automated email notifications.',
  },
  {
    q: 'Do you work with clients outside Nigeria?',
    a: 'Yes. Based in Ibadan & Lagos, I work remotely with founders, churches, and businesses across Nigeria, Germany, the UK, the US, and worldwide across time zones.',
  },
  {
    q: 'What about graphic design or video editing for my launch?',
    a: 'While website design & engineering is my core focus, I also bring 5+ years of brand identity and video editing experience available as an add-on or via my Behance and video archives below.',
  },
];

export const CONTACT_INFO = {
  name: 'Victor Adeola Amao',
  brand: 'Javnet Technologies',
  role: 'Website Designer & Full-Stack Web Developer',
  location: 'Ibadan & Lagos, Nigeria · Working Worldwide',
  email: 'amaovictor71@gmail.com',
  phoneDisplay: '+234 810 330 7591',
  phoneRaw: '+2348103307591',
  whatsappUrl:
    'https://wa.me/2348103307591?text=Hello%20Victor%2C%20I%20saw%20your%20web%20design%20portfolio%20and%20would%20like%20to%20discuss%20a%20website%20project.',
  githubUrl: 'https://github.com/JavnetEnt',
  linkedinUrl: 'https://www.linkedin.com/in/victor-amao-988375419/',
  cvUrl: 'https://amaoportfolio.vercel.app/',
  // Replace these two URLs with your exact Behance and Google Drive URLs from amaoportfolio.vercel.app if different
  behanceUrl: 'https://www.behance.net/gallery/244836109/DESIGN-PORTFOLIO',
  googleDriveVideoUrl: 'https://drive.google.com/drive/folders/1bzWSSYbxXsTy2-txy_VrM0hsHgPGIboF',
};