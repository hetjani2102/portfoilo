import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Layers,
  Code2,
  ShoppingBag,
  Cpu,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  SERVICES,
  MARQUEE_ITEMS,
  PROCESS_STEPS,
  WHY_WORK_WITH_ME,
} from '../data/portfolioData';
import HeroCanvas from '../components/HeroCanvas';
import ProjectCard from '../components/ProjectCard';
import WorldMapCard from '../components/WorldMapCard';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import useDocumentTitle from '../hooks/useDocumentTitle';

const SERVICE_ICONS = [Layers, Code2, ShoppingBag, Cpu];

export default function HomePage() {
  useDocumentTitle('Software Developer');
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ========================= HERO ========================= */}
      <section className="bg-grid-architectural relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-12">
        {/* Zero-cost pure CSS ambient radial glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle 520px at 82% 24%, rgba(216, 255, 75, 0.09) 0%, transparent 72%), radial-gradient(circle 420px at 12% 85%, rgba(169, 214, 34, 0.06) 0%, transparent 72%)',
          }}
        />
        <HeroCanvas />

        <div className="relative z-10 mx-auto w-full max-w-[1380px]">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-7 xl:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.04 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[#121411] px-4 py-1.5 text-xs font-medium text-[var(--fg)]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d8ff4b] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d8ff4b]" />
                </span>
                {PROFILE.availability}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                className="mt-6 font-display text-[clamp(2.7rem,6.6vw,5.7rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-[var(--fg)]"
              >
                Hi, I&apos;m{' '}
                <span className="text-[#d8ff4b]">Het Jani.</span>
                <span className="mt-1 block font-serif-accent text-[clamp(2.4rem,5.8vw,5rem)] font-normal italic leading-[1.03] text-[var(--fg-muted)]">
                  I build websites, web apps &amp; AI tools.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18 }}
                className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg"
              >
                {PROFILE.plainPitch}
              </motion.p>

              {/* Tactile Buttons + World Map */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.25 }}
                className="mt-9 flex flex-wrap items-center gap-3"
              >
                <Link
                  to="/projects"
                  className="btn-shimmer group inline-flex items-center gap-2 rounded-full bg-[#d8ff4b] px-7 py-3.5 text-sm font-semibold text-[#0a0c08] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
                >
                  Explore My Projects
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/about"
                  className="btn-fill-wipe inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[#111310] px-6 py-3.5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[#d8ff4b]/60"
                >
                  About &amp; Skills
                </Link>

                <div className="flex items-center gap-2 pl-1">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub profile"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[#111310] text-[var(--fg-muted)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d8ff4b] hover:text-[#d8ff4b]"
                  >
                    <GithubIcon size={17} />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn profile"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[#111310] text-[var(--fg-muted)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d8ff4b] hover:text-[#d8ff4b]"
                  >
                    <LinkedinIcon size={17} />
                  </a>
                </div>
              </motion.div>

              {/* Global Availability Dotted World Map */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.34 }}
                className="mt-8 w-full max-w-[760px]"
              >
                <WorldMapCard />
              </motion.div>
            </div>

            {/* Right Editorial Portrait Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.14 }}
              className="relative mx-auto w-full max-w-[350px] lg:col-span-5 lg:ml-auto lg:mr-0 xl:col-span-4 xl:max-w-[375px]"
            >
              <div className="card-elevated group relative overflow-hidden rounded-[28px] border-[#d8ff4b]/25 p-2.5">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px]">
                  <img
                    src={PROFILE.photo}
                    alt="Het Jani — Software Developer"
                    className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080908]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                    <div>
                      <div className="text-[11px] font-medium text-[#d8ff4b]">
                        Software Developer
                      </div>
                      <div className="mt-0.5 font-display text-xl font-semibold tracking-tight">
                        {PROFILE.name}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/65 px-2.5 py-1 text-[10px] font-medium">
                      <MapPin size={10} /> Ahmedabad
                    </span>
                  </div>
                </div>
                <div className="mt-2.5 flex items-center justify-between px-2 pb-1 text-[11px] text-[var(--fg-muted)]">
                  <span>Web · Full-Stack · AI</span>
                  <span className="font-mono-tech text-[#d8ff4b]">4 Live Sites</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 3-Card Quick Overview */}
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {PROFILE.quickSummary.map((item) => (
              <div key={item.number} className="card-elevated rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-tech text-[11px] font-semibold text-[#d8ff4b]">
                    {item.number}
                  </span>
                  <h2 className="font-display text-base font-semibold text-[var(--fg)]">
                    {item.title}
                  </h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= MARQUEE ========================= */}
      <div className="overflow-hidden bg-[#0c0e0b] py-4">
        <div className="animate-marquee flex items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10">
              <span className="font-display text-base font-medium tracking-tight text-[var(--fg)]/90 sm:text-lg">
                {item}
              </span>
              <Sparkles size={13} className="shrink-0 text-[#d8ff4b]" />
            </div>
          ))}
        </div>
      </div>

      {/* ========================= FEATURED PROJECTS PREVIEW ========================= */}
      <section className="mx-auto max-w-[1380px] px-5 py-24 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-8 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#d8ff4b]">
              Featured Work
            </div>
            <h2 className="mt-2.5 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Live websites I built
            </h2>
            <p className="mt-3 text-base text-[var(--fg-muted)]">
              Every project below is live on the web — click to inspect full details or open it directly.
            </p>
          </div>
          <Link
            to="/projects"
            className="btn-fill-wipe group inline-flex items-center gap-2 self-start rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-xs font-semibold text-[var(--fg)] sm:self-auto"
          >
            View All Projects
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* ========================= CAPABILITIES SNAPSHOT ========================= */}
      <section className="bg-[#0b0d0a] py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#d8ff4b]">
                What I Build
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
                End-to-end web development
              </h2>
            </div>
            <Link
              to="/about"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#d8ff4b] hover:underline"
            >
              See all skills &amp; tools
              <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((srv, i) => {
              const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length];
              return (
                <div
                  key={srv.code}
                  className="card-elevated flex flex-col justify-between rounded-[22px] p-6 hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[#d8ff4b]">
                        <Icon size={18} />
                      </span>
                      <span className="font-mono-tech text-[11px] text-[var(--fg-subtle)]">
                        {srv.code}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
                      {srv.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                      {srv.plain}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[var(--border)] pt-3.5 text-[11px] font-medium text-[var(--fg-subtle)]">
                    {srv.tools}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================= HOW I WORK (CLIENT PROCESS) ========================= */}
      <section className="bg-[var(--bg)] py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-8 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#d8ff4b]">
                How I Work
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
                From idea to live website
              </h2>
              <p className="mt-3 text-base text-[var(--fg-muted)]">
                A simple, clear 4-step process so working together feels effortless from day one.
              </p>
            </div>
            <Link
              to="/contact"
              className="btn-shimmer group inline-flex items-center gap-2 self-start rounded-full bg-[#d8ff4b] px-6 py-3 text-xs font-semibold text-[#0a0c08] sm:self-auto"
            >
              Start Your Project
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="card-elevated rounded-[22px] p-6">
                <div className="font-mono-tech text-xs font-semibold text-[#d8ff4b]">
                  STEP {item.step}
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Why Work With Me Trust Strip */}
          <div className="mt-10 grid gap-4 rounded-[24px] border border-[var(--border)] bg-[#0f110e] p-6 sm:grid-cols-2 lg:grid-cols-4 lg:p-7">
            {WHY_WORK_WITH_ME.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#d8ff4b]" />
                <div>
                  <div className="font-display text-sm font-semibold text-[var(--fg)]">
                    {item.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
