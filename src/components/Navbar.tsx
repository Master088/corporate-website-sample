import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from '../data';
import { useScrolled } from '../hooks';

export function Navbar() {
  const scrolled = useScrolled(60);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-400 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-md border-b border-border px-8 md:px-12 py-4'
          : 'px-8 md:px-12 py-6'
      }`}
    >
      {/* Logo */}
      <a
        href="#"
        className={`font-display font-light tracking-[0.18em] text-xl transition-colors duration-300 no-underline ${
          scrolled ? 'text-ink' : 'text-bone'
        }`}
      >
        AXIOM
      </a>

      {/* Desktop nav */}
      <div className="hidden md:flex items-center gap-10">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={`nav-link no-underline ${
              scrolled ? 'text-muted hover:text-ink' : 'text-bone/50 hover:text-bone'
            }`}
          >
            {item.label}
          </a>
        ))}
        <a
          href="#contact"
          className="bg-gold text-ink text-[11px] tracking-[0.18em] uppercase font-medium px-6 py-2.5 no-underline transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5"
        >
          Contact
        </a>
      </div>

      {/* Mobile toggle */}
      <button
        className="md:hidden p-2"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        {mobileOpen
          ? <X size={20} className={scrolled ? 'text-ink' : 'text-bone'} />
          : <Menu size={20} className={scrolled ? 'text-ink' : 'text-bone'} />
        }
      </button>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 bg-cream border-b border-border shadow-xl md:hidden">
          <div className="flex flex-col px-8 py-6 gap-5">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="nav-link text-muted hover:text-ink no-underline text-sm"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn-primary self-start mt-2"
              onClick={() => setMobileOpen(false)}
            >
              Contact Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
