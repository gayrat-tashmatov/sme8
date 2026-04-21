'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Store, Handshake, ClipboardCheck, Calculator, Check, X,
  Globe, Package, Download, Star,
} from 'lucide-react';
import { ModuleHero } from '@/components/sections/ModuleHero';
import { Tabs, TabPanel, useTabs } from '@/components/ui/Tabs';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Input } from '@/components/ui/Input';
import { ProgressBar, CircularProgress } from '@/components/ui/Progress';
import {
  MARKETPLACES, COVERAGE_LABELS, CATEGORY_LABELS, EXPORT_CHECKLIST, CUSTOMS_CATEGORIES,
} from '@/lib/data/marketplaces';
import { cn } from '@/lib/cn';

export function V_Ecommerce() {
  const [tab, setTab] = useTabs('catalog');

  return (
    <>
      <ModuleHero
        letter="в"
        title="Поддержка e-commerce и выход на маркетплейсы"
        subtitle="12 маркетплейсов. Экспортный чек-лист. Таможенный калькулятор. Три политических варианта партнёрства с вариантом-рекомендацией."
        phase="Фаза 1 · до 01.07.2026"
      />

      <section className="container-wide py-10 md:py-12">
        <Tabs
          items={[
            { id: 'catalog',     label: 'Маркетплейсы',      icon: <Store className="h-4 w-4" /> },
            { id: 'partnership', label: 'Варианты партнёрства', icon: <Handshake className="h-4 w-4" /> },
            { id: 'checklist',   label: 'Экспортный чек-лист',  icon: <ClipboardCheck className="h-4 w-4" /> },
            { id: 'customs',     label: 'Таможенный калькулятор', icon: <Calculator className="h-4 w-4" /> },
          ]}
          value={tab}
          onChange={setTab}
        />

        <TabPanel active={tab === 'catalog'}><MarketplaceCatalog /></TabPanel>
        <TabPanel active={tab === 'partnership'}><PartnershipOptions /></TabPanel>
        <TabPanel active={tab === 'checklist'}><ExportChecklist /></TabPanel>
        <TabPanel active={tab === 'customs'}><CustomsCalculator /></TabPanel>
      </section>
    </>
  );
}

