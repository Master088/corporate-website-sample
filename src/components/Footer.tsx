const footerCols = [
  {
    title: 'Services',
    links: ['Strategy & Consulting', 'Digital Innovation', 'Brand Architecture', 'Growth Engineering', 'Experience Design', 'M&A Advisory'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Our Team', 'Careers', 'Press', 'Contact'],
  },
  {
    title: 'Insights',
    links: ['All Articles', 'Case Studies', 'Reports', 'Podcast', 'Newsletter'],
  },
];

const socials = ['Li', 'Tw', 'Ig', 'Yt'];

export function Footer() {
  return (
    <footer className="bg-ink px-8 md:px-12 pt-20 pb-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pb-16 border-b border-white/[0.06]">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <div className="font-display text-[26px] font-light text-bone tracking-[0.15em]">
            AXIOM
          </div>
          <p className="text-[13px] text-bone/30 mt-4 leading-[1.75] max-w-[240px]">
            We partner with extraordinary leaders to build businesses that define
            their era. Est. 1998.
          </p>
          <div className="flex gap-3 mt-8">
            {socials.map((s) => (
              <a
                key={s}
                href="#"
                className="w-9 h-9 border border-white/[0.10] flex items-center justify-center text-[12px] font-mono text-bone/35 no-underline hover:border-gold hover:text-gold transition-all duration-300"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Columns */}
        {footerCols.map((col) => (
          <div key={col.title}>
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-gold mb-6">
              {col.title}
            </div>
            <div className="flex flex-col gap-3">
              {col.links.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-[13px] text-bone/40 no-underline hover:text-bone transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-8">
        <div className="text-[12px] text-bone/20 font-mono">
          © 2025 Axiom Advisory Group. All rights reserved.
        </div>
        <div className="flex gap-6">
          {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((l) => (
            <a
              key={l}
              href="#"
              className="text-[11px] text-bone/20 no-underline hover:text-bone/50 transition-colors duration-200"
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
