import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, MapPin, TrendingUp } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="border-t border-line bg-surface-muted/40 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Internships & industry impact"
          description="Hands-on engineering across enterprise agentic AI, BigQuery analytics, ML forecasting, and full-stack Generative AI delivery."
        />

        <div className="relative space-y-6 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-px before:bg-line-strong md:before:left-[23px]">
          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative pl-10 md:pl-14"
            >
              {/* Timeline marker */}
              <span
                className={`absolute left-[9px] top-7 h-3.5 w-3.5 rounded-full border-2 border-surface md:left-[17px] ${
                  idx === 0 ? 'bg-accent ring-4 ring-accent/15' : 'bg-ink-muted'
                }`}
                aria-hidden="true"
              />

              <div className="card-surface rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-bold text-ink">{item.role}</h3>
                      <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-medium text-accent">
                        {item.type}
                      </span>
                    </div>
                    <p className="mt-1 text-base font-semibold text-ink-secondary">
                      {item.company}
                    </p>
                    {item.division && (
                      <p className="mt-0.5 text-sm text-ink-muted">{item.division}</p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-3 text-xs font-medium text-ink-muted sm:flex-col sm:items-end sm:gap-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-surface-muted px-2.5 py-1 font-mono text-ink-secondary">
                      <Calendar className="h-3.5 w-3.5 text-accent" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-3 border-t border-line pt-5">
                  {item.highlights.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink-secondary"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent" />
                      <div className="flex flex-1 flex-wrap items-center gap-x-2.5 gap-y-1.5">
                        <span>{bullet.text}</span>
                        {bullet.metric && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-metric-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-metric">
                            <TrendingUp className="h-3 w-3" />
                            {bullet.metric}
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-line bg-surface-muted/70 px-2.5 py-1 font-mono text-[11px] font-medium text-ink-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
