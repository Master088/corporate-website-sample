import { ArrowUpRight } from 'lucide-react';
import { blogPosts } from '../data';
import type { BlogPost } from '../types';

const patternColors = ['#111827', '#1a0f0f', '#0f1520'];

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <article className={`reveal reveal-delay-${index + 2} group`}>
      {/* Image placeholder */}
      <div
        className="relative overflow-hidden mb-6"
        style={{ aspectRatio: '4/3', background: patternColors[index % 3] }}
      >
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="50%" cy="50%" r="25%" fill="none" stroke="rgba(201,168,76,0.12)" strokeWidth="1" />
          <circle cx="50%" cy="50%" r="40%" fill="none" stroke="rgba(201,168,76,0.07)" strokeWidth="1" />
          <text x="50%" y="54%" textAnchor="middle" fill="rgba(201,168,76,0.3)" fontSize="40" fontFamily="Cormorant Garamond">
            {post.category[0]}
          </text>
        </svg>
        <div className="absolute inset-0 bg-ink/40 group-hover:bg-ink/20 transition-colors duration-400" />

        {/* Hover arrow */}
        <div className="absolute top-4 right-4 w-9 h-9 border border-bone/25 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 text-bone">
          <ArrowUpRight size={14} />
        </div>
      </div>

      <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-gold mb-3">
        {post.category}
      </div>
      <h3 className="font-display text-[22px] font-light leading-[1.3] mb-3 group-hover:text-gold transition-colors duration-300">
        <a href="#" className="no-underline text-ink group-hover:text-gold transition-colors duration-300">
          {post.title}
        </a>
      </h3>
      <p className="text-[13px] text-muted leading-[1.75] mb-4">{post.excerpt}</p>
      <div className="font-mono text-[11px] text-muted/50">
        {post.date} · {post.readTime}
      </div>
    </article>
  );
}

export function Blog() {
  return (
    <section id="insights" className="px-8 md:px-12 py-24 md:py-32">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="reveal">
            <div className="section-tag">◈ Insights</div>
          </div>
          <div className="reveal reveal-delay-1">
            <h2 className="section-title">
              Thinking That
              <br />
              <em className="italic">Shapes</em> Industries
            </h2>
          </div>
        </div>
        <div className="reveal reveal-delay-2 mb-1">
          <a
            href="#"
            className="font-mono text-[11px] tracking-[0.15em] uppercase text-muted hover:text-ink border-b border-border pb-1 no-underline transition-colors duration-200"
          >
            All Articles →
          </a>
        </div>
      </div>
      <div className="reveal reveal-delay-2">
        <div className="divider" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-4">
        {blogPosts.map((post, i) => (
          <BlogCard key={post.id} post={post} index={i} />
        ))}
      </div>
    </section>
  );
}
