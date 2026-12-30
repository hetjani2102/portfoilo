import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Layers,
  Code2,
  ShoppingBag,
  Cpu,
  MapPin,
} from 'lucide-react';
import { PROFILE, SERVICES, SKILL_GROUPS, PROCESS_STEPS } from '../data/portfolioData';
import useDocumentTitle from '../hooks/useDocumentTitle';

const SERVICE_ICONS = [Layers, Code2, ShoppingBag, Cpu];

export default function AboutPage() {
  useDocumentTitle('About & Skills');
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
            'radial-gradient(ellipse 50% 80% at 85% 15%, rgba(216, 255, 75, 0.08) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Intro Grid */}
        <div className="grid items-center gap-12 border-b border-[var(--border)] pb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              About Me
            </div>
            <h1 className="mt-3 font-display text-[clamp(2.4rem,5.6vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
              Building clean web products{' '}
              <span className="font-serif-accent font-normal italic text-[var(--fg-muted)]">
                from start to finish.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
              {PROFILE.summary}
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/[0.03] px-4 py-2 text-xs text-[var(--fg-muted)]">
              <MapPin size={13} className="text-[var(--accent)]" />
              Based in {PROFILE.location}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {PROFILE.stats.map((s) => (
                <div key={s.label} className="card-elevated rounded-2xl p-5">
                  <div className="font-display text-3xl font-semibold text-[var(--accent-bright)]">
                    {s.value}
                  </div>
                  <div className="mt-1.5 text-xs font-semibold text-[var(--fg)]">
                    {s.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--fg-subtle)]">{s.note}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-[340px] lg:col-span-5 lg:ml-auto lg:mr-0">
            <div className="card-elevated overflow-hidden rounded-[28px] p-2.5">
              <img
                src={PROFILE.photo}
                alt="Het Jani"
                className="aspect-[4/5] w-full rounded-[20px] object-cover object-[50%_20%]"
              />
            </div>
          </div>
        </div>

        {/* What I Build */}
        <div className="mt-20">
          <div className="max-w-xl">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              What I Do
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              How I can help with your project
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((srv, i) => {
              const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length];
              return (
                <motion.div
                  key={srv.code}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="card-elevated flex flex-col justify-between rounded-[22px] p-6"
                >
                  <div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon size={18} />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold">{srv.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                      {srv.plain}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[var(--border)] pt-3.5 text-[11px] text-[var(--fg-subtle)]">
                    {srv.tools}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Skills & Technologies */}
        <div className="mt-24">
          <div className="max-w-2xl">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              Skills &amp; Tools
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Technologies I work with
            </h2>
            <p className="mt-2.5 text-base text-[var(--fg-muted)]">
              Grouped clearly by what each part does — from screens users click to databases and AI behind the scenes.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="card-elevated flex flex-col justify-between rounded-[22px] p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[var(--accent)]">
                    <span>{group.subtitle}</span>
                    <span className="font-mono-tech text-[11px] text-[var(--fg-subtle)]">
                      {group.code}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {group.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[var(--border)] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[var(--fg)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Process + CTA */}
        <div className="mt-20">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#d8ff4b]">
            How I Work
          </div>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Clear process from start to launch
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="card-elevated rounded-[22px] p-6">
                <div className="font-mono-tech text-xs font-semibold text-[#d8ff4b]">
                  STEP {item.step}
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="card-elevated mt-20 flex flex-col items-start justify-between gap-6 rounded-[26px] p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h3 className="font-display text-2xl font-semibold sm:text-3xl">
              Want to see these skills in action?
            </h3>
            <p className="mt-1.5 text-sm text-[var(--fg-muted)] sm:text-base">
              Browse my live deployed websites or reach out about your next idea.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="btn-shimmer group inline-flex items-center gap-2 rounded-full bg-[#d8ff4b] px-6 py-3 text-xs font-semibold text-[#0a0c08]"
            >
              See My Projects <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/contact"
              className="btn-fill-wipe inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-6 py-3 text-xs font-medium text-[var(--fg)]"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
