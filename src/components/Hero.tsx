import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Eye, Mail, MapPin } from 'lucide-react';
import { IMPACT_METRICS, PROFILE } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons';

interface HeroProps {
  onOpenResume: () => void;
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const getSocialIcon = (id: string) => {
    switch (id) {
      case 'linkedin':
        return <LinkedInIcon className="h-4 w-4" />;
      case 'github':
        return <GitHubIcon className="h-4 w-4" />;
      case 'leetcode':
        return <LeetCodeIcon className="h-4 w-4" />;
      default:
        return <Mail className="h-4 w-4" />;
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-line pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Subtle dotted architectural backdrop */}
      <div
        className="hero-grid-bg pointer-events-none absolute inset-0 opacity-35 dark:opacity-20 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
        aria-hidden="true"
      />
      {/* Gentle ambient glow */}
      <div
        className="pointer-events-none absolute -top-28 right-1/4 h-72 w-72 rounded-full bg-accent/10 blur-3xl dark:bg-accent/15"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-secondary shadow-xs"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{PROFILE.availability}</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.06}
              className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.12}
              className="mt-3 font-display text-xl font-semibold text-accent sm:text-2xl"
            >
              {PROFILE.headline} <span className="text-ink-muted font-normal">·</span>{' '}
              <span className="text-ink-secondary">{PROFILE.subheadline}</span>
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.18}
              className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-[1.0625rem]"
            >
              {PROFILE.summary}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.24}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-hover dark:text-slate-950"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-line-strong bg-surface px-5 py-3 text-sm font-semibold text-ink shadow-xs transition-all hover:border-accent/50 hover:bg-surface-muted"
              >
                <Eye className="h-4 w-4 text-accent" />
                <span>View Resume</span>
              </button>

              <a
                href={PROFILE.resumeUrl}
                download="Shashin_R_Resume.pdf"
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-3 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink"
              >
                <Download className="h-4 w-4" />
                <span>PDF</span>
              </a>
            </motion.div>

            {/* Social Links Bar */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.3}
              className="mt-7 flex flex-wrap items-center gap-2.5"
            >
              {PROFILE.socialLinks.map((link) => {
                const isExternal = link.href.startsWith('http');
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-medium text-ink-secondary transition-all hover:border-line-strong hover:text-ink"
                    aria-label={`${link.label}: ${link.handle}`}
                  >
                    <span className="text-ink-muted">{getSocialIcon(link.id)}</span>
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[340px] lg:col-span-5 lg:max-w-[360px] lg:justify-self-end"
          >
            <div className="card-surface overflow-hidden rounded-2xl p-2.5">
              {/* Soft studio backdrop blends the white portrait cleanly in both themes */}
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-gradient-to-b from-white via-white to-slate-100 ring-1 ring-inset ring-slate-200/70">
                <img
                  src={PROFILE.avatarUrl}
                  alt="Portrait of Shashin R"
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between px-1.5 py-1">
                <div className="flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  <span>{PROFILE.location}</span>
                </div>
                <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-medium text-accent">
                  Ford GTBC
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Verified Impact Metrics Strip */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.34}
          className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-14 lg:grid-cols-4"
        >
          {IMPACT_METRICS.map((item) => (
            <div
              key={item.label}
              className="card-surface rounded-xl px-4 py-4 sm:px-5"
            >
              <p className="font-mono text-2xl font-bold tracking-tight text-metric sm:text-[1.75rem]">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">{item.label}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">{item.context}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
