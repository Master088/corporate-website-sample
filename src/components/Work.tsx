import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data';
import type { Project } from '../types';

function WorkItem({ project, index }: { project: Project; index: number }) {
  return (
    <div
      className={`reveal reveal-delay-${(index % 2) + 1} relative overflow-hidden group`}
      style={{ aspectRatio: '4/3', background: project.color }}
      data-cursor-grow
    >
      {/* Pattern bg */}
      <svg
        className="absolute inset-0 w-full h-full opacity-100"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id={`dot-${project.id}`}
            x="0"
            y="0"
            width="36"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="1" fill="rgba(201,168,76,0.25)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#dot-${project.id})`} />
        <circle cx="50%" cy="50%" r="20%" fill="none" stroke="rgba(201,168,76,0.12)" strokeWidth="1" />
        <circle cx="50%" cy="50%" r="35%" fill="none" stroke="rgba(201,168,76,0.07)" strokeWidth="1" />
      </svg>

      {/* Overlay */}
      <div className="absolute inset-0 bg-ink/50 group-hover:bg-ink/30 transition-colors duration-400" />

      {/* Content */}
      <div className="absolute inset-0 p-10 flex flex-col justify-end">
        <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-gold mb-2">
          {project.category}
        </div>
        <div className="font-display text-[28px] md:text-[32px] font-light text-bone leading-tight">
          {project.title}
        </div>
        <div className="text-[12px] text-bone/40 mt-1.5">{project.year}</div>

        {/* Outcome badge — appears on hover */}
        <div className="mt-4 overflow-hidden h-0 group-hover:h-8 transition-all duration-400 flex items-center">
          <span className="font-mono text-[11px] tracking-[0.12em] text-gold/80 border border-gold/25 px-3 py-1">
            {project.outcome}
          </span>
        </div>
      </div>

      {/* Arrow btn */}
      <div className="absolute top-8 right-8 w-11 h-11 border border-bone/25 flex items-center justify-center text-bone opacity-0 group-hover:opacity-100 translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300">
        <ArrowUpRight size={16} />
      </div>
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="px-8 md:px-12 pt-24 md:pt-32 pb-0">
      <div className="reveal">
        <div className="section-tag">◈ Selected Work</div>
      </div>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="reveal reveal-delay-1">
          <h2 className="section-title">
            Results That
            <br />
            <em className="italic">Define</em> Careers
          </h2>
        </div>
        <div className="reveal reveal-delay-2 mb-1">
          <a
            href="#"
            className="font-mono text-[11px] tracking-[0.15em] uppercase text-muted hover:text-ink border-b border-border pb-1 no-underline transition-colors duration-200"
          >
            All Case Studies →
          </a>
        </div>
      </div>
      <div className="reveal reveal-delay-2">
        <div className="divider" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
        {projects.map((p, i) => (
          <WorkItem key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
