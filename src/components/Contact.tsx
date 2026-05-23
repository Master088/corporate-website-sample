import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

export function CTAStrip() {
  return (
    <div className="bg-gold px-8 md:px-12 py-16 md:py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 reveal">
      <div>
        <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-ink/40 mb-4">
          ◈ Ready to Begin?
        </div>
        <h2
          className="font-display font-light text-ink leading-[1.05]"
          style={{ fontSize: 'clamp(32px,4vw,58px)' }}
        >
          Transform Your
          <br />
          <em className="italic">Business Today.</em>
        </h2>
      </div>
      <a
        href="#contact"
        className="inline-flex items-center gap-3 bg-ink text-bone text-[11px] tracking-[0.18em] uppercase font-medium px-10 py-5 no-underline transition-all duration-300 hover:bg-[#1a1814] hover:-translate-y-0.5 whitespace-nowrap"
      >
        Start a Conversation <ArrowRight size={14} />
      </a>
    </div>
  );
}

interface FormState {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  message: string;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    'w-full bg-transparent border-0 border-b border-border pb-3 pt-1 text-[15px] text-ink placeholder-muted/50 outline-none focus:border-gold transition-colors duration-300 font-body';

  return (
    <section id="contact" className="px-8 md:px-12 py-24 md:py-32">
      <div className="reveal">
        <div className="section-tag">◈ Get In Touch</div>
      </div>
      <div className="reveal reveal-delay-1">
        <h2 className="section-title">
          Let's Build
          <br />
          Something <em className="italic">Exceptional</em>
        </h2>
      </div>
      <div className="reveal reveal-delay-2">
        <div className="divider" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mt-8">
        {/* Left */}
        <div className="reveal reveal-delay-2">
          <p className="text-[15px] leading-[1.9] text-muted max-w-[420px] mb-12">
            Every great partnership begins with a conversation. Tell us about your
            ambitions, and we'll show you how Axiom can help you achieve them.
          </p>

          <div className="divide-y divide-border">
            {[
              { label: 'General', value: 'hello@axiom.com' },
              { label: 'New Business', value: 'ventures@axiom.com' },
              { label: 'New York', value: '+1 (212) 555-0190' },
              { label: 'London', value: '+44 20 7946 0800' },
            ].map((d) => (
              <div key={d.label} className="flex justify-between items-center py-5">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted/50">
                  {d.label}
                </span>
                <span className="text-[14px] text-ink">{d.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="reveal reveal-delay-3">
          {submitted ? (
            <div className="flex flex-col items-start justify-center h-full min-h-[320px]">
              <div className="text-4xl mb-4">◈</div>
              <h3 className="font-display text-3xl font-light mb-3">Thank you.</h3>
              <p className="text-[15px] text-muted leading-relaxed">
                We've received your message and will be in touch within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted/60 block mb-3">
                    First Name
                  </label>
                  <input
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="Alexander"
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted/60 block mb-3">
                    Last Name
                  </label>
                  <input
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Voss"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {[
                { name: 'company', label: 'Company', placeholder: 'Acme Corporation' },
                { name: 'email', label: 'Email', placeholder: 'alex@company.com' },
              ].map((field) => (
                <div key={field.name}>
                  <label className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted/60 block mb-3">
                    {field.label}
                  </label>
                  <input
                    name={field.name}
                    value={form[field.name as keyof FormState]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    type={field.name === 'email' ? 'email' : 'text'}
                    className={inputClass}
                    required
                  />
                </div>
              ))}

              <div>
                <label className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted/60 block mb-3">
                  How Can We Help?
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your vision and challenges..."
                  rows={4}
                  className={`${inputClass} resize-none`}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-ink text-bone font-mono text-[11px] tracking-[0.18em] uppercase py-5 transition-all duration-300 hover:bg-gold hover:text-ink"
              >
                Send Message →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
