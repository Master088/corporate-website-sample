import { processSteps } from '../data';
import type { ProcessStep } from '../types';

function ProcessItem({ step, index }: { step: ProcessStep; index: number }) {
  return (
    <div
      className={`reveal reveal-delay-${index + 1} grid grid-cols-[60px_1fr_1fr] md:grid-cols-[80px_1fr_1fr] gap-6 py-10 border-b border-border group`}
    >
      <div className="font-mono text-[12px] text-gold pt-1">{step.num}</div>
      <div className="font-display text-[24px] md:text-[28px] font-light group-hover:text-gold transition-colors duration-300">
        {step.name}
      </div>
      <div className="text-[14px] leading-[1.8] text-muted">{step.desc}</div>
    </div>
  );
}

export function Process() {
  return (
    <section id="process" className="px-8 md:px-12 py-24 md:py-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-0">
        <div>
          <div className="reveal">
            <div className="section-tag">◈ How We Work</div>
          </div>
          <div className="reveal reveal-delay-1">
            <h2 className="section-title">
              A Process
              <br />
              Built for <em className="italic">Impact</em>
            </h2>
          </div>
          <div className="reveal reveal-delay-2">
            <div className="divider" />
          </div>
          <div className="reveal reveal-delay-3">
            <p className="text-[15px] leading-[1.85] text-muted max-w-[380px]">
              Our methodology has been refined across hundreds of engagements. It
              is rigorous, human, and relentlessly focused on outcomes that matter.
            </p>
          </div>
        </div>
      </div>

      {/* Border top */}
      <div className="border-t border-border mt-16" />
      <div>
        {processSteps.map((step, i) => (
          <ProcessItem key={step.num} step={step} index={i} />
        ))}
      </div>
    </section>
  );
}
