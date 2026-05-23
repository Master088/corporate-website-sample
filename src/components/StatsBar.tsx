import { useCountUp } from '../hooks';
import { stats } from '../data';
import type { Stat } from '../types';

function StatItem({ stat }: { stat: Stat }) {
  const [count, ref] = useCountUp(stat.value);

  return (
    <div
      ref={ref}
      className="px-8 md:px-12 py-10 border-r border-white/[0.06] last:border-r-0"
    >
      <div className="font-display font-light text-gold leading-none" style={{ fontSize: 'clamp(40px,5vw,60px)' }}>
        {count}
        {stat.suffix}
      </div>
      <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-bone/35 mt-2">
        {stat.label}
      </div>
    </div>
  );
}

export function StatsBar() {
  return (
    <div className="bg-ink grid grid-cols-2 md:grid-cols-4">
      {stats.map((s) => (
        <StatItem key={s.label} stat={s} />
      ))}
    </div>
  );
}
