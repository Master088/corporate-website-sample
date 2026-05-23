import { clients } from '../data';

export function Clients() {
  // duplicate for seamless loop
  const doubled = [...clients, ...clients];

  return (
    <section className="bg-surface py-16 overflow-hidden">
      <div className="px-8 md:px-12 mb-8 reveal">
        <div className="section-tag text-center">◈ Trusted By</div>
        <p className="text-center text-[13px] text-muted/60 tracking-wide font-mono mt-1">
          World-class organizations choose Axiom
        </p>
      </div>

      <div className="relative">
        <div className="flex gap-16 animate-marquee whitespace-nowrap w-max">
          {doubled.map((client, i) => (
            <span
              key={i}
              className="font-display text-[22px] font-light text-muted/30 hover:text-ink transition-colors duration-300 inline-block"
              data-cursor-grow
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
