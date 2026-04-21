'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Gavel, Filter, Search, MapPin, Clock, Building, TrendingUp, Sparkles,
  CheckCircle2, ExternalLink, Bookmark,
} from 'lucide-react';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const TENDERS = [
  {
    id: 'UZ-2026-004-7821',
    title: 'Поставка офисной мебели для областной администрации',
    customer: 'Хокимият Ферганской области',
    sector: 'Мебель',
    region: 'Фергана',
    value: 820_000_000,
    smeQuota: true,
    daysLeft: 9,
    matchPct: 92,
    tags: ['новое', 'МСБ-квота'],
  },
  {
    id: 'UZ-2026-004-7794',
    title: 'Пошив униформы · 1200 комплектов',
    customer: 'Министерство здравоохранения',
    sector: 'Лёгкая промышленность',
    region: 'Ташкент',
    value: 1_450_000_000,
    smeQuota: true,
    daysLeft: 14,
    matchPct: 84,
    tags: ['МСБ-квота', 'оплата 30д'],
  },
  {
    id: 'UZ-2026-004-7712',
    title: 'Разработка сайта и мобильного приложения',
    customer: 'Агентство государственных услуг',
    sector: 'IT-услуги',
    region: 'Ташкент',
    value: 680_000_000,
    smeQuota: true,
    daysLeft: 5,
    matchPct: 78,
    tags: ['МСБ-квота', 'срочно'],
  },
  {
    id: 'UZ-2026-004-7688',
    title: 'Услуги клининга офисных помещений',
    customer: 'Государственная налоговая служба',
    sector: 'Клининг',
    region: 'Самарканд',
    value: 340_000_000,
    smeQuota: true,
    daysLeft: 21,
    matchPct: 58,
    tags: ['МСБ-квота'],
  },
  {
    id: 'UZ-2026-004-7641',
    title: 'Продукты питания для дома-интерната',
    customer: 'Министерство занятости',
    sector: 'Пищевая продукция',
    region: 'Хорезм',
    value: 215_000_000,
    smeQuota: true,
    daysLeft: 11,
    matchPct: 45,
    tags: ['МСБ-квота'],
  },
];

const STATS = [
  { label: 'Активных тендеров с квотой МСБ', value: '4 280', delta: '+182 за неделю' },
  { label: 'Обязательная доля МСБ в 2026',    value: '25%',    delta: 'по законодательству' },
  { label: 'Средний размер контракта МСБ',    value: '~ 680 млн сум', delta: '+12% к 2025' },
  { label: 'Площадок в агрегаторе',            value: '7',       delta: 'xarid.uz + 6 ведомственных' },
];

function formatUzs(v: number): string {
  if (v >= 1_000_000_000) return `${(v / 1_000_000_000).toFixed(2)} млрд сум`;
  if (v >= 1_000_000)     return `${(v / 1_000_000).toFixed(0)} млн сум`;
  return v.toLocaleString('ru') + ' сум';
}

