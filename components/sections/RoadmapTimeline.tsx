'use client';

import { motion } from 'framer-motion';
import { useT } from '@/lib/i18n';

const PHASES = [
  {
    n: 1,
    dateKey: 'home.roadmap.phase1.date',
    titleKey: 'home.roadmap.phase1.title',
    descKey: 'home.roadmap.phase1.desc',
    accent: true,
  },
  {
    n: 2,
    dateKey: 'home.roadmap.phase2.date',
    titleKey: 'home.roadmap.phase2.title',
    descKey: 'home.roadmap.phase2.desc',
  },
  {
    n: 3,
    dateKey: 'home.roadmap.phase3.date',
    titleKey: 'home.roadmap.phase3.title',
    descKey: 'home.roadmap.phase3.desc',
  },
  {
    n: 4,
    dateKey: 'home.roadmap.phase4.date',
    titleKey: 'home.roadmap.phase4.title',
    descKey: 'home.roadmap.phase4.desc',
  },
];

export function RoadmapTimeline() {
  const t = useT();
  return (
    <section className="container-wide py-16 md:py-20">
      <div className="max-w-2xl mb-12">
        <p className="text-xs uppercase tracking-[0.18em] text-gold font-medium mb-3">
          {t('home.roadmap.eyebrow')}
        </p>
        <h2 className="text-balance">{t('home.roadmap.title')}</h2>
      </div>

      {/* Desktop — horizontal */}
      <div className="hidden lg:block relative">
        <div className="absolute left-8 right-8 top-[60px] h-px bg-ink-line" aria-hidden />
        <div className="grid grid-cols-4 gap-4 relative">
          {PHASES.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.1, ease: 'easeOut' }}
              className="relative pt-24 px-2"
            >
              <div
                className={`absolute left-1/2 -translate-x-1/2 top-12 h-6 w-6 rounded-full border-[3px] border-bg flex items-center justify-center font-serif text-[11px] font-bold ${
                  p.accent ? 'bg-gold text-white shadow-card' : 'bg-bg-white text-ink-muted border-ink-line'
                }`}
              >
                {p.n}
              </div>
              <div className={`font-serif font-semibold text-sm ${p.accent ? 'text-gold' : 'text-ink-muted'} uppercase tracking-wide mb-2`}>
                {t(p.dateKey)}
              </div>
              <div className="font-serif font-semibold text-lg text-ink leading-tight mb-2">
                {t(p.titleKey)}
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">
                {t(p.descKey)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile / tablet — vertical */}
      <div className="lg:hidden relative pl-8">
        <div className="absolute left-[14px] top-2 bottom-2 w-px bg-ink-line" aria-hidden />
        <div className="space-y-8">
          {PHASES.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative"
            >
              <div
                className={`absolute -left-8 top-0.5 h-7 w-7 rounded-full border-[3px] border-bg flex items-center justify-center font-serif text-xs font-bold ${
                  p.accent ? 'bg-gold text-white shadow-card' : 'bg-bg-white text-ink-muted border-ink-line'
                }`}
              >
                {p.n}
              </div>
              <div className={`font-serif font-semibold text-sm ${p.accent ? 'text-gold' : 'text-ink-muted'} uppercase tracking-wide mb-1`}>
                {t(p.dateKey)}
              </div>
              <div className="font-serif font-semibold text-lg text-ink leading-tight mb-1">
                {t(p.titleKey)}
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">
                {t(p.descKey)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