// ─── Marketplace catalog ─────────────────────────────────────
function MarketplaceCatalog() {
  const [coverage, setCoverage] = useState<'all' | 'UZ' | 'CIS' | 'GLOBAL'>('all');

  const filtered = MARKETPLACES.filter((m) => coverage === 'all' || m.coverage === coverage);

  return (
    <>
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="flex items-center gap-1.5 bg-bg-band rounded-lg p-1">
          {[
            { id: 'all', label: 'Все' },
            { id: 'UZ', label: '🇺🇿 Узбекистан' },
            { id: 'CIS', label: 'СНГ' },
            { id: 'GLOBAL', label: '🌍 Мир' },
          ].map((f) => {
            const active = coverage === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setCoverage(f.id as typeof coverage)}
                className={cn(
                  'h-9 px-3.5 rounded-md text-sm font-medium transition-all',
                  active ? 'bg-bg-white text-ink shadow-subtle' : 'text-ink-muted hover:text-ink',
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.03 }}
          >
            <Card hover className="h-full">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="h-11 w-11 rounded-xl bg-navy-gradient text-white flex items-center justify-center font-serif font-bold text-lg">
                  {m.name.charAt(0)}
                </div>
                {m.isPartner && (
                  <Badge variant="priority-solid" className="gap-1">
                    <Star className="h-3 w-3 fill-current" />
                    Партнёр Платформы
                  </Badge>
                )}
              </div>
              <CardTitle className="text-[17px]">{m.name}</CardTitle>
              <div className="mt-1 flex items-center gap-2 text-xs text-ink-muted">
                <span>{COVERAGE_LABELS[m.coverage]}</span>
                <span>·</span>
                <span>{CATEGORY_LABELS[m.category]}</span>
              </div>
              <CardDescription className="text-[13px] mt-3">{m.descKey}</CardDescription>
              <div className="mt-5 pt-4 border-t border-ink-line flex justify-end">
                <Button size="sm" variant="ghost">
                  {m.isPartner ? 'Интеграция с Платформой →' : 'Информация →'}
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </>
  );
}

// ─── Partnership options ─────────────────────────────────────
function PartnershipOptions() {
  return (
    <>
      <div className="max-w-3xl mb-8">
        <h3 className="font-serif text-2xl font-semibold mb-3">Три политических варианта интеграции с маркетплейсами</h3>
        <p className="text-ink-muted leading-relaxed">
          Платформа должна предложить МСБ инструмент выхода на электронные рынки. Есть три разных модели партнёрства — с разной глубиной, разной стоимостью и разным распределением рисков.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Option 1 */}
        <Card className="flex flex-col">
          <Badge variant="outline" className="mb-3 w-fit">Вариант 1</Badge>
          <CardTitle>Robosell как единый агрегатор</CardTitle>
          <CardDescription className="mt-2 text-[14px]">
            Платформа интегрируется с Robosell, и через одну интеграцию МСБ получает доступ ко всем маркетплейсам.
          </CardDescription>
          <div className="mt-5 space-y-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-success mb-2">Плюсы</div>
              <ul className="space-y-1.5 text-sm text-ink-muted">
                <li className="flex gap-2"><Check className="h-4 w-4 text-success shrink-0 mt-0.5" />Быстрый запуск, одна точка интеграции</li>
                <li className="flex gap-2"><Check className="h-4 w-4 text-success shrink-0 mt-0.5" />Узбекистанский вендор — простота переговоров</li>
                <li className="flex gap-2"><Check className="h-4 w-4 text-success shrink-0 mt-0.5" />Единый UX для МСБ</li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-danger mb-2">Минусы</div>
              <ul className="space-y-1.5 text-sm text-ink-muted">
                <li className="flex gap-2"><X className="h-4 w-4 text-danger shrink-0 mt-0.5" />Зависимость от одного поставщика</li>
                <li className="flex gap-2"><X className="h-4 w-4 text-danger shrink-0 mt-0.5" />Комиссия агрегатора увеличивает цену</li>
                <li className="flex gap-2"><X className="h-4 w-4 text-danger shrink-0 mt-0.5" />Ограниченная поддержка глобальных площадок</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Option 2 */}
        <Card className="flex flex-col">
          <Badge variant="outline" className="mb-3 w-fit">Вариант 2</Badge>
          <CardTitle>Прямые соглашения с каждой площадкой</CardTitle>
          <CardDescription className="mt-2 text-[14px]">
            Платформа подписывает отдельные меморандумы с UZUM, Alif Shop, Ozon, Alibaba и др.
          </CardDescription>
          <div className="mt-5 space-y-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-success mb-2">Плюсы</div>
              <ul className="space-y-1.5 text-sm text-ink-muted">
                <li className="flex gap-2"><Check className="h-4 w-4 text-success shrink-0 mt-0.5" />Полный контроль над условиями</li>
                <li className="flex gap-2"><Check className="h-4 w-4 text-success shrink-0 mt-0.5" />Прямые льготы для верифицированных МСБ</li>
                <li className="flex gap-2"><Check className="h-4 w-4 text-success shrink-0 mt-0.5" />Возможность индивидуальных программ</li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-danger mb-2">Минусы</div>
              <ul className="space-y-1.5 text-sm text-ink-muted">
                <li className="flex gap-2"><X className="h-4 w-4 text-danger shrink-0 mt-0.5" />Долгий процесс переговоров</li>
                <li className="flex gap-2"><X className="h-4 w-4 text-danger shrink-0 mt-0.5" />Множественные API-интеграции</li>
                <li className="flex gap-2"><X className="h-4 w-4 text-danger shrink-0 mt-0.5" />Высокие операционные издержки</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Option 3 — recommended */}
        <Card className="flex flex-col !bg-gold-soft !border-gold/50 relative">
          <div className="absolute -top-3 left-5">
            <Badge variant="priority-solid" className="shadow-card">★ Рекомендуется</Badge>
          </div>
          <Badge variant="warning" className="mb-3 w-fit mt-1">Вариант 3 · Гибрид</Badge>
          <CardTitle>Сегментированный гибрид</CardTitle>
          <CardDescription className="mt-2 text-[14px]">
            Разные модели для разных сегментов МСБ: агрегатор для малого, прямые соглашения для среднего и экспортёров.
          </CardDescription>
          <div className="mt-5 space-y-3">
            <div className="surface-card p-3.5 bg-bg-white">
              <div className="text-xs font-semibold uppercase tracking-wide text-gold-dark mb-1.5">Сегмент A · Малый бизнес</div>
              <p className="text-sm text-ink-muted leading-relaxed">Через Robosell — быстрый старт, минимум сложности, меньше SKU.</p>
            </div>
            <div className="surface-card p-3.5 bg-bg-white">
              <div className="text-xs font-semibold uppercase tracking-wide text-gold-dark mb-1.5">Сегмент B · Средний + экспорт</div>
              <p className="text-sm text-ink-muted leading-relaxed">Прямые соглашения с UZUM, Alibaba, Ozon — больше контроля и индивидуальные условия.</p>
            </div>
          </div>
          <div className="mt-5 pt-4 border-t border-gold/30 text-xs text-gold-dark">
            Согласовано с МЭФ на заседании 14 апр 2026 как предпочтительный вариант концепции.
          </div>
        </Card>
      </div>
    </>
  );
}

