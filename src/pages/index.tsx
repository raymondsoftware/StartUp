import { useRef, useEffect, useState, type FormEvent } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { home } from '@/content';

// ─── Animated Hero Graphic ───────────────────────────────────────────────────

type Node = { x: number; y: number; vx: number; vy: number; r: number; pulse: number };
type Edge = { a: number; b: number; alpha: number; dir: number };

function HeroGraphic() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf: number;
    let t = 0;

    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width = W;
    canvas.height = H;

    const NODE_COUNT = 18;
    const nodes: Node[] = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: 2 + Math.random() * 3,
      pulse: Math.random() * Math.PI * 2,
    }));

    const edges: Edge[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        if (Math.sqrt(dx * dx + dy * dy) < W * 0.35) {
          edges.push({ a: i, b: j, alpha: Math.random(), dir: Math.random() > 0.5 ? 1 : -1 });
        }
      }
    }

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, W, H);
      t += 0.008;

      // Move nodes
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      }

      // Draw edges
      for (const e of edges) {
        const na = nodes[e.a];
        const nb = nodes[e.b];
        const alpha = 0.08 + 0.12 * Math.sin(t * e.dir + e.alpha);
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.strokeStyle = `rgba(0,194,224,${alpha})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Travelling dot along edge
        const progress = (Math.sin(t * 0.7 + e.alpha) + 1) / 2;
        const px = na.x + (nb.x - na.x) * progress;
        const py = na.y + (nb.y - na.y) * progress;
        ctx.beginPath();
        ctx.arc(px, py, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,194,224,${alpha * 2.5})`;
        ctx.fill();
      }

      // Draw nodes
      for (const n of nodes) {
        const pulse = 0.4 + 0.6 * Math.sin(t * 1.2 + n.pulse);
        const nr = Math.max(0.1, n.r * pulse);
        ctx.beginPath();
        ctx.arc(n.x, n.y, nr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,194,224,${0.5 * pulse})`;
        ctx.fill();
        // Glow ring
        ctx.beginPath();
        ctx.arc(n.x, n.y, Math.max(0.1, nr * 2.5), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0,194,224,${0.08 * pulse})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full opacity-80"
      aria-hidden="true"
    />
  );
}

// ─── Contact Form ─────────────────────────────────────────────────────────────

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    if (formData.get('_gotcha')) return;

    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const company = String(formData.get('company') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
    if (!endpoint) {
      setStatus('error');
      setErrorMsg('The contact service is not configured for this local preview. Please email hello@mentrelis.com.');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: {
            messages_attributes: [{ body: message || 'New contact form submission' }],
            data: {
              __gd_contact_form_title: 'Mentrelis Inquiry',
              'Company': company,
            },
          },
          user: { email, name },
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus('success');
        form.reset();
      } else {
        throw new Error(json.error || 'Something went wrong.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        style={{ position: 'absolute', left: '-9999px' }}
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="inq-name" className="text-sm font-medium text-[hsl(var(--foreground))]">
            Full Name
          </label>
          <input
            id="inq-name"
            name="name"
            required
            placeholder="Jane Smith"
            className="px-4 py-3 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted))] text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))] transition"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="inq-email" className="text-sm font-medium text-[hsl(var(--foreground))]">
            Work Email
          </label>
          <input
            id="inq-email"
            name="email"
            type="email"
            required
            placeholder="jane@company.com"
            className="px-4 py-3 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted))] text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))] transition"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="inq-company" className="text-sm font-medium text-[hsl(var(--foreground))]">
          Company
        </label>
        <input
          id="inq-company"
          name="company"
          required
          placeholder="Acme Corporation"
          className="px-4 py-3 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted))] text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))] transition"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="inq-message" className="text-sm font-medium text-[hsl(var(--foreground))]">
          How can we help?
        </label>
        <textarea
          id="inq-message"
          name="message"
          rows={4}
          required
          placeholder="Tell us about your automation goals or the challenges you're looking to solve..."
          className="px-4 py-3 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted))] text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))] transition resize-none"
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="text-sm text-red-600 bg-red-50 px-4 py-3 rounded-md">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="self-start px-8 py-3.5 rounded-md bg-[hsl(var(--primary))] text-white text-sm font-semibold hover:bg-[hsl(var(--secondary))] disabled:opacity-60 transition-colors duration-200"
      >
        {status === 'sending' ? 'Sending…' : home.contact.ctaLabel}
      </button>

      {status === 'success' && (
        <p role="status" className="text-sm text-green-700 bg-green-50 px-4 py-3 rounded-md">
          Thank you — we'll be in touch within one business day.
        </p>
      )}
    </form>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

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
                <ContactForm />
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
