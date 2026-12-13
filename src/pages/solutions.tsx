import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { CheckCircle2, Bot, FileSearch, GitMerge, ArrowRight } from 'lucide-react';
import { solutions } from '@/content';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const ICONS = [Bot, FileSearch, GitMerge] as const;

const ACCENT_CLASSES = [
  'bg-cyan-500/10 text-[hsl(var(--accent))]',
  'bg-[hsl(var(--secondary)/0.1)] text-[hsl(var(--secondary))]',
  'bg-[hsl(var(--primary)/0.06)] text-[hsl(var(--primary))]',
] as const;

export default function SolutionsPage() {
  return (
    <>
      <Helmet>
        <title>Solutions — Mentrelis AI Automation Platform</title>
        <meta
          name="description"
          content="Explore Mentrelis enterprise AI solutions: autonomous AI Agents, Intelligent Document Processing, and end-to-end Workflow Automation for finance, HR, and legal operations."
        />
        <meta property="og:title" content="Solutions — Mentrelis AI Automation Platform" />
        <meta property="og:description" content="AI Agents, Intelligent Document Processing, and Workflow Automation built for enterprise operations." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mentrelis.com/solutions" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <main>
        {/* Hero */}
        <section className="bg-primary pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="max-w-2xl flex flex-col gap-5"
            >
              <motion.span
                variants={fadeUp}
                className="text-xs font-semibold uppercase tracking-widest text-[hsl(var(--accent))]"
              >
                {solutions.hero.eyebrow}
              </motion.span>
              <motion.h1
                variants={fadeUp}
                className="text-4xl sm:text-5xl font-bold text-white leading-tight tracking-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {solutions.hero.headline}
              </motion.h1>
              <motion.p variants={fadeUp} className="text-lg text-white/70 leading-relaxed">
                {solutions.hero.subhead}
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Solution sections */}
        <section className="bg-white py-xxl">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-24">
            {solutions.solutions.map((sol, i) => {
              const Icon = ICONS[i % ICONS.length];
              const accentCls = ACCENT_CLASSES[i % ACCENT_CLASSES.length];
              const flip = i % 2 !== 0;
              return (
                <motion.div
                  key={sol.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-80px' }}
                  variants={stagger}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
                >
                  {/* Text side */}
                  <div className={['flex flex-col gap-6', flip ? 'lg:order-2' : ''].join(' ')}>
                    <motion.div variants={fadeUp} className="flex items-center gap-3">
                      <div className={['w-10 h-10 rounded-lg flex items-center justify-center shrink-0', accentCls].join(' ')}>
                        <Icon size={20} />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-widest text-[hsl(var(--muted-foreground))]">
                        {sol.tag}
                      </span>
                    </motion.div>

                    <motion.h2
                      variants={fadeUp}
                      className="text-3xl sm:text-4xl font-bold text-[hsl(var(--primary))] leading-tight tracking-tight"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {sol.headline}
                    </motion.h2>

                    <motion.p variants={fadeUp} className="text-base text-[hsl(var(--muted-foreground))] leading-relaxed">
                      {sol.description}
                    </motion.p>

                    <motion.ul variants={stagger} className="flex flex-col gap-3">
                      {sol.benefits.map((b) => (
                        <motion.li key={b.id} variants={fadeUp} className="flex items-start gap-3">
                          <CheckCircle2 size={18} className="text-[hsl(var(--accent))] shrink-0 mt-0.5" />
                          <span className="text-sm text-[hsl(var(--foreground))]">{b.text}</span>
                        </motion.li>
                      ))}
                    </motion.ul>

                    <motion.div variants={fadeUp}>
                      <p className="text-xs font-semibold uppercase tracking-widest text-[hsl(var(--muted-foreground))] mb-1">
                        Common use cases
                      </p>
                      <p className="text-sm text-[hsl(var(--foreground))]">{sol.useCases}</p>
                    </motion.div>
                  </div>

                  {/* Stat card */}
                  <motion.div
                    variants={fadeUp}
                    className={['rounded-2xl bg-[hsl(var(--primary))] p-10 flex flex-col items-center justify-center gap-4 min-h-[280px] text-center', flip ? 'lg:order-1' : ''].join(' ')}
                  >
                    <span
                      className="text-7xl font-bold text-[hsl(var(--accent))] leading-none"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {sol.stat}
                    </span>
                    <span className="text-base font-medium text-white/80 max-w-[200px]">
                      {sol.statLabel}
                    </span>
                    <div className="mt-4 w-12 h-px bg-white/20" />
                    <span className="text-xs text-white/40 uppercase tracking-widest">{sol.tag}</span>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="border-t border-[hsl(var(--border))]" />
        </div>

        {/* CTA */}
        <section className="bg-white py-xxl">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="bg-[hsl(var(--primary))] rounded-2xl px-10 py-16 flex flex-col items-center text-center gap-6"
            >
              <motion.h2
                variants={fadeUp}
                className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {solutions.cta.headline}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-base text-white/70 max-w-md">
                {solutions.cta.subhead}
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md bg-[hsl(var(--accent))] text-[hsl(var(--accent-foreground))] text-sm font-semibold hover:opacity-90 transition-opacity duration-200"
                >
                  {solutions.cta.buttonLabel}
                  <ArrowRight size={16} />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
