import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  eyebrow,
  title,
  description,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    className="mb-10 md:mb-12"
  >
    <div className="mb-3 flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-widest text-accent">
      <span>{index}</span>
      <span className="h-px w-6 bg-accent/40" aria-hidden="true" />
      <span>{eyebrow}</span>
    </div>
    <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h2>
    {description && (
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">{description}</p>
    )}
  </motion.div>
);
