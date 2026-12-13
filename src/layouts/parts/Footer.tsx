import { Link } from 'react-router';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo-dark.jpg"
                alt="Mentrelis"
                className="block h-10 w-auto max-w-[48px] object-contain self-center"
                loading="lazy"
              />
              <div className="flex flex-col leading-tight">
                <span className="text-base font-bold tracking-tight text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                  Mentrelis
                </span>
                <span className="text-[10px] font-medium text-white/50 tracking-wide">
                  Building Intelligence. Creating Possibilities.
                </span>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Enterprise AI solutions that transform how organizations operate, decide, and scale.
            </p>
          </div>

          {/* Nav */}
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/40">Navigation</p>
            <nav aria-label="Footer links" className="flex flex-col gap-3">
              {[
                { label: 'Solutions', href: '/solutions' },
                { label: 'How It Works', href: '/#how-it-works' },
                { label: 'About', href: '/about' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/40">Get in Touch</p>
            <a
              href="mailto:hello@mentrelis.com"
              className="text-sm text-white/60 hover:text-white transition-colors duration-200"
            >
              hello@mentrelis.com
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mentrelis on LinkedIn"
              className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors duration-200 w-fit"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            © {year} Mentrelis. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            AI Solutions &amp; Enterprise Automation
          </p>
        </div>
      </div>
    </footer>
  );
}
