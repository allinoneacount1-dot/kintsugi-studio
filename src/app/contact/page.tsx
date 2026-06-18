'use client';

import { useState, type FormEvent } from 'react';
import ScrollReveal from '@/components/ScrollReveal';
import MagneticButton from '@/components/MagneticButton';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
        }),
      });

      const result = await res.json();

      if (res.ok) {
        setStatus('success');
        setMessage(result.message);
        form.reset();
      } else {
        setStatus('error');
        setMessage(result.error || 'Something went wrong.');
      }
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  }

  return (
    <section className="pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <p className="text-xs tracking-[0.3em] uppercase text-clay mb-4">Contact</p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h1 className="font-display text-display-xl text-ink mb-6 text-balance">
            Start a
            <br />
            <span className="text-clay">conversation.</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-warmgray text-lg max-w-xl mb-16 leading-relaxed">
            Tell us about your project, your vision, or the cracks in your story that
            could become golden. We&apos;ll respond within 48 hours.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          {/* Form */}
          <ScrollReveal delay={300} className="md:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div>
                <label htmlFor="name" className="block text-sm text-ink mb-2 tracking-wider uppercase">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  aria-required="true"
                  className="w-full bg-transparent border border-ink/20 px-4 py-3 text-ink text-sm focus:outline-none focus:border-gold transition-colors duration-300"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm text-ink mb-2 tracking-wider uppercase">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  aria-required="true"
                  className="w-full bg-transparent border border-ink/20 px-4 py-3 text-ink text-sm focus:outline-none focus:border-gold transition-colors duration-300"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-ink mb-2 tracking-wider uppercase">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  aria-required="true"
                  className="w-full bg-transparent border border-ink/20 px-4 py-3 text-ink text-sm focus:outline-none focus:border-gold transition-colors duration-300 resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <div className="pt-2">
                <MagneticButton type="submit" variant="primary" className="w-full md:w-auto">
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                </MagneticButton>
              </div>

              {/* Status messages */}
              {status === 'success' && (
                <div className="bg-gold/10 border border-gold/20 p-4" role="alert" aria-live="polite">
                  <p className="text-ink text-sm">{message}</p>
                </div>
              )}
              {status === 'error' && (
                <div className="bg-clay/10 border border-clay/20 p-4" role="alert" aria-live="assertive">
                  <p className="text-ink text-sm">{message}</p>
                </div>
              )}
            </form>
          </ScrollReveal>

          {/* Contact info */}
          <ScrollReveal delay={400} className="md:col-span-2">
            <div className="space-y-10 pt-2">
              <div>
                <h3 className="font-display text-lg text-ink mb-3">Studio</h3>
                <p className="text-warmgray text-sm leading-relaxed">
                  Kintsugi Studio
                  <br />
                  2-18-8 Jingumae, Shibuya-ku
                  <br />
                  Tokyo, Japan 150-0001
                </p>
              </div>

              <div>
                <h3 className="font-display text-lg text-ink mb-3">Connect</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="mailto:hello@kintsugi.studio" className="text-sm text-clay hover:text-gold transition-colors duration-300">
                      hello@kintsugi.studio
                    </a>
                  </li>
                  <li>
                    <a href="https://twitter.com/kintsugi" target="_blank" rel="noopener noreferrer" className="text-sm text-warmgray hover:text-clay transition-colors duration-300">
                      Twitter
                    </a>
                  </li>
                  <li>
                    <a href="https://instagram.com/kintsugi" target="_blank" rel="noopener noreferrer" className="text-sm text-warmgray hover:text-clay transition-colors duration-300">
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a href="https://linkedin.com/company/kintsugi" target="_blank" rel="noopener noreferrer" className="text-sm text-warmgray hover:text-clay transition-colors duration-300">
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-display text-lg text-ink mb-3">General Inquiries</h3>
                <p className="text-warmgray text-sm leading-relaxed">
                  For general questions, partnerships, or press:
                </p>
                <a href="mailto:press@kintsugi.studio" className="text-sm text-clay hover:text-gold transition-colors duration-300">
                  press@kintsugi.studio
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}