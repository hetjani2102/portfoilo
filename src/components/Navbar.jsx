import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState('');
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setTime(formatted.toUpperCase());
      } catch {
        setTime('IST');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 border-0 transition-[padding,background-color] duration-300 ${
          scrolled ? 'glass-header pb-6 pt-3' : 'py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d8ff4b] font-display text-sm font-bold text-[#0a0c08] transition-transform duration-200 group-hover:rotate-[-4deg] group-hover:scale-105">
              {PROFILE.shortName}
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-semibold tracking-tight text-[var(--fg)]">
                {PROFILE.name}
              </span>
              <span className="mt-1 font-mono-tech text-[10px] text-[var(--fg-muted)]">
                {PROFILE.location.split(',')[0]} · {time || 'IST'}
              </span>
            </div>
          </Link>

          {/* Desktop Route Tabs with sliding layoutId active indicator */}
          <nav
            className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-[#111310] p-1.5 md:flex"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative rounded-full px-5 py-2 text-xs font-medium transition-colors duration-200 ${
                    isActive ? 'text-[#0a0b0d]' : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#d8ff4b]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right CTA */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/contact"
              className="btn-shimmer group hidden items-center gap-1.5 rounded-full bg-[var(--fg)] px-4 py-2.5 text-xs font-semibold text-[#0a0b0d] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97] sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[#131518] text-[var(--fg)] md:hidden"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#080908] px-6 py-6 text-[var(--fg)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-5">
              <span className="font-display text-base font-semibold">{PROFILE.name}</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)]"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="flex flex-col divide-y divide-[var(--border)]">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i, duration: 0.35 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) =>
                      `flex items-baseline justify-between py-5 font-display text-3xl font-semibold tracking-tight ${
                        isActive ? 'text-[var(--accent)]' : 'text-[var(--fg)]'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    <span className="font-mono-tech text-xs text-[var(--fg-subtle)]">
                      0{i + 1}
                    </span>
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-3 border-t border-[var(--border)] pt-5">
              <Link
                to="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#d8ff4b] px-6 py-3.5 text-sm font-semibold text-[#0a0c08]"
              >
                Let&apos;s Talk <ArrowUpRight size={15} />
              </Link>
              <div className="flex items-center justify-between text-xs text-[var(--fg-muted)]">
                <span>{PROFILE.email}</span>
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
