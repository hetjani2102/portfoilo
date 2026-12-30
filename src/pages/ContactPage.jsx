import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  ArrowUpRight,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', topic: '', message: '' });
  const [copied, setCopied] = useState('');
  const [sent, setSent] = useState(false);

  const copyValue = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = value;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      form.topic.trim() || `Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Het,\n\n${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="bg-grid-architectural relative min-h-screen overflow-hidden pb-24 pt-32 sm:pt-36"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-96"
        style={{
          background:
            'radial-gradient(ellipse 50% 80% at 15% 15%, rgba(216, 255, 75, 0.09) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl border-b border-[var(--border)] pb-10">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
            Get In Touch
          </div>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
            Let&apos;s build something{' '}
            <span className="font-serif-accent font-normal italic text-[var(--fg-muted)]">
              great.
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
            Have a website, web app, or AI feature idea? Send a message using the form or reach me directly by email or phone.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Details Cards */}
          <div className="space-y-4 lg:col-span-5">
            <div className="card-elevated flex items-center justify-between gap-4 rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Mail size={19} />
                </span>
                <div>
                  <div className="text-xs text-[var(--fg-subtle)]">Email</div>
                  <a href={`mailto:${PROFILE.email}`} className="text-sm font-semibold text-[var(--fg)] hover:text-[var(--accent)] sm:text-base">
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue(PROFILE.email, 'email')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] text-[var(--fg-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                title="Copy email"
              >
                {copied === 'email' ? <Check size={15} /> : <Copy size={14} />}
              </button>
            </div>

            <div className="card-elevated flex items-center justify-between gap-4 rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[#d8ff4b]">
                  <Phone size={19} />
                </span>
                <div>
                  <div className="text-xs text-[var(--fg-subtle)]">Phone</div>
                  <a href={PROFILE.phoneHref} className="text-sm font-semibold text-[var(--fg)] hover:text-[#d8ff4b] sm:text-base">
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue(PROFILE.phone, 'phone')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] text-[var(--fg-muted)] transition-colors hover:border-[#d8ff4b] hover:text-[#d8ff4b]"
                title="Copy phone number"
              >
                {copied === 'phone' ? <Check size={15} /> : <Copy size={14} />}
              </button>
            </div>

            <div className="card-elevated flex items-center gap-4 rounded-2xl p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[var(--fg)]">
                <MapPin size={19} />
              </span>
              <div>
                <div className="text-xs text-[var(--fg-subtle)]">Location</div>
                <div className="text-sm font-semibold text-[var(--fg)] sm:text-base">
                  {PROFILE.location}, India
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="card-elevated group flex items-center justify-between rounded-2xl p-5"
              >
                <span className="inline-flex items-center gap-2 text-sm font-semibold">
                  <GithubIcon size={17} /> GitHub
                </span>
                <ArrowUpRight size={15} className="text-[var(--fg-subtle)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="card-elevated group flex items-center justify-between rounded-2xl p-5"
              >
                <span className="inline-flex items-center gap-2 text-sm font-semibold">
                  <LinkedinIcon size={17} /> LinkedIn
                </span>
                <ArrowUpRight size={15} className="text-[var(--fg-subtle)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="card-elevated space-y-5 rounded-[26px] p-6 sm:p-9 lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              Send a message
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium text-[var(--fg-muted)]">Your Name</span>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[#0b0c0f] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[var(--fg-muted)]">Your Email</span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[#0b0c0f] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-xs font-medium text-[var(--fg-muted)]">Subject</span>
              <input
                type="text"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                placeholder="Website, web app, AI feature, or collaboration"
                className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[#0b0c0f] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[var(--fg-muted)]">Message</span>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about what you'd like to build..."
                className="mt-2 w-full resize-none rounded-xl border border-[var(--border-strong)] bg-[#0b0c0f] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="btn-shimmer group flex w-full items-center justify-center gap-2 rounded-full bg-[#d8ff4b] px-7 py-4 text-sm font-semibold text-[#0a0c08] transition-transform duration-200 hover:scale-[1.01] active:scale-[0.98]"
            >
              {sent ? (
                <>
                  <Check size={16} /> Opening Your Mail App
                </>
              ) : (
                <>
                  Send Message
                  <Send size={15} className="transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
