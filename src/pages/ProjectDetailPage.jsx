import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { GithubIcon } from '../components/BrandIcons';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const currentIndex = PROJECTS.findIndex((p) => p.id === id);
  const project = currentIndex === -1 ? null : PROJECTS[currentIndex];
  useDocumentTitle(project ? project.title : 'Projects');
  if (!project) return <Navigate to="/projects" replace />;

  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen pb-24 pt-28 sm:pt-32"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 lg:px-12">
        {/* Back Breadcrumb */}
        <Link
          to="/projects"
          className="group inline-flex items-center gap-2 text-xs font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          Back to All Projects
        </Link>

        {/* Header */}
        <div className="mt-8 flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="rounded-full border border-[var(--border-strong)] px-3 py-1 text-[var(--fg-muted)]">
                Project {project.index} · {project.category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d8ff4b]/12 px-3 py-1 text-[#d8ff4b]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d8ff4b]" />
                {project.status} · {project.year}
              </span>
            </div>
            <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
              {project.title}
            </h1>
            <p className="mt-2 text-lg font-medium text-[var(--accent)] sm:text-xl">
              {project.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-shimmer group inline-flex items-center gap-2 rounded-full bg-[#d8ff4b] px-6 py-3.5 text-xs font-semibold text-[#0a0c08] transition-transform hover:scale-[1.03] active:scale-[0.97]"
            >
              Open Live Website
              <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-fill-wipe inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-3.5 text-xs font-medium text-[var(--fg)]"
              >
                <GithubIcon size={14} />
                View Code
              </a>
            )}
          </div>
        </div>

        {/* Big Live Screenshot Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card-elevated mt-10 overflow-hidden rounded-[26px] p-2.5 sm:p-3.5"
        >
          <div className="overflow-hidden rounded-[18px]">
            <img
              src={project.image}
              alt={`${project.title} full live preview`}
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>
        </motion.div>

        {/* Quick Facts Strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <div key={m.k} className="card-elevated rounded-2xl p-5">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
                {m.k}
              </div>
              <div className="mt-1.5 font-display text-xl font-semibold text-[var(--fg)]">
                {m.v}
              </div>
            </div>
          ))}
        </div>

        {/* Plain-English Breakdown */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <div>
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                About This Project
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--fg)]/90 sm:text-lg">
                {project.summary}
              </p>
            </div>

            <div className="border-t border-[var(--border)] pt-8">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                How I Built It
              </h2>
              <ol className="mt-5 space-y-5">
                {project.howIBuiltIt.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] font-mono-tech text-xs font-semibold text-[var(--accent)]">
                      {i + 1}
                    </span>
                    <p className="text-[15px] leading-relaxed text-[var(--fg-muted)]">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="card-elevated rounded-2xl p-6">
              <h2 className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                <CheckCircle2 size={14} /> What Users Can Do
              </h2>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg)]/90">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d8ff4b]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-elevated rounded-2xl p-6">
              <h2 className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                <Code2 size={14} /> Technologies Used
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-[var(--border)] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[var(--fg)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Next Project Card */}
        <Link
          to={`/projects/${nextProject.id}`}
          className="card-elevated group mt-16 flex flex-col items-start justify-between gap-4 rounded-[24px] p-7 sm:flex-row sm:items-center sm:p-9"
        >
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--fg-subtle)]">
              Next Project
            </div>
            <div className="mt-1 font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-[var(--accent-bright)] sm:text-3xl">
              {nextProject.title} — {nextProject.subtitle}
            </div>
          </div>
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d8ff4b] text-[#0a0c08] transition-transform duration-300 group-hover:translate-x-1">
            <ArrowRight size={20} />
          </span>
        </Link>
      </div>
    </motion.div>
  );
}
