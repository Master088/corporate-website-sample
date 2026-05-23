import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../data';
import type { Service } from '../types';

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`reveal reveal-delay-${(index % 3) + 1} relative overflow-hidden p-10 md:p-12 cursor-pointer group`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor-grow
    >
      {/* Fill bg */}
      <div
        className="absolute inset-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{ transform: hovered ? 'translateY(0)' : 'translateY(100%)' }}
      />

      <div className="relative z-10">
        <div className="font-mono text-[11px] tracking-[0.22em] text-gold mb-8">
          {service.num}
        </div>
        <div
          className={`text-3xl mb-5 transition-transform duration-300 ${hovered ? 'scale-110' : ''}`}
        >
          {service.icon}
        </div>
        <h3
          className={`font-display text-[26px] font-light mb-4 transition-colors duration-400 ${
            hovered ? 'text-bone' : 'text-ink'
          }`}
        >
          {service.name}
        </h3>
        <p
          className={`text-[14px] leading-[1.8] transition-colors duration-400 ${
            hovered ? 'text-bone/55' : 'text-muted'
          }`}
        >
          {service.desc}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-6">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className={`font-mono text-[10px] tracking-[0.12em] uppercase px-3 py-1 border transition-colors duration-400 ${
                hovered
                  ? 'border-white/15 text-bone/40'
                  : 'border-border text-muted/70'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Arrow */}
        <div
          className={`mt-8 w-10 h-10 border flex items-center justify-center transition-all duration-400 ${
            hovered
              ? 'border-gold bg-gold text-ink'
              : 'border-border text-ink'
          }`}
        >
          <ArrowUpRight size={16} />
        </div>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="px-8 md:px-12 py-24 md:py-32">
      <div className="reveal">
        <div className="section-tag">◈ What We Do</div>
      </div>
      <div className="reveal reveal-delay-1">
        <h2 className="section-title">
          Services Built
          <br />
          for <em className="italic">Scale</em>
        </h2>
      </div>
      <div className="reveal reveal-delay-2">
        <div className="divider" />
      </div>

      <div
        className="reveal reveal-delay-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border mt-16"
      >
        {services.map((s, i) => (
          <div key={s.id} className="bg-cream">
            <ServiceCard service={s} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
