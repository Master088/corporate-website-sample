import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 120);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-ink via-[#14120e] to-[#0a0a08]" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Radial glow */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full opacity-[0.04] bg-gold blur-[120px]" />

      {/* Large background year */}
      <div
        className="absolute right-10 top-1/2 -translate-y-1/2 font-mono font-bold text-gold/[0.04] select-none pointer-events-none hidden lg:block"
        style={{ fontSize: '22vw', lineHeight: 1 }}
      >
        2025
      </div>

      {/* Content */}
      <div className="relative z-10 px-8 md:px-12 pb-20 md:pb-24 max-w-[900px]">
        <div
          className={`section-tag transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '0.1s' }}
        >
          ◈ Strategic Excellence Since 1998
        </div>

        <h1
          className={`font-display font-light text-bone leading-[0.93] tracking-tight mt-4 transition-all duration-900 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{
            fontSize: 'clamp(60px, 9.5vw, 144px)',
            transitionDelay: '0.22s',
          }}
        >
          We Build
          <br />
          <em className="italic text-gold">Extraordinary</em>
          <br />
          Companies
        </h1>

        <p
          className={`mt-10 text-bone/50 text-[15px] leading-relaxed max-w-[400px] font-light transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '0.38s' }}
        >
          Axiom partners with visionary leaders to architect transformation,
          engineer growth, and build businesses that endure.
        </p>

        <div
          className={`mt-10 flex flex-wrap gap-4 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '0.52s' }}
        >
          <a href="#services" className="btn-primary">
            Our Services <ArrowRight size={14} />
          </a>
          <a href="#work" className="btn-ghost">
            View Work
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 right-10 flex flex-col items-center gap-2 hidden md:flex">
        <span
          className="font-mono text-[9px] tracking-[0.25em] text-gold/40 uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          Scroll
        </span>
        <div
          className="w-px h-14 bg-gradient-to-b from-transparent to-gold animate-scroll-line"
          style={{ transformOrigin: 'top' }}
        />
      </div>
    </section>
  );
}
