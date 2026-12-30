import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('Page Not Found');

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="bg-grid-architectural flex min-h-[82vh] items-center justify-center px-5 pb-20 pt-28"
    >
      <div className="mx-auto max-w-xl text-center">
        <div className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-[#d8ff4b]">
          Error 404
        </div>
        <h1 className="mt-3 font-display text-[clamp(3.2rem,9vw,6.5rem)] font-semibold leading-none tracking-[-0.04em]">
          Page not found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--fg-muted)]">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Head back to explore my live projects.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#d8ff4b] px-6 py-3.5 text-sm font-semibold text-[#0a0c08]"
          >
            <ArrowLeft size={15} /> Back to Home
          </Link>
          <Link
            to="/projects"
            className="btn-fill-wipe inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-6 py-3.5 text-sm font-medium text-[var(--fg)]"
          >
            View Projects <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