// ─── Export checklist ────────────────────────────────────────
function ExportChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>(
    { hs: true, orig: true, qual: false, phy: true, logi: false, cont: true, ban: true, ins: false, san: false, pack: true }
  );
  const total = EXPORT_CHECKLIST.length;
  const criticalCount = EXPORT_CHECKLIST.filter((i) => i.critical).length;
  const criticalOk = EXPORT_CHECKLIST.filter((i) => i.critical && checked[i.id]).length;
  const completed = Object.values(checked).filter(Boolean).length;
  const score = Math.round((completed / total) * 100);
  const isReady = criticalOk === criticalCount;

  return (
    <div className="grid md:grid-cols-[1fr_300px] gap-6">
      <div>
        <h3 className="font-serif text-xl font-semibold mb-4">10 пунктов готовности к экспорту</h3>
        <div className="space-y-2">
          {EXPORT_CHECKLIST.map((item, i) => {
            const ok = !!checked[item.id];
            return (
              <motion.label
                key={item.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className={cn(
                  'flex items-center gap-4 px-4 py-3 rounded-lg border cursor-pointer transition-all',
                  ok ? 'bg-success/5 border-success/30' : 'bg-bg border-ink-line hover:bg-bg-band',
                )}
              >
                <input
                  type="checkbox"
                  checked={ok}
                  onChange={() => setChecked((s) => ({ ...s, [item.id]: !s[item.id] }))}
                  className="sr-only"
                />
                <span className={cn(
                  'h-6 w-6 rounded-md border-2 flex items-center justify-center shrink-0',
                  ok ? 'bg-success border-success' : 'border-ink-line',
                )}>
                  {ok && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />}
                </span>
                <span className={cn('flex-1 text-sm', ok ? 'text-ink' : 'text-ink-muted')}>
                  {item.label}
                </span>
                {item.critical && (
                  <Badge variant={ok ? 'success' : 'danger'} className="shrink-0">критично</Badge>
                )}
              </motion.label>
            );
          })}
        </div>
      </div>

      <aside className="space-y-4">
        <Card padding="lg" className="sticky top-32 text-center">
          <CircularProgress
            value={score}
            size={140}
            label={`${score}%`}
            sublabel="готовность"
            tone={isReady ? 'success' : 'gold'}
            className="mx-auto mb-2"
          />
          <div className="text-sm text-ink-muted">
            Выполнено {completed} из {total} пунктов<br />
            Критичные: {criticalOk}/{criticalCount}
          </div>
          <div className="mt-5 pt-4 border-t border-ink-line">
            <Badge variant={isReady ? 'success' : 'warning'} className="w-full justify-center mb-3">
              {isReady ? '✓ Готовы к экспорту' : 'Не готовы — см. критичные'}
            </Badge>
            <Button
              leftIcon={<Download className="h-4 w-4" />}
              fullWidth
              variant="secondary"
            >
              Скачать PDF-отчёт
            </Button>
          </div>
        </Card>
      </aside>
    </div>
  );
}

