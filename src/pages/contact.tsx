import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import ContactForm from '@/components/ContactForm';
import { contact } from '@/content';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Contact Mentrelis — Request a Demo or Inquiry</title>
        <meta
          name="description"
          content="Get in touch with the Mentrelis team to discuss AI agents, document processing, and workflow automation for your enterprise. We respond within one business day."
        />
        <meta property="og:title" content="Contact Mentrelis — Request a Demo or Inquiry" />
        <meta property="og:description" content="Talk to our team about enterprise AI automation. We respond within one business day." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mentrelis.com/contact" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <main>
        {/* ── Page Hero ── */}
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
                {contact.hero.eyebrow}
              </motion.span>
              <motion.h1
                variants={fadeUp}
                className="text-4xl sm:text-5xl font-bold text-white leading-tight tracking-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {contact.hero.headline}
              </motion.h1>
              <motion.p variants={fadeUp} className="text-lg text-white/70 leading-relaxed">
                {contact.hero.subhead}
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* ── Form + Details ── */}
        <section className="bg-white py-xxl">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">

              {/* Form — wider column */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="lg:col-span-3 bg-white rounded-2xl border border-[hsl(var(--border))] p-8 lg:p-10 shadow-sm"
              >
                <div className="flex flex-col gap-2 mb-8">
                  <h2
                    className="text-2xl font-bold text-[hsl(var(--primary))]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {contact.form.title}
                  </h2>
                  <p className="text-sm text-[hsl(var(--muted-foreground))]">{contact.form.subtitle}</p>
                </div>
                <ContactForm
                  idPrefix="c"
                  formTitle="Mentrelis Contact Page Inquiry"
                  ctaLabel={contact.form.ctaLabel}
                  showInterest
                  markRequired
                  borderedStatus
                  messageRows={5}
                  messagePlaceholder="Tell us about your automation goals, the challenges you're facing, or the processes you'd like to transform…"
                />
              </motion.div>

              {/* Contact details — narrower column */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={stagger}
                className="lg:col-span-2 flex flex-col gap-8 pt-2"
              >
                {/* Email */}
                <motion.div variants={fadeUp} className="flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[hsl(var(--primary))] flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--accent))" strokeWidth="1.5" aria-hidden="true">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[hsl(var(--muted-foreground))] mb-1">Email</p>
                    <a
                      href={"mailto:" + contact.details.email}
                      className="text-sm font-medium text-[hsl(var(--foreground))] hover:text-[hsl(var(--accent))] transition-colors"
                    >
                      {contact.details.email}
                    </a>
                  </div>
                </motion.div>

                {/* Response time */}
                <motion.div variants={fadeUp} className="flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[hsl(var(--primary))] flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--accent))" strokeWidth="1.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[hsl(var(--muted-foreground))] mb-1">Response Time</p>
                    <p className="text-sm font-medium text-[hsl(var(--foreground))]">{contact.details.responseTime}</p>
                  </div>
                </motion.div>

                {/* Availability */}
                <motion.div variants={fadeUp} className="flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[hsl(var(--primary))] flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--accent))" strokeWidth="1.5" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[hsl(var(--muted-foreground))] mb-1">Availability</p>
                    <p className="text-sm font-medium text-[hsl(var(--foreground))]">{contact.details.availability}</p>
                  </div>
                </motion.div>

                {/* LinkedIn */}
                <motion.div variants={fadeUp}>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Mentrelis on LinkedIn"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] transition-colors"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                    Follow us on LinkedIn
                  </a>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="bg-[hsl(var(--muted))] py-xxl">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-2xl sm:text-3xl font-bold text-[hsl(var(--primary))] mb-10 tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {contact.faq.headline}
            </motion.h2>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="flex flex-col gap-4"
            >
              {contact.faq.items.map((item) => (
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  className="bg-white rounded-xl border border-[hsl(var(--border))] p-6 flex flex-col gap-3"
                >
                  <h3
                    className="text-base font-semibold text-[hsl(var(--primary))]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {item.question}
                  </h3>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                    {item.answer}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
