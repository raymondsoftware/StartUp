import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import ContactForm from '@/components/ContactForm';
import HeroGraphic from '@/components/home/HeroGraphic';
import { home } from '@/content';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Mentrelis — Enterprise AI Agents & Automation</title>
        <meta
          name="description"
          content="Mentrelis deploys AI agents, intelligent document processing, and workflow automation for enterprise teams. Transform operations with precision AI."
        />
        <meta property="og:title" content="Mentrelis — Enterprise AI Agents & Automation" />
        <meta property="og:description" content="Deploy AI agents, process documents at scale, and automate complex workflows with Mentrelis." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mentrelis.com" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <main>
        {/* ── Hero ── */}
        <section
          className="relative min-h-screen flex items-center bg-primary overflow-hidden pt-16"
          aria-label="Hero"
        >
          {/* Background grid pattern */}
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(hsl(var(--accent)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--accent)) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-24 lg:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left: Text */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={stagger}
                className="flex flex-col gap-8"
              >
                <motion.div variants={fadeUp}>
                  <span
                    className="inline-block text-xs font-semibold tracking-widest uppercase text-[hsl(var(--accent))] border border-[hsl(var(--accent))] border-opacity-30 px-3 py-1.5 rounded-full"
                  >
                    {home.hero.eyebrow}
                  </span>
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {home.hero.headline}
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  className="text-lg text-white/70 leading-relaxed max-w-lg"
                >
                  {home.hero.subhead}
                </motion.p>

                <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                  <a
                    href="#contact"
                    className="px-7 py-3.5 rounded-md bg-[hsl(var(--accent))] text-[hsl(var(--primary))] font-semibold text-sm hover:brightness-110 transition-all duration-200 shadow-lg shadow-[hsl(var(--accent))]/20 animate-pulse-subtle"
                  >
                    {home.hero.ctaPrimary}
                  </a>
                  <a
                    href="#how-it-works"
                    className="px-7 py-3.5 rounded-md border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-colors duration-200"
                  >
                    {home.hero.ctaSecondary}
                  </a>
                </motion.div>
              </motion.div>

              {/* Right: Animated graphic */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: 'easeOut' as const, delay: 0.3 }}
                className="hidden lg:block relative h-[480px] rounded-2xl overflow-hidden"
                style={{ background: 'hsl(var(--secondary) / 0.3)' }}
                aria-hidden="true"
              >
                <HeroGraphic />
                {/* Corner accent */}
                <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[hsl(var(--accent))] opacity-80" />
                <div className="absolute bottom-4 left-4 w-1.5 h-1.5 rounded-full bg-[hsl(var(--accent))] opacity-50" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Trust Bar ── */}
        <section className="bg-white border-b border-[hsl(var(--border))] py-8">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-[hsl(var(--muted-foreground))] whitespace-nowrap shrink-0">
                {home.trust.label}
              </p>
              <div className="flex flex-wrap items-center gap-8 sm:gap-12">
                {['Acme Corp', 'Meridian Group', 'Vantage Partners', 'Nexus Capital', 'Orion Systems'].map((name) => (
                  <span
                    key={name}
                    className="text-sm font-semibold text-[hsl(var(--muted-foreground))] opacity-40 tracking-wide"
                    aria-label={name}
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Capabilities Bento ── */}
        <section id="solutions" className="bg-[hsl(var(--muted))] py-xxl">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="flex flex-col gap-4 mb-14"
            >
              <motion.span
                variants={fadeUp}
                className="text-xs font-semibold uppercase tracking-widest text-[hsl(var(--accent))]"
              >
                {home.capabilities.eyebrow}
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="text-3xl sm:text-4xl font-bold text-[hsl(var(--primary))] tracking-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {home.capabilities.headline}
              </motion.h2>
            </motion.div>

            {/* Bento grid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {/* Large card — AI Agents */}
              <motion.div
                variants={fadeUp}
                className="md:col-span-2 bg-white rounded-2xl border border-[hsl(var(--border))] p-8 lg:p-10 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300 hover:border-[hsl(var(--accent))] group overflow-hidden relative"
              >
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                  <div className="flex-1 flex flex-col gap-5">
                    <div className="flex items-center gap-3">
                      {/* Node graph icon */}
                      <div className="w-10 h-10 rounded-lg bg-[hsl(var(--primary))] flex items-center justify-center shrink-0">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--accent))" strokeWidth="1.5" aria-hidden="true">
                          <circle cx="12" cy="5" r="2"/>
                          <circle cx="5" cy="19" r="2"/>
                          <circle cx="19" cy="19" r="2"/>
                          <line x1="12" y1="7" x2="5" y2="17"/>
                          <line x1="12" y1="7" x2="19" y2="17"/>
                          <line x1="5" y1="19" x2="19" y2="19"/>
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-[hsl(var(--primary))]" style={{ fontFamily: 'var(--font-heading)' }}>
                        {home.capabilities.agents.title}
                      </h3>
                    </div>
                    <p className="text-[hsl(var(--muted-foreground))] leading-relaxed max-w-xl">
                      {home.capabilities.agents.description}
                    </p>
                    <span className="text-xs font-semibold tracking-widest text-[hsl(var(--accent))] uppercase">
                      {home.capabilities.agents.tag}
                    </span>
                  </div>
                  {/* Abstract node illustration */}
                  <div className="hidden lg:flex shrink-0 w-48 h-36 items-center justify-center opacity-20 group-hover:opacity-30 transition-opacity duration-300" aria-hidden="true">
                    <svg width="180" height="130" viewBox="0 0 180 130" fill="none">
                      <circle cx="90" cy="65" r="8" fill="hsl(var(--accent))"/>
                      <circle cx="30" cy="30" r="5" fill="hsl(var(--accent))"/>
                      <circle cx="150" cy="30" r="5" fill="hsl(var(--accent))"/>
                      <circle cx="30" cy="100" r="5" fill="hsl(var(--accent))"/>
                      <circle cx="150" cy="100" r="5" fill="hsl(var(--accent))"/>
                      <circle cx="90" cy="15" r="4" fill="hsl(var(--accent))"/>
                      <line x1="90" y1="65" x2="30" y2="30" stroke="hsl(var(--accent))" strokeWidth="1"/>
                      <line x1="90" y1="65" x2="150" y2="30" stroke="hsl(var(--accent))" strokeWidth="1"/>
                      <line x1="90" y1="65" x2="30" y2="100" stroke="hsl(var(--accent))" strokeWidth="1"/>
                      <line x1="90" y1="65" x2="150" y2="100" stroke="hsl(var(--accent))" strokeWidth="1"/>
                      <line x1="90" y1="65" x2="90" y2="15" stroke="hsl(var(--accent))" strokeWidth="1"/>
                      <line x1="30" y1="30" x2="150" y2="30" stroke="hsl(var(--accent))" strokeWidth="0.5" strokeDasharray="4 4"/>
                      <line x1="30" y1="100" x2="150" y2="100" stroke="hsl(var(--accent))" strokeWidth="0.5" strokeDasharray="4 4"/>
                    </svg>
                  </div>
                </div>
              </motion.div>

              {/* Medium card — Document Processing */}
              <motion.div
                variants={fadeUp}
                className="bg-white rounded-2xl border border-[hsl(var(--border))] p-8 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300 hover:border-[hsl(var(--accent))] flex flex-col gap-5"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[hsl(var(--primary))] flex items-center justify-center shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--accent))" strokeWidth="1.5" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                      <line x1="16" y1="13" x2="8" y2="13"/>
                      <line x1="16" y1="17" x2="8" y2="17"/>
                      <polyline points="10 9 9 9 8 9"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-[hsl(var(--primary))]" style={{ fontFamily: 'var(--font-heading)' }}>
                    {home.capabilities.documents.title}
                  </h3>
                </div>
                <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">
                  {home.capabilities.documents.description}
                </p>
                <span className="text-xs font-semibold tracking-widest text-[hsl(var(--accent))] uppercase mt-auto">
                  {home.capabilities.documents.tag}
                </span>
              </motion.div>

              {/* Medium card — Workflow Automation */}
              <motion.div
                variants={fadeUp}
                className="bg-white rounded-2xl border border-[hsl(var(--border))] p-8 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300 hover:border-[hsl(var(--accent))] flex flex-col gap-5"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[hsl(var(--primary))] flex items-center justify-center shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--accent))" strokeWidth="1.5" aria-hidden="true">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-[hsl(var(--primary))]" style={{ fontFamily: 'var(--font-heading)' }}>
                    {home.capabilities.workflows.title}
                  </h3>
                </div>
                <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">
                  {home.capabilities.workflows.description}
                </p>
                <span className="text-xs font-semibold tracking-widest text-[hsl(var(--accent))] uppercase mt-auto">
                  {home.capabilities.workflows.tag}
                </span>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── How It Works ── */}
        <section id="how-it-works" className="bg-white py-xxl">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="flex flex-col gap-4 mb-16 text-center"
            >
              <motion.span
                variants={fadeUp}
                className="text-xs font-semibold uppercase tracking-widest text-[hsl(var(--accent))]"
              >
                {home.howItWorks.eyebrow}
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="text-3xl sm:text-4xl font-bold text-[hsl(var(--primary))] tracking-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {home.howItWorks.headline}
              </motion.h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-3 gap-0 relative"
            >
              {/* Connecting line (desktop) */}
              <div className="hidden md:block absolute top-10 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px bg-[hsl(var(--border))]" aria-hidden="true" />

              {home.howItWorks.steps.map((step, i) => (
                <motion.div
                  key={step.id}
                  variants={fadeUp}
                  className="relative flex flex-col items-center text-center px-8 py-6 gap-5"
                >
                  {/* Number bubble */}
                  <div className="relative z-10 w-20 h-20 rounded-full bg-[hsl(var(--primary))] flex items-center justify-center shrink-0 shadow-lg">
                    <span
                      className="text-2xl font-bold text-[hsl(var(--accent))]"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {step.number}
                    </span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-lg font-bold text-[hsl(var(--primary))]" style={{ fontFamily: 'var(--font-heading)' }}>
                      {step.title}
                    </h3>
                    <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  {/* Arrow between steps (mobile) */}
                  {i < home.howItWorks.steps.length - 1 && (
                    <div className="md:hidden text-[hsl(var(--muted-foreground))] opacity-30 text-2xl" aria-hidden="true">↓</div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── Stats / Social Proof ── */}
        <section className="bg-primary py-xxl">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="flex flex-col gap-4 mb-14 text-center"
            >
              <motion.span
                variants={fadeUp}
                className="text-xs font-semibold uppercase tracking-widest text-[hsl(var(--accent))]"
              >
                {home.stats.eyebrow}
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {home.stats.headline}
              </motion.h2>
            </motion.div>

            {/* Stats grid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={stagger}
              className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
            >
              {home.stats.items.map((stat) => (
                <motion.div
                  key={stat.id}
                  variants={fadeUp}
                  className="flex flex-col items-center text-center gap-2"
                >
                  <span
                    className="text-4xl sm:text-5xl font-bold text-[hsl(var(--accent))]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-sm text-white/60 leading-snug">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Disclaimer */}
            <p className="text-center text-xs text-white/30 mb-12 max-w-xl mx-auto">
              ⚠ {home.stats.disclaimer}
            </p>

            {/* Testimonial */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="max-w-3xl mx-auto text-center flex flex-col gap-6"
            >
              <div className="text-[hsl(var(--accent))] text-5xl leading-none opacity-40 font-serif" aria-hidden="true">"</div>
              <blockquote className="text-lg sm:text-xl text-white/80 leading-relaxed italic">
                {home.stats.testimonial.quote}
              </blockquote>
              <div className="flex flex-col gap-1">
                <cite className="not-italic text-sm font-semibold text-white">
                  {home.stats.testimonial.author}
                </cite>
                <span className="text-xs text-white/50">{home.stats.testimonial.company}</span>
                <span className="text-xs text-white/30 mt-1">⚠ {home.stats.testimonial.disclaimer}</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Contact Inquiry ── */}
        <section id="contact" className="bg-white py-xxl">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              {/* Left: Text */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                variants={stagger}
                className="flex flex-col gap-6"
              >
                <motion.span
                  variants={fadeUp}
                  className="text-xs font-semibold uppercase tracking-widest text-[hsl(var(--accent))]"
                >
                  {home.contact.eyebrow}
                </motion.span>
                <motion.h2
                  variants={fadeUp}
                  className="text-3xl sm:text-4xl font-bold text-[hsl(var(--primary))] tracking-tight leading-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {home.contact.headline}
                </motion.h2>
                <motion.p variants={fadeUp} className="text-[hsl(var(--muted-foreground))] leading-relaxed">
                  {home.contact.subhead}
                </motion.p>

                {/* Contact detail */}
                <motion.div variants={fadeUp} className="flex flex-col gap-3 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-md bg-[hsl(var(--muted))] flex items-center justify-center shrink-0">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary))" strokeWidth="1.5" aria-hidden="true">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                    </div>
                    <a href="mailto:hello@mentrelis.com" className="text-sm text-[hsl(var(--foreground))] hover:text-[hsl(var(--accent))] transition-colors">
                      hello@mentrelis.com
                    </a>
                  </div>
                </motion.div>
              </motion.div>

              {/* Right: Form */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                variants={fadeUp}
              >
                <ContactForm idPrefix="inq" formTitle="Mentrelis Inquiry" ctaLabel={home.contact.ctaLabel} />
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
