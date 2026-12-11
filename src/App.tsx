import { useState, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Film,
  FolderGit2,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Palette,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CONTACT_INFO,
  FAQS,
  HERO_STATS,
  PROCESS_STEPS,
  SERVICES,
  WEBSITES,
  type WebsiteProject,
} from './data/portfolioData';
import {
  AnimatedCounter,
  InteractiveBrowserCard,
  MagneticButton,
  MaskedHeading,
  RevealSection,
  ScrollProgressBar,
} from './components/MotionPrimitives';

const CATEGORIES = [
  'All',
  'SaaS & Platforms',
  'E-Commerce & Corporate',
  'Hospitality & Lifestyle',
  'Institutions & Ministry',
] as const;

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeProject, setActiveProject] = useState<WebsiteProject | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  const filteredWebsites =
    selectedCategory === 'All'
      ? WEBSITES
      : WEBSITES.filter((site) => site.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#0B132B] relative overflow-x-hidden">
      <ScrollProgressBar />

      {/* Top Availability & Contact Bar */}
      <div className="border-b border-blue-100 bg-white/80 backdrop-blur-md text-xs text-slate-600">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 font-medium text-slate-800">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600" />
            </span>
            <span>Available for new website & web app projects</span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              {CONTACT_INFO.location}
            </span>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-blue-700 transition-colors font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-blue-600" />
              {CONTACT_INFO.email}
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Editorial Header */}
      <header className="sticky top-0 z-40 bg-[#FAFBFD]/90 backdrop-blur-lg border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: -6, scale: 1.05 }}
              className="w-9 h-9 rounded-xl bg-blue-700 text-white font-bold flex items-center justify-center shadow-sm shadow-blue-700/25"
            >
              VA
            </motion.div>
            <div>
              <span className="font-bold tracking-tight text-slate-950 block leading-none">
                Victor Amao
              </span>
              <span className="text-[11px] font-mono-code text-blue-700 uppercase tracking-wider">
                Web Design Studio
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#work" className="hover:text-blue-700 transition-colors">
              Websites ({WEBSITES.length})
            </a>
            <a href="#services" className="hover:text-blue-700 transition-colors">
              Services
            </a>
            <a href="#process" className="hover:text-blue-700 transition-colors">
              Process
            </a>
            <a href="#about" className="hover:text-blue-700 transition-colors">
              About & CV
            </a>
            <a href="#archive" className="hover:text-blue-700 transition-colors">
              Design & Video Archive
            </a>
          </nav>

          <MagneticButton
            onClick={() => setIsInquiryOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-5 py-2.5 shadow-sm shadow-blue-700/20 transition-colors cursor-pointer"
          >
            <span>Start a project</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="top" className="bg-blueprint-grid border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-20 lg:pt-20 lg:pb-24">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Editorial Pitch */}
            <div className="lg:col-span-7 space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold tracking-wide"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>WEBSITE DESIGN & FULL-STACK ENGINEERING</span>
              </motion.div>

              <div className="space-y-2">
                <MaskedHeading delay={0.08}>
                  <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tight text-slate-950 leading-[1.06]">
                    Websites engineered to{' '}
                    <span className="font-editorial italic font-normal text-blue-700">
                      look sharp
                    </span>{' '}
                    and convert.
                  </h1>
                </MaskedHeading>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg sm:text-xl text-slate-600 max-w-2xl leading-relaxed"
              >
                I’m <strong className="text-slate-900 font-semibold">Victor Adeola Amao</strong> , a
                Website Designer & Full-Stack Developer with an M.Sc. in Computer Science. I design
                and build fast, modern websites, SaaS platforms, and e-commerce stores for founders
                and organizations worldwide.
              </motion.p>

              {/* Primary CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap items-center gap-4 pt-1"
              >
                <MagneticButton
                  href="#work"
                  className="inline-flex items-center gap-2.5 rounded-full bg-blue-700 hover:bg-blue-800 text-white font-semibold px-7 py-3.5 shadow-lg shadow-blue-700/20 transition-all"
                >
                  <span>Explore {WEBSITES.length} Live Websites</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>

                <MagneticButton
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white hover:bg-blue-50 text-slate-900 border border-slate-300 hover:border-blue-300 font-semibold px-6 py-3.5 transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-blue-700" />
                  <span>Chat on WhatsApp</span>
                </MagneticButton>
              </motion.div>

              {/* Tech Stack Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="pt-4 flex flex-wrap items-center gap-2 text-xs font-mono-code text-slate-600"
              >
                <span className="text-slate-400 uppercase mr-1">Core Stack:</span>
                {[
                  'Next.js',
                  'React',
                  'TypeScript',
                  'Tailwind CSS',
                  'Prisma & PostgreSQL',
                  'Paystack',
                  'WordPress',
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-white border border-slate-200/90 text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right Portrait Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative max-w-md mx-auto">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-700 via-blue-500 to-cyan-400 opacity-15 blur-xl"
                />
                <div className="relative rounded-3xl bg-white p-3 border border-blue-100 shadow-xl shadow-blue-950/5">
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-slate-900">
                    <img
                      src="/victor-portrait.jpg"
                      alt="Victor Adeola Amao - Website Designer & Full-Stack Developer"
                      className="w-full h-full object-cover object-top hover:scale-103 transition-transform duration-700"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-5 text-white">
                      <p className="text-xs font-mono-code text-blue-300 uppercase tracking-wider">
                        Founder · Javnet Technologies
                      </p>
                      <p className="text-lg font-bold">Victor Adeola Amao</p>
                      <p className="text-xs text-slate-300">
                        M.Sc. Computer Science · University of Ibadan
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Animated Metrics Strip */}
          <div className="mt-16 pt-10 border-t border-slate-200/90 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {HERO_STATS.map((stat, idx) => (
              <RevealSection key={stat.label} delay={idx * 0.08}>
                <div className="rounded-2xl bg-white border border-slate-200/80 p-5 hover:border-blue-300 transition-colors">
                  <div className="text-3xl sm:text-4xl font-bold text-blue-700 tracking-tight">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-sm text-slate-600 mt-1 font-medium">{stat.label}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED WEBSITES SECTION (ALL 11 LIVE SITES) */}
      <section id="work" className="py-20 lg:py-28 max-w-7xl mx-auto px-5 sm:px-8">
        <RevealSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono-code uppercase tracking-widest text-blue-700 font-semibold mb-2">
              Selected Websites (01 - {String(WEBSITES.length).padStart(2, '0')})
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-950">
              Production websites built from{' '}
              <span className="font-editorial italic font-normal text-blue-700">blank canvas</span>{' '}
              to launch.
            </h2>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-blue-700 text-white shadow-sm shadow-blue-700/25'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-700'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </RevealSection>

        {/* Animated Project Rows */}
        <motion.div layout className="space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredWebsites.map((site, index) => (
              <motion.article
                layout
                key={site.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.25) }}
                className="group rounded-3xl bg-white border border-slate-200/90 hover:border-blue-300 shadow-sm hover:shadow-xl hover:shadow-blue-950/5 transition-all p-6 sm:p-8 lg:p-10"
              >
                <div className="grid lg:grid-cols-12 gap-8 items-center">
                  {/* Left Editorial Details */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono-code text-sm font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
                        {site.number} / {String(WEBSITES.length).padStart(2, '0')}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {site.category}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                        {site.title}
                      </h3>
                      <p className="text-sm sm:text-base font-medium text-blue-700/90 mt-1">
                        {site.subtitle}
                      </p>
                    </div>

                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                      {site.summary}
                    </p>

                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-2">
                      {site.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono-code px-2.5 py-1 rounded-md bg-slate-100 text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-5 py-2.5 transition-all shadow-sm"
                      >
                        <Globe className="w-4 h-4" />
                        <span>Visit Live Site</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setActiveProject(site)}
                        className="inline-flex items-center gap-2 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-800 text-sm font-semibold px-5 py-2.5 transition-colors cursor-pointer"
                      >
                        <span>Case Highlights</span>
                      </button>
                    </div>
                  </div>

                  {/* Right Interactive 3D Browser Frame */}
                  <div className="lg:col-span-5">
                    <InteractiveBrowserCard>
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noreferrer"
                        className="block rounded-2xl overflow-hidden border border-slate-200 bg-slate-950 shadow-md group-hover:shadow-xl transition-shadow"
                      >
                        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                          </div>
                          <span className="text-[11px] font-mono-code text-slate-400 truncate max-w-[200px]">
                            {site.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-400 transition-colors" />
                        </div>

                        <div
                          className={`relative p-7 sm:p-8 bg-gradient-to-br ${site.accentGradient} text-white min-h-[215px] flex flex-col justify-between overflow-hidden`}
                        >
                          <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full bg-white/10 blur-2xl group-hover:scale-125 transition-transform duration-700" />
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono-code uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm">
                              {site.badgeText}
                            </span>
                            <span className="text-xs font-mono-code text-white/75">LIVE ↗</span>
                          </div>

                          <div className="space-y-1.5 relative z-10 mt-8">
                            <p className="text-2xl font-bold tracking-tight">{site.title}</p>
                            <p className="text-xs text-blue-100/90 line-clamp-2">{site.subtitle}</p>
                          </div>
                        </div>
                      </a>
                    </InteractiveBrowserCard>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* SERVICES SECTION (01 - 05) */}
      <section id="services" className="py-20 lg:py-28 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <RevealSection className="max-w-3xl mb-14">
            <p className="text-xs font-mono-code uppercase tracking-widest text-blue-700 font-semibold mb-2">
              Capabilities
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-950">
              Five things I execute with{' '}
              <span className="font-editorial italic font-normal text-blue-700">precision.</span>
            </h2>
          </RevealSection>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {SERVICES.map((service, idx) => (
              <RevealSection key={service.num} delay={idx * 0.06}>
                <div className="py-7 sm:py-9 grid md:grid-cols-12 gap-4 md:gap-8 items-start hover:bg-blue-50/40 px-3 rounded-xl transition-colors">
                  <div className="md:col-span-2 font-mono-code text-sm font-bold text-blue-700">
                    {service.num}
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-950">{service.title}</h3>
                  </div>
                  <div className="md:col-span-6 space-y-3">
                    <p className="text-slate-600 leading-relaxed">{service.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono-code px-2.5 py-1 rounded-md bg-blue-50 text-blue-800 border border-blue-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 4-STEP PROCESS SECTION */}
      <section id="process" className="py-20 lg:py-28 max-w-7xl mx-auto px-5 sm:px-8">
        <RevealSection className="max-w-3xl mb-14">
          <p className="text-xs font-mono-code uppercase tracking-widest text-blue-700 font-semibold mb-2">
            How We Work
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-950">
            First conversation to{' '}
            <span className="font-editorial italic font-normal text-blue-700">calm launch.</span>
          </h2>
        </RevealSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((item, idx) => (
            <RevealSection key={item.step} delay={idx * 0.09}>
              <motion.div
                whileHover={{ y: -6 }}
                className="h-full rounded-3xl bg-white border border-slate-200/90 hover:border-blue-300 p-7 shadow-sm flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-10 h-10 rounded-xl bg-blue-700 text-white font-mono-code text-sm font-bold flex items-center justify-center">
                      {item.step}
                    </span>
                    <span className="text-xs font-mono-code font-semibold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                      {item.week}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-950 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </motion.div>
            </RevealSection>
          ))}
        </div>
      </section>

      {/* ABOUT & CREDENTIALS SECTION */}
      <section id="about" className="py-20 lg:py-28 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <RevealSection className="lg:col-span-6 space-y-6">
              <p className="text-xs font-mono-code uppercase tracking-widest text-blue-400 font-semibold">
                Background & Credentials
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                Computer Science rigor meets{' '}
                <span className="font-editorial italic font-normal text-blue-400">
                  visual craft.
                </span>
              </h2>
              <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
                With an <strong className="text-white">M.Sc. in Computer Science</strong> from the
                University of Ibadan and a <strong className="text-white">B.Tech.</strong> from
                LAUTECH, I approach web design from both sides: clean visual hierarchy and solid
                full-stack architecture.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Through <strong className="text-slate-200">Javnet Technologies</strong>, I help
                startups, schools, clinics, churches, and corporate brands build fast web
                platforms that earn trust on every screen.
              </p>
             <div className="pt-2 flex flex-wrap items-center gap-3">
  <MagneticButton
    href={CONTACT_INFO.cvUrl}
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center gap-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-6 py-3 shadow-lg shadow-blue-950/50 transition-colors"
  >
    <span>View Full CV / Résumé</span>
    <ArrowUpRight className="w-4 h-4" />
  </MagneticButton>

  <MagneticButton
    href={CONTACT_INFO.linkedinUrl}
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center gap-2.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-blue-400 text-slate-200 hover:text-white text-sm font-semibold px-6 py-3 transition-colors"
  >
    <span>LinkedIn Profile</span>
    <ArrowUpRight className="w-4 h-4" />
  </MagneticButton>
</div>
            </RevealSection>

            <div className="lg:col-span-6 space-y-4">
              {[
                {
                  period: 'Current',
                  role: 'Founder & Lead Web Designer / Developer',
                  org: 'Javnet Technologies (Ibadan & Lagos, Nigeria)',
                },
                {
                  period: '2026',
                  role: 'Website Manager & Media Communications Director',
                  org: 'God Movement e.V. - Gütersloh, Germany (Remote)',
                },
                {
                  period: '2024 - 2026',
                  role: 'M.Sc. Computer Science',
                  org: 'University of Ibadan, Nigeria',
                },
                {
                  period: '2014 - 2021',
                  role: 'B.Tech. Computer Science',
                  org: 'Ladoke Akintola University of Technology (LAUTECH)',
                },
              ].map((cred, idx) => (
                <RevealSection key={cred.role} delay={idx * 0.08}>
                  <div className="rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-blue-500/50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors">
                    <div>
                      <h3 className="font-bold text-white text-base">{cred.role}</h3>
                      <p className="text-sm text-slate-400">{cred.org}</p>
                    </div>
                    <span className="text-xs font-mono-code text-blue-400 bg-blue-950/80 border border-blue-800/60 px-3 py-1 rounded-full self-start sm:self-center">
                      {cred.period}
                    </span>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECONDARY CREATIVE ARCHIVE (BEHANCE, GOOGLE DRIVE VIDEO EDITING, GITHUB & FULL CV) */}
      <section id="archive" className="py-20 lg:py-24 max-w-7xl mx-auto px-5 sm:px-8">
        <RevealSection className="mb-10">
          <p className="text-xs font-mono-code uppercase tracking-widest text-blue-700 font-semibold mb-2">
            Beyond Web Design · Secondary Archive
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950">
            Brand identity, video editing & code repositories.
          </h2>
          <p className="text-slate-600 mt-2 max-w-2xl">
            While this portfolio centers on website design & development, you can also explore my
            graphic design works, story-driven video edits, and full CV below.
          </p>
        </RevealSection>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1: Behance */}
          <RevealSection delay={0.05}>
            <a
              href={CONTACT_INFO.behanceUrl}
              target="_blank"
              rel="noreferrer"
              className="group block h-full rounded-3xl bg-white border border-slate-200 hover:border-blue-400 p-7 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center mb-5 group-hover:bg-blue-700 group-hover:text-white transition-colors">
                <Palette className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-950">Graphic Design Portfolio</h3>
                <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-blue-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Logos, brand identity kits, event flyers, social media campaigns, and corporate
                visuals curated on Behance.
              </p>
              <span className="inline-block mt-4 text-xs font-mono-code font-semibold text-blue-700">
                View on Behance ↗
              </span>
            </a>
          </RevealSection>

          {/* Card 2: Google Drive Video Editing */}
          <RevealSection delay={0.12}>
            <a
              href={CONTACT_INFO.googleDriveVideoUrl}
              target="_blank"
              rel="noreferrer"
              className="group block h-full rounded-3xl bg-white border border-slate-200 hover:border-blue-400 p-7 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center mb-5 group-hover:bg-blue-700 group-hover:text-white transition-colors">
                <Film className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-950">Video Editing Archive</h3>
                <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-blue-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Story-based reels, church & ministry media promos, product commercials, and motion
                edits edited in Premiere Pro & CapCut.
              </p>
              <span className="inline-block mt-4 text-xs font-mono-code font-semibold text-blue-700">
                Watch on Google Drive ↗
              </span>
            </a>
          </RevealSection>

          {/* Card 3: GitHub & Full CV */}
          <RevealSection delay={0.18}>
            <div className="h-full rounded-3xl bg-white border border-slate-200 p-7 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center mb-5">
                  <FolderGit2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-950">GitHub & Full CV</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Inspect production source repositories on GitHub or open my full CV covering my
                  education, certifications, and multimedia experience.
                </p>
              </div>
              <div className="pt-4 flex flex-wrap gap-3 text-xs font-mono-code font-semibold">
                <a
                  href={CONTACT_INFO.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-700 hover:underline"
                >
                  Open Full CV ↗
                </a>
                <span className="text-slate-300">•</span>
                <a
                  href={CONTACT_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-700 hover:text-blue-700 hover:underline"
                >
                  GitHub (@JavnetEnt) ↗
                </a>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <RevealSection className="mb-10">
            <p className="text-xs font-mono-code uppercase tracking-widest text-blue-700 font-semibold mb-2">
              Questions Answered
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Before we start your website.
            </h2>
          </RevealSection>

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200 bg-[#FAFBFD] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-slate-950 hover:text-blue-700 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <ChevronDown className="w-5 h-5 text-blue-700 shrink-0" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EDITORIAL CONVERSION FOOTER */}
      <footer id="contact" className="bg-blue-950 text-white pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <RevealSection className="rounded-3xl bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 p-8 sm:p-14 border border-blue-500/30 shadow-2xl">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-block text-xs font-mono-code uppercase tracking-widest text-blue-200">
                  Ready When You Are
                </span>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                  Your next website starts with one short message.
                </h2>
                <p className="text-blue-100/90 max-w-xl text-base sm:text-lg">
                  Tell me what you’re building, a business site, custom SaaS portal, or e-commerce
                  store and I’ll reply with a clear roadmap.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <MagneticButton
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-blue-950 hover:bg-blue-50 font-bold px-6 py-4 shadow-lg transition-colors"
                >
                  <Mail className="w-4 h-4 text-blue-700" />
                  <span>{CONTACT_INFO.email}</span>
                </MagneticButton>

                <MagneticButton
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-blue-600/40 hover:bg-blue-600/60 border border-blue-300/40 text-white font-semibold px-6 py-4 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>WhatsApp {CONTACT_INFO.phoneDisplay}</span>
                </MagneticButton>
              </div>
            </div>
          </RevealSection>

          <div className="mt-14 pt-8 border-t border-blue-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200/75">
            <p>
              © {new Date().getFullYear()} {CONTACT_INFO.name} · {CONTACT_INFO.brand}. Website
              Design & Full-Stack Engineering.
            </p>
           <div className="flex flex-wrap items-center gap-6">
  <a href="#work" className="hover:text-white transition-colors">
    Websites
  </a>
  <a
    href={CONTACT_INFO.cvUrl}
    target="_blank"
    rel="noreferrer"
    className="hover:text-white transition-colors"
  >
    CV
  </a>
  <a
    href={CONTACT_INFO.linkedinUrl}
    target="_blank"
    rel="noreferrer"
    className="hover:text-white transition-colors"
  >
    LinkedIn
  </a>
  <a
    href={CONTACT_INFO.behanceUrl}
    target="_blank"
    rel="noreferrer"
    className="hover:text-white transition-colors"
  >
    Behance
  </a>
  <a
    href={CONTACT_INFO.googleDriveVideoUrl}
    target="_blank"
    rel="noreferrer"
    className="hover:text-white transition-colors"
  >
    Video Drive
  </a>
  <a
    href={CONTACT_INFO.githubUrl}
    target="_blank"
    rel="noreferrer"
    className="hover:text-white transition-colors"
  >
    GitHub
  </a>
</div>
          </div>
        </div>
      </footer>

      {/* CASE HIGHLIGHTS MODAL */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl bg-white border border-slate-200 p-7 sm:p-8 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-mono-code font-semibold text-blue-700 uppercase">
                    Project {activeProject.number} · {activeProject.category}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-950 mt-1">{activeProject.title}</h3>
                  <p className="text-sm text-slate-500">{activeProject.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="p-2 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {activeProject.summary}
              </p>

              <div className="space-y-2.5">
                <p className="text-xs font-mono-code uppercase tracking-wider text-slate-400 font-semibold">
                  Key Engineering & Design Deliverables
                </p>
                {activeProject.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex items-center justify-between gap-4 border-t border-slate-100">
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.stack.map((s) => (
                    <span
                      key={s}
                      className="text-[11px] font-mono-code px-2 py-0.5 rounded bg-blue-50 text-blue-800"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 rounded-full bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-5 py-2.5"
                >
                  <span>Open Website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* QUICK PROJECT INQUIRY MODAL */}
      <AnimatePresence>
        {isInquiryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsInquiryOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white border border-slate-200 p-7 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-950">Start a Website Project</h3>
                <button
                  type="button"
                  onClick={() => setIsInquiryOpen(false)}
                  className="p-2 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-slate-600">
                Reach out directly on WhatsApp or email with your project idea. I typically respond
                within a few hours.
              </p>
              <div className="space-y-3">
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 rounded-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3.5"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Message on WhatsApp ({CONTACT_INFO.phoneDisplay})</span>
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}?subject=Website%20Design%20Inquiry`}
                  className="w-full flex items-center justify-center gap-2 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-900 font-semibold py-3.5"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email {CONTACT_INFO.email}</span>
                </a>
                <a
  href={CONTACT_INFO.linkedinUrl}
  target="_blank"
  rel="noreferrer"
  className="w-full flex items-center justify-center gap-2 rounded-full border border-slate-200 hover:border-blue-300 text-slate-700 hover:text-blue-700 font-semibold py-3 text-sm transition-colors"
>
  <span>Connect on LinkedIn</span>
  <ArrowUpRight className="w-4 h-4" />
</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;