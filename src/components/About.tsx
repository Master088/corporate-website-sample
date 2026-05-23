export function About() {
  return (
    <section id="about" className="grid grid-cols-1 lg:grid-cols-2">
      {/* Image panel */}
      <div className="relative min-h-[480px] lg:min-h-[600px] bg-[#12100d] flex items-center justify-center overflow-hidden">
        {/* Geometric art */}
        <svg
          viewBox="0 0 480 480"
          className="w-72 h-72 md:w-96 md:h-96 opacity-80"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="40" y="40" width="400" height="400" fill="none" stroke="rgba(201,168,76,0.18)" strokeWidth="1" />
          <rect x="80" y="80" width="320" height="320" fill="none" stroke="rgba(201,168,76,0.12)" strokeWidth="1" />
          <circle cx="240" cy="240" r="100" fill="none" stroke="rgba(201,168,76,0.15)" strokeWidth="1" />
          <circle cx="240" cy="240" r="60" fill="none" stroke="rgba(201,168,76,0.20)" strokeWidth="1" />
          <line x1="40" y1="240" x2="440" y2="240" stroke="rgba(201,168,76,0.07)" strokeWidth="1" />
          <line x1="240" y1="40" x2="240" y2="440" stroke="rgba(201,168,76,0.07)" strokeWidth="1" />
          <text x="240" y="256" textAnchor="middle" fill="rgba(201,168,76,0.35)" fontSize="52" fontFamily="Cormorant Garamond" fontStyle="italic">A</text>
        </svg>

        {/* Quote */}
        <div className="absolute bottom-10 left-10 right-10">
          <p className="font-display text-base italic font-light text-bone/25 leading-relaxed">
            "Excellence is not an act.<br />It is a habit."
          </p>
        </div>

        {/* Corner label */}
        <div className="absolute top-8 left-8">
          <div className="font-mono text-[10px] tracking-[0.3em] text-gold/40 uppercase">Est. 1998</div>
        </div>
      </div>

      {/* Content panel */}
      <div className="flex flex-col justify-center px-8 md:px-16 lg:px-20 py-20 lg:py-24">
        <div className="reveal">
          <div className="section-tag">◈ Our Story</div>
        </div>
        <div className="reveal reveal-delay-1">
          <h2 className="section-title">
            Built on <em className="italic">Conviction,</em>
            <br />
            Driven by Results
          </h2>
        </div>
        <div className="reveal reveal-delay-2">
          <div className="divider" />
        </div>
        <div className="reveal reveal-delay-3 space-y-5">
          <p className="text-[15px] leading-[1.9] text-muted max-w-[480px]">
            Founded in 1998, Axiom has been at the vanguard of corporate
            transformation for over two decades. We don't believe in incremental
            improvement — we partner with leaders who want to{' '}
            <strong className="text-ink font-medium">
              fundamentally reshape what's possible.
            </strong>
          </p>
          <p className="text-[15px] leading-[1.9] text-muted max-w-[480px]">
            Our approach is built on a simple truth:{' '}
            <strong className="text-ink font-medium">
              great businesses require great thinking.
            </strong>{' '}
            We bring the depth of strategy consultants, the creativity of design
            studios, and the execution capability of operators — unified under one
            roof.
          </p>
        </div>

        {/* Quick stats */}
        <div className="reveal reveal-delay-4 flex gap-10 mt-10">
          {[
            { label: 'HQ', value: 'New York City' },
            { label: 'Offices', value: '12 Global' },
            { label: 'Team', value: '480 Experts' },
          ].map((item) => (
            <div key={item.label}>
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-gold mb-1.5">
                {item.label}
              </div>
              <div className="text-[14px] text-ink font-medium">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
