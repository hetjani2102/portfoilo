import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

export default function ProjectCard({ project, featured = false }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className={`group card-elevated relative flex flex-col overflow-hidden rounded-[24px] ${
        featured ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
      }`}
    >
      {/* Screenshot Preview */}
      <Link
        to={`/projects/${project.id}`}
        className={`relative block overflow-hidden ${
          featured ? 'aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[410px]' : 'aspect-[16/10]'
        }`}
        style={{ backgroundColor: project.accentBg }}
      >
        <img
          src={project.image}
          alt={`Screenshot of ${project.title} — ${project.subtitle}`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080908]/75 via-transparent to-[#080908]/15 transition-opacity duration-300 group-hover:opacity-60" />

        {/* Subtle sheen sweep on card hover */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />

        {/* Top badges */}
        <div className="pointer-events-none absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-black/75 px-3 py-1 text-[11px] font-medium text-white">
            {project.category}
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1 text-[11px] font-medium text-white">
            <span className="h-2 w-2 rounded-full bg-[#d8ff4b]" />
            {project.status}
          </span>
        </div>

        {/* Bottom subtle overlay label on hover */}
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-medium text-white/90">
          <span className="font-mono-tech text-[11px] text-white/75">
            {project.liveUrl.replace('https://', '')}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-black/65 px-3 py-1 transition-transform duration-300 group-hover:translate-x-0.5">
            View Case Study <ArrowRight size={12} />
          </span>
        </div>
      </Link>

      {/* Details */}
      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
          featured ? 'lg:col-span-5 lg:p-9' : ''
        }`}
      >
        <div>
          <div className="flex items-center justify-between font-mono-tech text-[11px] text-[var(--fg-subtle)]">
            <span>PROJECT {project.index}</span>
            <span>{project.year}</span>
          </div>

          <Link to={`/projects/${project.id}`} className="mt-2.5 block">
            <h3
              className={`font-display font-semibold tracking-[-0.03em] text-[var(--fg)] transition-colors group-hover:text-[var(--accent-bright)] ${
                featured ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-[1.75rem]'
              }`}
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[var(--accent)]">
              {project.subtitle}
            </p>
          </Link>

          <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[15px]">
            {project.whatItIs}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.slice(0, featured ? 7 : 5).map((item) => (
              <span
                key={item}
                className="rounded-lg border border-[var(--border)] bg-white/[0.03] px-2.5 py-1 text-[11px] text-[var(--fg-muted)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Crisp Tactile Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-5">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-shimmer group/btn inline-flex items-center gap-1.5 rounded-full bg-[#d8ff4b] px-4 py-2.5 text-xs font-semibold text-[#0a0c08] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
          >
            Live Site
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
            />
          </a>

          <Link
            to={`/projects/${project.id}`}
            className="btn-fill-wipe group/link inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2.5 text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)]/60"
          >
            Full Details
            <ArrowRight
              size={13}
              className="transition-transform duration-200 group-hover/link:translate-x-0.5"
            />
          </Link>

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} source code on GitHub`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3.5 py-2.5 text-xs text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
            >
              <GithubIcon size={13} />
              Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
