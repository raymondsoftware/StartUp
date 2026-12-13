import { useState } from 'react';
import { Link } from 'react-router';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Solutions', href: '/solutions' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);


  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[hsl(var(--border))] shadow-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-3 shrink-0"
          aria-label="Mentrelis home"
        >
          <img
            src="/assets/logo-light.jpg"
            alt="Mentrelis"
            className="block h-10 w-auto max-w-[48px] object-contain self-center"
            loading="eager"
            fetchPriority="high"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-base font-bold tracking-tight text-[hsl(var(--primary))]" style={{ fontFamily: 'var(--font-heading)' }}>
              Mentrelis
            </span>
            <span className="text-[10px] font-medium text-[hsl(var(--muted-foreground))] tracking-wide">
              Building Intelligence. Creating Possibilities.
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="relative text-sm font-medium text-[hsl(var(--foreground))] opacity-70 hover:opacity-100 transition-opacity duration-200 group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[hsl(var(--accent))] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/contact"
            className="px-5 py-2 text-sm font-semibold rounded-md bg-[hsl(var(--primary))] text-white hover:bg-[hsl(var(--secondary))] transition-colors duration-200"
          >
            Request a Demo
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-[hsl(var(--primary))]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[hsl(var(--border))] px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-sm font-medium text-[hsl(var(--foreground))] opacity-80 hover:opacity-100"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="mt-2 px-5 py-2.5 text-sm font-semibold text-center rounded-md bg-[hsl(var(--primary))] text-white"
            onClick={() => setMobileOpen(false)}
          >
            Request a Demo
          </Link>
        </div>
      )}
    </header>
  );
}
