import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Users } from 'lucide-react';
import { CERTIFICATIONS, LEADERSHIP } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export const Credentials: React.FC = () => {
  return (
    <section id="credentials" className="border-t border-line py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Credentials"
          title="Certifications & leadership"
        />

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="card-surface rounded-2xl p-6 sm:p-8"
          >
            <div className="mb-5 flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Award className="h-4.5 w-4.5" />
              </span>
              <h3 className="text-lg font-bold text-ink">Certifications &amp; Courses</h3>
            </div>

            <ul className="divide-y divide-line">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.title}
                  className="flex items-start justify-between gap-4 py-4 first:pt-1 last:pb-1"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-ink-muted">
                      {cert.kind === 'Certification' ? (
                        <Award className="h-4 w-4 text-metric" />
                      ) : (
                        <BookOpen className="h-4 w-4 text-accent" />
                      )}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink sm:text-[0.95rem]">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted">{cert.issuer}</p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide ${
                      cert.kind === 'Certification'
                        ? 'bg-metric-soft text-metric'
                        : 'bg-surface-muted text-ink-muted'
                    }`}
                  >
                    {cert.kind}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Leadership */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="card-surface rounded-2xl p-6 sm:p-8"
          >
            <div className="mb-5 flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Users className="h-4.5 w-4.5" />
              </span>
              <h3 className="text-lg font-bold text-ink">Leadership &amp; Involvement</h3>
            </div>

            <ul className="space-y-4">
              {LEADERSHIP.map((item) => (
                <li
                  key={item.role}
                  className="rounded-xl border border-line bg-surface-muted/50 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-base font-semibold text-ink">{item.role}</h4>
                    {item.period && (
                      <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-ink-secondary border border-line">
                        {item.period}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-ink-secondary">{item.organization}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
