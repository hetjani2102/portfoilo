import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Globe } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';
import useDocumentTitle from '../hooks/useDocumentTitle';

const CATEGORIES = ['All', 'AI / SaaS', 'Full-Stack', 'Marketplace', 'E-Commerce'];

export default function ProjectsPage() {
  useDocumentTitle('Projects');
  const [filter, setFilter] = useState('All');

  const filtered =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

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
            'radial-gradient(ellipse 55% 75% at 45% 0%, rgba(216, 255, 75, 0.08) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[var(--border)] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              Selected Work · 01–0{PROJECTS.length}
            </div>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
              My{' '}
              <span className="font-serif-accent font-normal italic text-[var(--fg-muted)]">
                Projects
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
              Real websites, AI SaaS products, and full-stack apps currently live online. Click any project to open the live website, read how it works, or view available source code on GitHub.
            </p>
          </div>

          {/* Animated Filter Pills */}
          <div className="flex flex-wrap gap-1.5 rounded-full border border-[var(--border)] bg-[#111316]/90 p-1.5">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    active ? 'text-[#0a0b0d]' : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#d8ff4b]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Symmetrical 2x2 Projects Grid */}
        <motion.div layout className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>

        {/* Direct Links Bar */}
        <div className="card-elevated mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl px-6 py-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--fg-muted)]">
            <Globe size={15} className="text-[var(--accent)]" />
            All Live Links:
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium">
            {PROJECTS.map((p) => (
              <a
                key={p.id}
                href={p.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
              >
                {p.liveUrl.replace('https://', '')}
                <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
