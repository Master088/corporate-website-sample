import { team } from '../data';
import type { TeamMember } from '../types';

function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  return (
    <div
      className={`reveal reveal-delay-${index + 1} relative overflow-hidden group`}
      style={{ aspectRatio: '3/4' }}
      data-cursor-grow
    >
      {/* Bg */}
      <div className="absolute inset-0 bg-[#12100d] flex items-center justify-center">
        <span
          className="font-display font-light text-gold/[0.15] select-none"
          style={{ fontSize: 'clamp(60px,10vw,96px)' }}
        >
          {member.initials}
        </span>
      </div>

      {/* Geometric accent */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute top-6 right-6 w-16 h-16 border border-gold/20" />
        <div className="absolute top-8 right-8 w-12 h-12 border border-gold/10" />
      </div>

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/20 to-transparent" />

      {/* Info */}
      <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
        <div className="font-display text-[22px] font-light text-bone">{member.name}</div>
        <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-gold mt-1">
          {member.role}
        </div>
        <p className="text-[13px] text-bone/45 mt-3 leading-[1.65] opacity-0 group-hover:opacity-100 transition-opacity duration-400 delay-75">
          {member.bio}
        </p>
      </div>
    </div>
  );
}

export function Team() {
  return (
    <section className="px-8 md:px-12 pb-0 pt-24 md:pt-32">
      <div className="reveal">
        <div className="section-tag">◈ Our People</div>
      </div>
      <div className="reveal reveal-delay-1">
        <h2 className="section-title">
          The Minds
          <br />
          Behind <em className="italic">Axiom</em>
        </h2>
      </div>
      <div className="reveal reveal-delay-2">
        <div className="divider" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border mt-0">
        {team.map((member, i) => (
          <TeamCard key={member.id} member={member} index={i} />
        ))}
      </div>
    </section>
  );
}
