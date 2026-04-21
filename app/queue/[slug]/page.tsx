'use client';

import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, ArrowRight, Plug, Sparkles, Target, ChevronLeft } from 'lucide-react';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { ComingSoon } from '@/components/sections/ComingSoon';
import { getModuleBySlug } from '@/lib/data/modules';
import { QUEUE_DETAILS } from '@/lib/data/queue_details';
import { useT } from '@/lib/i18n';

export default function QueueModulePage() {
  const params = useParams<{ slug: string }>();
  const t = useT();
  const meta = getModuleBySlug(params.slug);
  const detail = QUEUE_DETAILS[params.slug];

  if (!meta) return notFound();

  // Fallback for slugs without detail (shouldn't happen, but safe)
  if (!detail) {
    return (
      <ComingSoon
        title={t(meta.titleKey)}
        subtitle={t(meta.descKey)}
        stage={t(meta.phase)}
        backHref="/modules"
        backLabel={t('bc.modules')}
      />
    );
  }

  return (
    <>
      {/* HERO */}
      <section className="relative band-navy text-white overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-50 pointer-events-none" />
        <div className="container-wide relative py-14 md:py-20">
          <nav className="flex items-center gap-1 text-sm text-white/65 mb-6">
            <Link href="/" className="hover:text-gold-light transition-colors">{t('bc.home')}</Link>
            <ChevronLeft className="h-3.5 w-3.5 rotate-180" />
            <Link href="/modules" className="hover:text-gold-light transition-colors">{t('bc.modules')}</Link>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-[1fr_auto] gap-8 items-start"
          >
            <div>
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <Badge variant="queue">{t('ui.queue-phase')}</Badge>
                <Badge variant="outline" className="border-white/30 text-white/85">
                  <Clock className="h-3 w-3" /> {t(meta.phase)}
                </Badge>
              </div>
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight text-balance">
                {t(meta.titleKey)}
              </h1>
              <p className="mt-4 text-lg md:text-xl text-white/80 leading-relaxed max-w-3xl">
                {t(meta.descKey)}
              </p>
            </div>

            <div className="h-20 w-20 md:h-24 md:w-24 rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold-light shrink-0 self-start">
              <Icon name={meta.iconName} className="h-10 w-10 md:h-12 md:w-12" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* KPI strip (if present) */}
      {detail.kpi && detail.kpi.length > 0 && (
        <section className="bg-bg-band border-b border-ink-line">
          <div className="container-wide py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            {detail.kpi.map((k, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
              >
                <div className="text-xs uppercase tracking-wider text-ink-muted mb-1">{k.label}</div>
                <div className="font-serif text-3xl md:text-4xl font-semibold text-gold">{k.value}</div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Features + Integrations */}
      <section className="container-wide py-14 md:py-20 grid lg:grid-cols-[1.5fr_1fr] gap-8 lg:gap-12">
        <div>
          <div className="flex items-center gap-2 mb-5">
            <Target className="h-5 w-5 text-gold" />
            <h2 className="font-serif text-2xl md:text-3xl font-semibold">Ключевая функциональность</h2>
          </div>
          <ul className="space-y-3">
            {detail.features.map((f, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="flex items-start gap-3 p-4 rounded-xl bg-bg-white border border-ink-line hover:border-gold hover:shadow-card transition-all"
              >
                <div className="h-7 w-7 rounded-lg bg-success/10 text-success flex items-center justify-center shrink-0">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <span className="text-sm md:text-base text-ink leading-relaxed">{f}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <div>
          <div className="sticky top-24 space-y-5">
            <Card padding="lg">
              <div className="flex items-center gap-2 mb-4">
                <Plug className="h-5 w-5 text-gold" />
                <CardTitle>Интеграции</CardTitle>
              </div>
              <div className="space-y-2">
                {detail.integrations.map((integ, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-sm text-ink py-2 border-b border-ink-line last:border-0">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    <span>{integ}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card padding="lg" tone="gold">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="h-5 w-5 text-gold-dark" />
                <CardTitle className="text-[15px]">Международный ориентир</CardTitle>
              </div>
              <p className="text-sm text-ink leading-relaxed">{detail.successCase}</p>
            </Card>

            <Card padding="lg" tone="navy" className="text-white">
              <CardTitle className="text-white">Фаза запуска</CardTitle>
              <div className="mt-2 font-serif text-3xl font-semibold text-gold-light">
                {t(meta.phase)}
              </div>
              <CardDescription className="text-white/70 mt-3">
                Модули общей очереди равны по значимости приоритетным. Порядок определён сложностью интеграций и зрелостью инфраструктуры.
              </CardDescription>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative hero-glow text-white overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-40 pointer-events-none" />
        <div className="container-prose relative py-16 md:py-20 text-center">
          <h2 className="text-white text-balance">Готовы обсудить модуль в пилоте?</h2>
          <p className="mt-3 text-lg text-white/75 max-w-xl mx-auto">
            Открытое обсуждение прототипа запланировано на август 2026 года.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/modules">
              <Button size="lg" variant="outline-white" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Все модули
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg">О платформе</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
