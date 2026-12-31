import React from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const iconByGroup: Record<string, React.ReactNode> = {
  languages: <Code2 className="h-4 w-4" />,
  genai: <BrainCircuit className="h-4 w-4" />,
  backend: <Server className="h-4 w-4" />,
  frontend: <Layout className="h-4 w-4" />,
  'data-cloud': <Database className="h-4 w-4" />,
  ml: <Cpu className="h-4 w-4" />,
  tools: <Wrench className="h-4 w-4" />,
};

export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="border-t border-line bg-surface-muted/40 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Technical Stack"
          title="Skills & core engineering domains"
          description="Grouped cleanly by layer — covering full-stack web engineering, agentic AI orchestration, vector retrieval, cloud analytics, and ML forecasting."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className={`card-surface rounded-2xl p-5 sm:p-6 ${
                group.id === 'genai' ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  {iconByGroup[group.id] || <Code2 className="h-4 w-4" />}
                </span>
                <div>
                  <h3 className="text-base font-bold text-ink">{group.title}</h3>
                  <p className="text-xs text-ink-muted">{group.description}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-line bg-surface-muted/80 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent/40 hover:bg-accent-soft/50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
