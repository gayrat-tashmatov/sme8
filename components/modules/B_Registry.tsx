'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Filter, CheckCircle2, XCircle, Sparkles, ArrowRight, Fingerprint,
  Eye, EyeOff, Wallet, GraduationCap, Users2, ShieldCheck, MessageCircle,
  ScrollText, Award, Coins, BookMarked,
} from 'lucide-react';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { ProgressBar } from '@/components/ui/Progress';
import { useStore } from '@/lib/store';
import { MEASURES, MEASURE_TYPES, MEASURE_INDUSTRIES } from '@/lib/data/measures';
import { PERSONAS, type Persona } from '@/lib/data/personas';
import { cn } from '@/lib/cn';
import type { Measure } from '@/lib/types';

// ════════════════════════════════════════════════════════════════════
// Top-level: choose mode by store role
// ════════════════════════════════════════════════════════════════════
export function B_Registry() {
  const role = useStore((s) => s.role);
  const setRole = useStore((s) => s.setRole);
  const isGuest = role === 'guest';

  return (
    <section className="container-wide py-10 md:py-14 space-y-6">
      {/* Mode toggle band — always visible to highlight the difference */}
      <Card padding="md" className="border-gold/25 bg-gold-soft/30">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className={cn('h-10 w-10 rounded-lg flex items-center justify-center shrink-0',
              isGuest ? 'bg-ink-line text-ink-muted' : 'bg-gold text-white')}>
              {isGuest ? <EyeOff className="h-5 w-5" /> : <Fingerprint className="h-5 w-5" />}
            </div>
            <div className="min-w-0">
              <div className="text-xs uppercase tracking-wider text-gold font-semibold">
                Текущий режим
              </div>
              <div className="font-serif text-[15px] text-ink leading-snug">
                {isGuest
                  ? 'Без авторизации — общий каталог 885 инструментов'
                  : 'После авторизации — точечные меры по профилю'}
              </div>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            {isGuest ? (
              <Button size="sm" leftIcon={<Fingerprint className="h-4 w-4" />} onClick={() => setRole('entrepreneur')}>
                Войти через OneID — посмотреть точечные меры
              </Button>
            ) : (
              <Button size="sm" variant="ghost" leftIcon={<EyeOff className="h-4 w-4" />} onClick={() => setRole('guest')}>
                Посмотреть гостевой каталог
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Mode-specific view */}
      {isGuest ? <GuestView /> : <AuthorisedView />}
    </section>
  );
}

// ════════════════════════════════════════════════════════════════════
// GUEST VIEW — full catalog with category badges (slide 20)
// ════════════════════════════════════════════════════════════════════
function GuestView() {
  const [query, setQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<'all' | 'financial' | 'non-financial'>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterIndustry, setFilterIndustry] = useState<string>('all');

  const filtered = useMemo(() => MEASURES.filter((m) => {
    if (filterCategory !== 'all' && m.category !== filterCategory) return false;
    if (filterType !== 'all' && m.type !== filterType) return false;
    if (filterIndustry !== 'all' && m.industry !== filterIndustry && m.industry !== 'all') return false;
    if (query && !m.titleKey.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  }), [query, filterCategory, filterType, filterIndustry]);

  const finCount    = MEASURES.filter((m) => m.category === 'financial').length;
  const nonFinCount = MEASURES.filter((m) => m.category === 'non-financial').length;

  return (
    <div className="grid lg:grid-cols-[1fr_320px] gap-6">
      {/* Left: search + filters + list */}
      <div>
        <div className="surface-card p-4 mb-4">
          {/* Search */}
          <div className="relative mb-3">
            <Search className="h-4 w-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Поиск: «субсидия на хлопок», «льготный кредит для кафе», «грант IT»…'
              className="w-full pl-9 pr-3 h-11 rounded-lg border border-ink-line bg-bg-white text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30"
            />
          </div>

          {/* Category pills */}
          <div className="flex gap-2 mb-3">
            <CategoryPill active={filterCategory === 'all'}            onClick={() => setFilterCategory('all')}>
              Все ({MEASURES.length})
            </CategoryPill>
            <CategoryPill active={filterCategory === 'financial'}      onClick={() => setFilterCategory('financial')}      tone="gold">
              Финансовые ({finCount})
            </CategoryPill>
            <CategoryPill active={filterCategory === 'non-financial'}  onClick={() => setFilterCategory('non-financial')}  tone="blue">
              Нефинансовые ({nonFinCount})
            </CategoryPill>
          </div>

          {/* Secondary filters */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            <Select
              label=""
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              options={[
                { value: 'all',          label: 'Тип меры' },
                { value: 'subsidy',      label: 'Субсидии' },
                { value: 'loan',         label: 'Льготные кредиты' },
                { value: 'benefit',      label: 'Налоговые льготы' },
                { value: 'grant',        label: 'Гранты' },
                { value: 'consulting',   label: 'Консультации' },
                { value: 'training',     label: 'Обучение' },
                { value: 'export-help',  label: 'Экспортная помощь' },
                { value: 'partner-matching', label: 'Подбор партнёра' },
                { value: 'certification', label: 'Сертификация' },
                { value: 'legal-help',   label: 'Юр. помощь' },
              ]}
            />
            <Select
              label=""
              value={filterIndustry}
              onChange={(e) => setFilterIndustry(e.target.value)}
              options={Object.entries(MEASURE_INDUSTRIES).map(([v, l]) => ({ value: v, label: l }))}
            />
            <div className="text-xs text-ink-muted self-center text-right">
              Показано <strong className="text-ink">{filtered.length}</strong> из {MEASURES.length}
            </div>
          </div>
        </div>

        {/* Measure cards */}
        <div className="space-y-2.5">
          {filtered.length === 0 && (
            <div className="surface-card p-12 text-center text-ink-muted">
              Под эти фильтры ничего не найдено
            </div>
          )}
          {filtered.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: Math.min(i, 8) * 0.025 }}
            >
              <GuestMeasureCard measure={m} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right: «what guest sees / doesn't see» panel */}
      <aside>
        <div className="sticky top-32 space-y-4">
          <div>
            <h3 className="font-serif text-lg text-ink mb-3 flex items-center gap-2">
              <Eye className="h-4 w-4 text-gold" /> Что видит гость
            </h3>
            <ul className="space-y-2">
              {[
                'Полный каталог 885 инструментов',
                'Фильтры: тип, отрасль, регион, стадия, сумма',
                'Паспорт каждой меры — все поля',
                'Общие требования и документы',
              ].map((t) => (
                <li key={t} className="flex items-start gap-2 text-sm text-ink">
                  <span className="inline-block h-px w-3 bg-gold mt-2.5 shrink-0" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg text-ink mb-3 flex items-center gap-2">
              <EyeOff className="h-4 w-4 text-ink-muted" /> Чего не видит гость
            </h3>
            <ul className="space-y-2 opacity-70">
              {[
                'Персонализацию «подходит именно вам»',
                'Автопроверку критериев по профилю',
                'Остаток лимита применительно к нему',
                'Кнопку «Подать заявку» → редирект на OneID',
              ].map((t) => (
                <li key={t} className="flex items-start gap-2 text-sm text-ink-muted">
                  <span className="inline-block h-px w-3 bg-ink-line mt-2.5 shrink-0" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <Card padding="md" className="border-gold/30 bg-gold-soft/40">
            <div className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">Призыв</div>
            <p className="text-sm text-ink leading-relaxed">
              «Войдите через OneID — покажем точечно применимые меры с автоматической проверкой критериев»
            </p>
          </Card>
        </div>
      </aside>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// AUTHORISED VIEW — funnel + persona switcher + 2 groups (slide 21)
// ════════════════════════════════════════════════════════════════════
function AuthorisedView() {
  const [personaId, setPersonaId] = useState<Persona['id']>('zulfiya');
  const persona = PERSONAS.find((p) => p.id === personaId)!;

  const finMeasures    = useMemo(() => MEASURES.filter((m) => persona.matchedFinancial.includes(m.id)),    [persona]);
  const nonFinMeasures = useMemo(() => MEASURES.filter((m) => persona.matchedNonFinancial.includes(m.id)), [persona]);

  return (
    <div className="space-y-6">
      {/* ─────── Funnel diagram ─────── */}
      <Card padding="lg" tone="navy" className="text-white relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-25 pointer-events-none" />
        <div className="relative">
          <div className="text-xs uppercase tracking-wider text-gold-light font-semibold mb-2">Воронка персонализации</div>
          <h3 className="font-serif text-xl md:text-2xl text-white mb-5 leading-tight">
            Из 885 инструментов → 5–12 точечных мер за 2 секунды
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-1">
            <FunnelStep n="01" title="OneID · MyID"      sub="вход в систему"                                        tone="dark"  />
            <FunnelStep n="02" title="МИП → профиль"     sub="Минюст · Soliq · Кадастр · МВД · Таможня"             tone="dark"  />
            <FunnelStep n="03" title="Атрибуты профиля"  sub="форма · ПИНФЛ/ИНН · отрасль · регион · стадия"        tone="med"   />
            <FunnelStep n="04" title="Фильтр применимых" sub="автопроверка каждого критерия меры"                    tone="gold"  />
            <FunnelStep n="05" title={`${finMeasures.length + nonFinMeasures.length} точечных мер`} sub={`${finMeasures.length} фин · ${nonFinMeasures.length} нефин`} tone="result" />
          </div>
        </div>
      </Card>

      {/* ─────── Persona switcher ─────── */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-serif text-lg text-ink flex items-center gap-2">
            <Users2 className="h-4 w-4 text-gold" /> Демо-персона
          </h3>
          <span className="text-xs text-ink-muted">переключите — увидите как меняется набор точечных мер</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {PERSONAS.map((p) => (
            <PersonaCard key={p.id} persona={p} active={p.id === personaId} onClick={() => setPersonaId(p.id)} />
          ))}
        </div>
      </div>

      {/* ─────── Result: persona profile + measures ─────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={persona.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25 }}
        >
          {/* Profile summary */}
          <Card padding="lg" className="mb-4 border-gold/25 bg-gold-soft/20">
            <div className="grid md:grid-cols-[2fr_3fr] gap-4 items-center">
              <div>
                <div className="text-xs uppercase tracking-wider text-gold font-semibold mb-1">
                  Профиль · {persona.id === 'abror' ? '01' : persona.id === 'jasur' ? '02' : persona.id === 'zulfiya' ? '03' : '04'}
                </div>
                <CardTitle className="text-[18px]">{persona.name} · {persona.age} лет</CardTitle>
                <div className="text-sm text-ink-muted mt-1">{persona.region}</div>
                <div className="mt-3 flex gap-2 flex-wrap">
                  <Badge variant="outline">{persona.legalForm}</Badge>
                  <Badge variant="outline">{persona.industry}</Badge>
                  <Badge variant="outline">{persona.employees > 0 ? `${persona.employees} сотрудн.` : 'без сотрудников'}</Badge>
                  {persona.revenue && <Badge variant="outline">{persona.revenue}</Badge>}
                </div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-ink-muted mb-1.5">{persona.business}</div>
                <p className="text-sm text-ink leading-relaxed">{persona.story}</p>
                <div className="mt-3 flex items-center justify-end gap-2">
                  <span className="text-sm text-ink-muted">Из 885 →</span>
                  <span className="text-base font-serif font-semibold text-gold">
                    {finMeasures.length + nonFinMeasures.length} точечных мер
                  </span>
                </div>
              </div>
            </div>
          </Card>

          {/* Two groups: financial + non-financial */}
          <div className="grid lg:grid-cols-2 gap-4">
            {/* Financial */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-[3px] w-6 bg-gold" />
                  <h3 className="text-xs uppercase tracking-[0.18em] text-gold font-semibold">
                    Финансовые · {finMeasures.length}
                  </h3>
                </div>
                <span className="text-xs text-ink-muted">субсидии · гранты · кредиты · льготы</span>
              </div>
              <div className="space-y-2">
                {finMeasures.length === 0 && (
                  <div className="surface-card p-6 text-center text-sm text-ink-muted">
                    Финансовых мер под этот профиль не найдено
                  </div>
                )}
                {finMeasures.map((m) => <MatchedMeasureCard key={m.id} measure={m} category="financial" />)}
              </div>
            </div>

            {/* Non-financial */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-[3px] w-6 bg-secondary" />
                  <h3 className="text-xs uppercase tracking-[0.18em] text-secondary font-semibold">
                    Нефинансовые · {nonFinMeasures.length}
                  </h3>
                </div>
                <span className="text-xs text-ink-muted">консультации · обучение · экспорт · сертификация</span>
              </div>
              <div className="space-y-2">
                {nonFinMeasures.length === 0 && (
                  <div className="surface-card p-6 text-center text-sm text-ink-muted">
                    Нефинансовых мер под этот профиль не найдено
                  </div>
                )}
                {nonFinMeasures.map((m) => <MatchedMeasureCard key={m.id} measure={m} category="non-financial" />)}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Footer callout */}
      <Card padding="lg" className="border-gold/25 bg-gold-soft/30">
        <div className="flex items-start gap-4">
          <div className="h-10 w-10 rounded-lg bg-gold/15 text-gold flex items-center justify-center shrink-0">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="font-serif font-semibold text-ink">Это реализация слайдов 20–21 концепции</div>
            <CardDescription className="mt-1">
              Принципиальное отличие от существующих ведомственных порталов: каталог объединяет <strong>финансовые и нефинансовые</strong> инструменты в одной витрине, а после авторизации через OneID/МИП показывает только то, что подходит конкретному предпринимателю — с автопроверкой критериев против атрибутов профиля.
            </CardDescription>
            <div className="mt-3 flex gap-2 flex-wrap">
              <Badge variant="priority-solid">Модуль (б) · 01.07.2026</Badge>
              <Badge variant="outline">SSOT через МИП</Badge>
              <Badge variant="outline">Связан с модулями (а), (е)</Badge>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// Sub-components
// ════════════════════════════════════════════════════════════════════
function CategoryPill({ active, onClick, tone, children }: {
  active: boolean; onClick: () => void; tone?: 'gold' | 'blue'; children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'h-9 px-4 rounded-full text-xs font-semibold transition-colors border',
        active
          ? tone === 'gold'  ? 'bg-gold text-white border-gold' :
            tone === 'blue'  ? 'bg-secondary text-white border-secondary' :
                               'bg-navy text-white border-navy'
          : 'bg-bg-white text-ink-muted border-ink-line hover:border-gold hover:text-gold',
      )}
    >
      {children}
    </button>
  );
}

function GuestMeasureCard({ measure }: { measure: Measure }) {
  const isFin = measure.category === 'financial';
  return (
    <div className="surface-card p-4 hover:border-gold/40 transition-colors cursor-pointer">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="font-serif text-[15px] text-ink leading-snug">{measure.titleKey}</div>
          <div className="mt-1.5 text-xs text-ink-muted">
            {measure.agency} · {measure.amount} · {measure.term}
          </div>
        </div>
        <Badge variant={isFin ? 'priority' : 'info'} className={cn(
          'shrink-0 uppercase font-bold tracking-wider',
          !isFin && 'bg-secondary/10 text-secondary border-secondary/20',
        )}>
          {isFin ? 'финансовая' : 'нефинансовая'}
        </Badge>
      </div>
    </div>
  );
}

function MatchedMeasureCard({ measure, category }: { measure: Measure; category: 'financial' | 'non-financial' }) {
  const accent = category === 'financial' ? 'gold' : 'secondary';
  const eligibilityPct = (measure.okCount / measure.totalCount) * 100;
  return (
    <div className={cn(
      'p-3 rounded-lg border bg-bg-white transition-colors',
      category === 'financial' ? 'border-ink-line hover:border-gold/40' : 'border-ink-line hover:border-secondary/40',
    )}>
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <div className="flex-1 min-w-0">
          <div className="font-serif text-[14px] text-ink leading-snug">{measure.titleKey}</div>
          <div className="text-[11.5px] text-ink-muted mt-0.5">
            {measure.agency} · {measure.amount}
          </div>
        </div>
        <span className={cn(
          'text-[10.5px] font-mono shrink-0 px-1.5 py-0.5 rounded',
          accent === 'gold' ? 'bg-gold/10 text-gold-dark' : 'bg-secondary/10 text-secondary',
        )}>
          {MEASURE_TYPES[measure.type].label}
        </span>
      </div>
      <div className="flex items-center gap-2 mt-2">
        <ProgressBar
          value={eligibilityPct}
          tone={eligibilityPct >= 80 ? 'success' : 'gold'}
          height="sm"
          className="flex-1"
        />
        <span className="text-[11px] text-ink-muted whitespace-nowrap">
          {measure.okCount}/{measure.totalCount} критериев
        </span>
      </div>
    </div>
  );
}

function FunnelStep({ n, title, sub, tone }: { n: string; title: string; sub: string; tone: 'dark' | 'med' | 'gold' | 'result' }) {
  const bg =
    tone === 'dark'   ? 'bg-navy text-white' :
    tone === 'med'    ? 'bg-navy-2 text-white' :
    tone === 'gold'   ? 'bg-gold text-white' :
                        'bg-gold-light text-white';
  return (
    <div className="relative">
      <div className={cn('rounded-lg p-3 h-full flex flex-col', bg)}>
        <div className="text-[10px] tracking-[0.2em] opacity-70 mb-1">{n}</div>
        <div className="font-serif text-[13px] leading-tight mb-1">{title}</div>
        <div className="text-[11px] opacity-80 leading-snug">{sub}</div>
      </div>
    </div>
  );
}

function PersonaCard({ persona, active, onClick }: { persona: Persona; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'text-left p-3 rounded-xl border transition-all',
        active
          ? 'border-gold bg-gold-soft/50 shadow-sm'
          : 'border-ink-line bg-bg-white hover:border-gold/50 hover:-translate-y-0.5',
      )}
    >
      <div className="flex items-start gap-2.5">
        <div className={cn(
          'h-9 w-9 rounded-full flex items-center justify-center shrink-0 font-serif font-semibold text-sm',
          active ? 'bg-gold text-white' : 'bg-bg-band text-ink-muted',
        )}>
          {persona.name.split(' ')[0][0]}
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-serif text-[14px] text-ink leading-tight">{persona.name.split(' ')[0]}</div>
          <div className="text-[11px] text-ink-muted leading-snug mt-0.5">{persona.business}</div>
          <div className="mt-1.5 flex gap-1 flex-wrap">
            <span className="text-[10px] text-gold font-semibold">
              {persona.matchedFinancial.length + persona.matchedNonFinancial.length} мер
            </span>
            <span className="text-[10px] text-ink-muted">·</span>
            <span className="text-[10px] text-ink-muted">{persona.region.split(' · ')[1] || persona.region.split(' · ')[0]}</span>
          </div>
        </div>
      </div>
    </button>
  );
}
