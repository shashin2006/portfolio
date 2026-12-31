import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  const getIcon = (id: string) => {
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
    <footer className="border-t border-line bg-surface py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-base font-bold text-ink">{PROFILE.name}</p>
            <p className="mt-0.5 text-xs text-ink-muted">
              {PROFILE.headline} · {PROFILE.subheadline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-ink-secondary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-muted">
            © {year} {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.
          </p>

          <div className="flex items-center gap-2">
            {PROFILE.socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={link.label}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                {getIcon(link.id)}
              </a>
            ))}

            <a
              href="#home"
              aria-label="Back to top"
              className="ml-2 inline-flex h-8 items-center gap-1 rounded-lg border border-line bg-surface px-2.5 text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