export function N_Procurement() {
  const [sector, setSector] = useState<string | null>(null);
  const filtered = sector ? TENDERS.filter((t) => t.sector === sector) : TENDERS;

  return (
    <section className="container-wide py-10 md:py-14 space-y-8">
      {/* Hero */}
      <Card padding="lg" tone="navy" className="text-white relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-30 pointer-events-none" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <Badge variant="new">NEW</Badge>
            <span className="text-xs uppercase tracking-wider text-gold-light">Адаптация мсп.рф · 223-ФЗ</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl text-white mb-2">
            Государственные закупки для МСБ — в одной витрине
          </h2>
          <p className="text-white/75 max-w-2xl text-sm">
            Агрегатор тендеров xarid.uz и 6 ведомственных площадок. Автофильтр по вашему профилю бизнеса: отрасль, регион, объём. Обязательная квота МСБ 25% — не пропустите ни одной возможности.
          </p>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: i * 0.05 }}>
            <Card>
              <div className="flex items-start justify-between mb-2">
                <Gavel className="h-5 w-5 text-gold" />
                <TrendingUp className="h-3.5 w-3.5 text-success" />
              </div>
              <div className="kpi-number text-navy">{s.value}</div>
              <div className="text-sm text-ink-muted mt-1">{s.label}</div>
              <div className="text-xs text-ink-muted mt-1 italic">{s.delta}</div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Search + filters */}
      <Card padding="lg">
        <div className="flex items-center gap-2 mb-4">
          <Search className="h-5 w-5 text-gold" />
          <CardTitle className="text-[16px]">Найти подходящий тендер</CardTitle>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <div className="flex-1 min-w-[240px] relative">
            <Search className="h-4 w-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              placeholder="Поиск по заказчику, описанию, ключевому слову…"
              className="w-full pl-9 pr-3 h-10 rounded-lg border border-ink-line bg-bg-white text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30"
            />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <Filter className="h-4 w-4 text-ink-muted mx-1" />
            {['Все', 'Мебель', 'Лёгкая промышленность', 'IT-услуги', 'Клининг', 'Пищевая продукция'].map((s) => {
              const active = (s === 'Все' && !sector) || s === sector;
              return (
                <button
                  key={s}
                  onClick={() => setSector(s === 'Все' ? null : s)}
                  className={`h-8 px-3 rounded-full text-xs font-medium transition-colors border ${
                    active ? 'bg-gold text-white border-gold' : 'bg-bg-white text-ink-muted border-ink-line hover:border-gold hover:text-gold'
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tender list */}
        <div className="space-y-3">
          {filtered.map((t) => (
            <div key={t.id} className="p-4 rounded-xl border border-ink-line hover:border-gold/40 bg-bg-white transition-all">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-xs font-mono text-ink-muted">{t.id}</span>
                    {t.smeQuota && <Badge variant="priority-solid">квота МСБ</Badge>}
                    {t.daysLeft <= 7 && <Badge variant="danger">осталось {t.daysLeft} дн</Badge>}
                    {t.matchPct >= 85 && <Badge variant="success">{t.matchPct}% match</Badge>}
                  </div>
                  <div className="font-serif text-[16px] text-ink leading-snug">{t.title}</div>
                  <div className="text-xs text-ink-muted mt-1">{t.customer}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-serif text-[17px] text-gold font-semibold">{formatUzs(t.value)}</div>
                  <div className="text-xs text-ink-muted mt-0.5">{t.sector}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-ink-muted mt-3 pt-3 border-t border-ink-line/50">
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {t.region}</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> до {t.daysLeft} дней</span>
                <span className="flex items-center gap-1"><Building className="h-3 w-3" /> xarid.uz</span>
                <div className="flex-1" />
                <Button size="sm" variant="ghost" leftIcon={<Bookmark className="h-3.5 w-3.5" />}>В избранное</Button>
                <Button size="sm" leftIcon={<ExternalLink className="h-3.5 w-3.5" />}>Подать заявку</Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 text-center">
          <button className="text-sm text-gold hover:text-gold-dark font-medium">Показать ещё 48 тендеров →</button>
        </div>
      </Card>

      {/* Workflow help */}
      <div className="grid lg:grid-cols-3 gap-4">
        <Card>
          <div className="h-10 w-10 rounded-lg bg-gold/15 text-gold flex items-center justify-center mb-3">
            <span className="font-serif font-bold">1</span>
          </div>
          <CardTitle className="text-[16px]">Регистрация на площадке</CardTitle>
          <CardDescription className="mt-1.5">
            Через OneID — автоматическое подключение к xarid.uz и 6 ведомственным площадкам. Без заполнения дублирующих форм.
          </CardDescription>
        </Card>
        <Card>
          <div className="h-10 w-10 rounded-lg bg-gold/15 text-gold flex items-center justify-center mb-3">
            <span className="font-serif font-bold">2</span>
          </div>
          <CardTitle className="text-[16px]">Подбор тендеров</CardTitle>
          <CardDescription className="mt-1.5">
            Автофильтр по отрасли, размеру, региону. Уведомления на email и Telegram о новых подходящих закупках с квотой МСБ.
          </CardDescription>
        </Card>
        <Card>
          <div className="h-10 w-10 rounded-lg bg-gold/15 text-gold flex items-center justify-center mb-3">
            <span className="font-serif font-bold">3</span>
          </div>
          <CardTitle className="text-[16px]">Подача заявки</CardTitle>
          <CardDescription className="mt-1.5">
            Шаблоны документов, автозаполнение из цифрового профиля бизнеса, помощь AI-ассистента с технической документацией.
          </CardDescription>
        </Card>
      </div>

      {/* Footer callout */}
      <Card padding="lg" className="border-success/25 bg-success/[0.03]">
        <div className="flex items-start gap-4">
          <div className="h-10 w-10 rounded-lg bg-success/10 text-success flex items-center justify-center shrink-0">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="font-serif font-semibold text-ink">Предложение из международного опыта</div>
            <CardDescription className="mt-1">
              Референс — «Доступ к закупкам крупных госкомпаний» на <strong>мсп.рф</strong> (агрегатор по 223-ФЗ, все федеральные площадки в одном месте). В Узбекистане законодательство о закупках для МСБ существует, но нет единой витрины тендеров — модуль предлагаем в общую очередь как расширение после 01.07.2026.
            </CardDescription>
            <div className="mt-3 flex gap-2 flex-wrap">
              <Badge variant="new">NEW · общая очередь</Badge>
              <Badge variant="outline">Требует соглашения с агентством госзакупок</Badge>
              <Badge variant="outline">Связан с модулями (б), (в), B2G</Badge>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}
