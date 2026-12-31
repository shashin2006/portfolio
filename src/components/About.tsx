import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Target } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="Engineering full-stack & AI systems with measurable impact"
        />

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="card-surface rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <p className="font-display text-lg font-semibold leading-snug text-ink sm:text-xl">
              {PROFILE.aboutLead}
            </p>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-secondary">
              {PROFILE.aboutBody.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-line pt-6 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 rounded-lg bg-accent-soft p-1.5 text-accent">
                  <Target className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-ink-muted">Target Roles</p>
                  <p className="text-sm font-semibold text-ink">SDE · Full Stack &amp; GenAI</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 rounded-lg bg-accent-soft p-1.5 text-accent">
                  <Briefcase className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-ink-muted">Recent Experience</p>
                  <p className="text-sm font-semibold text-ink">Ford GTBC · Sinthan AI</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 rounded-lg bg-accent-soft p-1.5 text-accent">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-ink-muted">Based In</p>
                  <p className="text-sm font-semibold text-ink">Chennai, India</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="card-surface flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>

              <h3 className="text-xl font-bold text-ink">{PROFILE.education.degree}</h3>
              <p className="mt-1.5 text-sm font-medium text-ink-secondary">
                {PROFILE.education.institution}
              </p>
              <p className="mt-0.5 text-sm text-ink-muted">{PROFILE.education.location}</p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-line pt-5">
              <div className="rounded-xl bg-surface-muted px-4 py-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Expected Grad
                </p>
                <p className="mt-1 font-mono text-xl font-bold text-ink">
                  {PROFILE.education.expectedGraduation}
                </p>
              </div>
              <div className="rounded-xl bg-surface-muted px-4 py-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  CGPA
                </p>
                <p className="mt-1 font-mono text-xl font-bold text-metric">
                  {PROFILE.education.cgpa}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
