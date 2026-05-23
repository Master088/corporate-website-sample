import { testimonials } from '../data';
import type { Testimonial } from '../types';

function TestiCard({ testi, index }: { testi: Testimonial; index: number }) {
  return (
    <div className={`reveal reveal-delay-${index + 1} bg-ink p-12 flex flex-col`}>
      <div className="font-display text-5xl text-gold leading-none mb-6">"</div>
      <p className="font-display text-[17px] italic font-light text-bone/60 leading-[1.85] flex-1">
        {testi.quote}
      </p>
      <div className="mt-8 pt-6 border-t border-white/[0.07]">
        <div className="text-[14px] font-medium text-bone">{testi.author}</div>
        <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-gold mt-1">
          {testi.title} · {testi.company}
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="bg-ink px-8 md:px-12 py-24 md:py-32">
      <div className="reveal">
        <div className="section-tag">◈ Client Voices</div>
      </div>
      <div className="reveal reveal-delay-1">
        <h2 className="section-title text-bone">
          What Our <em className="italic">Clients</em> Say
        </h2>
      </div>
      <div className="reveal reveal-delay-2">
        <div className="divider" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.05] mt-4">
        {testimonials.map((t, i) => (
          <TestiCard key={t.id} testi={t} index={i} />
        ))}
      </div>
    </section>
  );
}
