import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons';
import { SectionHeading } from './SectionHeading';

export const Contact: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback: silent no-op if clipboard unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSentNotice(false);

    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setError('Please fill in your name, email, and message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi Shashin,\n\n${message.trim()}\n\nBest,\n${name.trim()}\n${senderEmail.trim()}`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
  };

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
    <section
      id="contact"
      className="border-t border-line bg-surface-muted/40 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let's build something together"
          description="Open to SDE / Software Engineer opportunities in Full Stack and Generative AI. Reach out directly or compose a quick email below."
        />

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Direct details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="card-surface flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-ink">Direct Contact</h3>

              {/* Email row */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface-muted/50 px-3.5 py-3">
                <a
                  href={PROFILE.emailHref}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-ink hover:text-accent"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition-colors hover:text-ink"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Phone row */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface-muted/50 px-3.5 py-3">
                <a
                  href={PROFILE.phoneHref}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-ink hover:text-accent"
                >
                  <Phone className="h-4 w-4 shrink-0 text-accent" />
                  <span className="font-mono text-[13px]">{PROFILE.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition-colors hover:text-ink"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Location row */}
              <div className="flex items-center gap-3 rounded-xl border border-line bg-surface-muted/50 px-3.5 py-3 text-sm text-ink-secondary">
                <MapPin className="h-4 w-4 shrink-0 text-accent" />
                <span>{PROFILE.location}</span>
              </div>

              {/* Profiles */}
              <div className="pt-2">
                <p className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                  Profiles
                </p>
                <div className="flex flex-col gap-2">
                  {PROFILE.socialLinks
                    .filter((l) => l.id !== 'email')
                    .map((link) => (
                      <a
                        key={link.id}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm transition-colors hover:border-line-strong hover:bg-surface-muted/60"
                      >
                        <span className="flex items-center gap-2.5 font-medium text-ink">
                          <span className="text-ink-muted group-hover:text-accent">
                            {getIcon(link.id)}
                          </span>
                          <span>{link.label}</span>
                        </span>
                        <span className="flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
                          <span className="hidden sm:inline">{link.handle}</span>
                          <ExternalLink className="h-3 w-3" />
                        </span>
                      </a>
                    ))}
                </div>
              </div>
            </div>

            <a
              href={PROFILE.resumeUrl}
              download="Shashin_R_Resume.pdf"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-3 text-sm font-semibold text-canvas transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </motion.div>

          {/* Email Composer */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="card-surface rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="text-lg font-bold text-ink">Send a Quick Email</h3>
            <p className="mt-1 text-sm text-ink-muted">
              Draft your note below — clicking send opens your default mail client pre-addressed to{' '}
              <span className="font-medium text-ink-secondary">{PROFILE.email}</span>.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-ink-secondary"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Kumar"
                    className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-accent focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-ink-secondary"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-accent focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-ink-secondary"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Shashin, we'd love to chat about an SDE role..."
                  className="w-full resize-y rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-accent focus:outline-none"
                  required
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                  {error}
                </p>
              )}

              {sentNotice && (
                <p
                  role="status"
                  className="inline-flex items-center gap-2 rounded-lg bg-metric-soft px-3 py-2 text-xs font-medium text-metric"
                >
                  <Check className="h-3.5 w-3.5" />
                  Opening your email client with your message ready to send.
                </p>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-accent-hover dark:text-slate-950"
                >
                  <Send className="h-4 w-4" />
                  <span>Open in Email Client</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