// ─── Customs calculator ──────────────────────────────────────
function CustomsCalculator() {
  const [categoryId, setCategoryId] = useState('textile');
  const [country, setCountry] = useState('turkey');
  const [value, setValue] = useState(10000);
  const [weight, setWeight] = useState(500);

  const category = CUSTOMS_CATEGORIES.find((c) => c.id === categoryId)!;

  const calc = useMemo(() => {
    const duty = value * category.duty / 100;
    const excise = value * category.excise / 100;
    const vat = (value + duty + excise) * category.vat / 100;
    const total = duty + excise + vat;
    return { duty, excise, vat, total };
  }, [category, value]);

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card padding="lg">
        <div className="flex items-center gap-2 mb-5">
          <Calculator className="h-5 w-5 text-gold" />
          <CardTitle>Параметры импорта</CardTitle>
        </div>
        <div className="space-y-4">
          <Select
            label="Категория товара"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            options={CUSTOMS_CATEGORIES.map((c) => ({ value: c.id, label: c.name }))}
          />
          <Select
            label="Страна происхождения"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            options={[
              { value: 'china', label: 'Китай' },
              { value: 'turkey', label: 'Турция (СТЗ)' },
              { value: 'russia', label: 'Россия (ЕАЭС)' },
              { value: 'korea', label: 'Южная Корея' },
              { value: 'other', label: 'Другая страна' },
            ]}
          />
          <Input
            label="Стоимость партии"
            type="number"
            rightAddon="USD"
            value={value}
            onChange={(e) => setValue(Number(e.target.value) || 0)}
          />
          <Input
            label="Вес"
            type="number"
            rightAddon="кг"
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value) || 0)}
          />
        </div>
        <div className="mt-5 pt-4 border-t border-ink-line text-xs text-ink-muted">
          Расчёт ориентировочный. Окончательные ставки устанавливаются Таможенным комитетом на день декларирования.
        </div>
      </Card>

      <Card padding="lg" tone="navy" className="!text-white">
        <div className="flex items-center gap-2 mb-5">
          <Package className="h-5 w-5 text-gold-light" />
          <div className="font-serif font-semibold text-white">Расчёт платежей</div>
        </div>
        <div className="space-y-3.5 text-sm">
          <CalcRow label={`Импортная пошлина (${category.duty}%)`} value={calc.duty} />
          <CalcRow label={`Акциз (${category.excise}%)`} value={calc.excise} dim={category.excise === 0} />
          <CalcRow label={`НДС (${category.vat}%)`} value={calc.vat} />
        </div>
        <div className="mt-5 pt-5 border-t border-white/10 flex items-center justify-between">
          <div className="text-sm text-white/70">Итого к уплате</div>
          <div className="font-serif font-semibold text-3xl text-gold-light">
            ${Math.round(calc.total).toLocaleString('ru-RU')}
          </div>
        </div>
        <div className="mt-4 text-sm text-white/70">
          При стоимости партии <strong className="text-white">${value.toLocaleString('ru-RU')}</strong>, категория — <strong className="text-white">{category.name.toLowerCase()}</strong>.
        </div>
      </Card>
    </div>
  );
}

function CalcRow({ label, value, dim }: { label: string; value: number; dim?: boolean }) {
  return (
    <div className={cn('flex items-baseline justify-between', dim && 'opacity-40')}>
      <span className="text-white/70">{label}</span>
      <span className="font-semibold text-white">${Math.round(value).toLocaleString('ru-RU')}</span>
    </div>
  );
}
