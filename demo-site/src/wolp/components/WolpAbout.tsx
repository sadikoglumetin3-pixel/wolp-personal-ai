import React from 'react';
import { motion } from 'framer-motion';
import { CompanyStat, ContentSection } from '../types';
import { wolpStyles } from '../styles';
import { useReducedMotion } from '../hooks/useReducedMotion';

export interface WolpAboutProps {
  section: ContentSection;
  stats: CompanyStat[];
}

export function WolpAbout({ section, stats }: WolpAboutProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="scroll-mt-24 border-t border-white/10 bg-black py-20 sm:py-24">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:px-8">
        <div>
          <p className={wolpStyles.sectionEyebrow}>Hakkımızda</p>
          <h2 className={wolpStyles.sectionTitle}>{section.title}</h2>
          <p className={`${wolpStyles.sectionLead} max-w-2xl`}>{section.description}</p>

          <div className="mt-8 space-y-4 text-sm leading-6 text-white/70">
            {section.highlights?.map((highlight) => (
              <p key={highlight}>{highlight}</p>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {stats.map((stat, index) => {
            const tile = (
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-4xl font-semibold tracking-tight text-white">{stat.value}</p>
                <p className="mt-2 text-sm font-medium text-white/85">{stat.label}</p>
                <p className="mt-3 text-sm leading-6 text-white/60">{stat.description}</p>
              </div>
            );

            if (prefersReducedMotion) {
              return <div key={stat.label}>{tile}</div>;
            }

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: index * 0.07, ease: 'easeOut' }}
              >
                {tile}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
