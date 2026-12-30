import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-[var(--border)] bg-[#0b0d0a]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-56"
        style={{
          background:
            'radial-gradient(ellipse 55% 80% at 50% 0%, rgba(216, 255, 75, 0.11) 0%, transparent 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 pb-10 pt-16 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-[var(--border)] pb-12 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              Let&apos;s work together
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Have a project idea?{' '}
              <span className="font-serif-accent font-normal italic text-[var(--fg-muted)]">
                Let&apos;s build it.
              </span>
            </h2>
          </div>

          <Link
            to="/contact"
            className="btn-shimmer group inline-flex items-center gap-2 rounded-full bg-[#d8ff4b] px-7 py-3.5 text-sm font-semibold text-[#0a0c08] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
          >
            Start a Conversation
            <ArrowUpRight
              size={16}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="mt-12 grid gap-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#d8ff4b] font-display text-xs font-bold text-[#0a0c08]">
                {PROFILE.shortName}
              </span>
              <span className="font-display text-base font-semibold">{PROFILE.name}</span>
            </div>
            <p className="mt-3 leading-relaxed text-[var(--fg-muted)]">
              Software Developer crafting fast, easy-to-use websites, full-stack web apps, and AI-powered features.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-[var(--fg-subtle)]">
              <MapPin size={12} /> {PROFILE.location}
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
              Pages
            </div>
            <ul className="mt-3.5 space-y-2.5 text-[var(--fg-muted)]">
              <li><Link to="/" className="transition-colors hover:text-[var(--accent)]">Home</Link></li>
              <li><Link to="/projects" className="transition-colors hover:text-[var(--accent)]">Projects</Link></li>
              <li><Link to="/about" className="transition-colors hover:text-[var(--accent)]">About &amp; Skills</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-[var(--accent)]">Contact</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
              Live Websites
            </div>
            <ul className="mt-3.5 space-y-2.5 text-[var(--fg-muted)]">
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-[var(--accent)]"
                  >
                    {p.title}
                    <ArrowUpRight size={12} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
              Connect
            </div>
            <ul className="mt-3.5 space-y-2.5 text-[var(--fg-muted)]">
              <li>
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]">
                  <GithubIcon size={14} /> GitHub
                </a>
              </li>
              <li>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]">
                  <LinkedinIcon size={14} /> LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]">
                  <Mail size={14} /> {PROFILE.email}
                </a>
              </li>
              <li>
                <a href={PROFILE.phoneHref} className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]">
                  <Phone size={14} /> {PROFILE.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--fg-subtle)] sm:flex-row sm:items-center">
          <span>© 2026 {PROFILE.name}. Built with React, Vite &amp; Framer Motion.</span>
          <span className="font-mono-tech text-[11px]">Ahmedabad, India</span>
        </div>
      </div>
    </footer>
  );
}
