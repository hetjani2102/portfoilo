import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  ArrowUpRight,
  ChevronDown,
  Clock,
} from 'lucide-react';
import { PROFILE, PROJECT_TYPES, CLIENT_FAQS } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function ContactPage() {
  useDocumentTitle('Start a Project');

  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [form, setForm] = useState({ name: '', email: '', topic: '', message: '' });
  const [copied, setCopied] = useState('');
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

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
    const subjectText = form.topic.trim()
      ? `${selectedType}: ${form.topic.trim()}`
      : `New ${selectedType} Inquiry from ${form.name.trim() || 'Client'}`;
    const subject = encodeURIComponent(subjectText);
    const body = encodeURIComponent(
      `Hi Het,\n\nProject Type: ${selectedType}\n\n${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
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
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#d8ff4b]">
              Start a Project
            </div>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
              Let&apos;s build something{' '}
              <span className="font-serif-accent font-normal italic text-[var(--fg-muted)]">
                great.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
              Need a website, web app, online store, or AI feature? Pick a project type below and tell me what you have in mind.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[#111310] px-4 py-2 text-xs text-[var(--fg-muted)]">
            <Clock size={14} className="text-[#d8ff4b]" />
            Usually replies within 24 hours
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Direct Contact Cards */}
          <div className="space-y-4 lg:col-span-5">
            <div className="card-elevated flex items-center justify-between gap-4 rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[#d8ff4b]">
                  <Mail size={19} />
                </span>
                <div>
                  <div className="text-xs text-[var(--fg-subtle)]">Email</div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-semibold text-[var(--fg)] hover:text-[#d8ff4b] sm:text-base"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue(PROFILE.email, 'email')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] text-[var(--fg-muted)] transition-colors hover:border-[#d8ff4b] hover:text-[#d8ff4b]"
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
                  <a
                    href={PROFILE.phoneHref}
                    className="text-sm font-semibold text-[var(--fg)] hover:text-[#d8ff4b] sm:text-base"
                  >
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

            <div className="grid grid-cols-2 gap-4 pt-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="card-elevated group flex items-center justify-between rounded-2xl p-5"
              >
                <span className="inline-flex items-center gap-2 text-sm font-semibold">
                  <GithubIcon size={17} /> GitHub
                </span>
                <ArrowUpRight size={15} className="text-[var(--fg-subtle)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#d8ff4b]" />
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
                <ArrowUpRight size={15} className="text-[var(--fg-subtle)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#d8ff4b]" />
              </a>
            </div>
          </div>

          {/* Right Client Project Form */}
          <form onSubmit={handleSubmit} className="card-elevated space-y-5 rounded-[26px] p-6 sm:p-9 lg:col-span-7">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                Tell me about your project
              </h2>
              <p className="mt-1 text-sm text-[var(--fg-muted)]">
                Choose what you need — it takes less than 30 seconds.
              </p>
            </div>

            {/* Project Type Chips */}
            <div>
              <span className="text-xs font-medium text-[var(--fg-muted)]">What do you need?</span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {PROJECT_TYPES.map((type) => {
                  const active = selectedType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedType(type)}
                      className={`rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#d8ff4b] text-[#0a0c08]'
                          : 'border border-[var(--border-strong)] bg-[#0b0d0a] text-[var(--fg-muted)] hover:border-[#d8ff4b]/50 hover:text-[var(--fg)]'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium text-[var(--fg-muted)]">Your Name</span>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[#0b0d0a] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[#d8ff4b] focus:outline-none"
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
                  className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[#0b0d0a] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[#d8ff4b] focus:outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-xs font-medium text-[var(--fg-muted)]">Short Title (optional)</span>
              <input
                type="text"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                placeholder="e.g. Booking website for my business"
                className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[#0b0d0a] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[#d8ff4b] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[var(--fg-muted)]">Project Details</span>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share a quick summary of what you'd like built and when you'd like to launch..."
                className="mt-2 w-full resize-none rounded-xl border border-[var(--border-strong)] bg-[#0b0d0a] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[#d8ff4b] focus:outline-none"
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
                  Send Project Inquiry
                  <Send size={15} className="transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Client FAQ */}
        <div className="mt-20">
          <div className="max-w-xl">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#d8ff4b]">
              Quick Answers
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {CLIENT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="card-elevated overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="font-display text-base font-semibold text-[var(--fg)]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[var(--fg-muted)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#d8ff4b]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[var(--border)] px-5 pb-5 pt-3.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
