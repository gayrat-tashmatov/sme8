'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { Users2, Warehouse, Handshake, TrendingUp, ShieldCheck, Plus, ChevronRight, Sparkles } from 'lucide-react';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CabinetHero } from './CabinetHero';
import { LOTS } from '@/lib/data/davaktiv_lots';

const DISTRICT_KPI = [
  { labelRu: 'Зарегистрированных МСБ',   value: 3847, delta: '+124 за мес.',  positive: true },
  { labelRu: 'Активных заявок на меры',   value: 182,  delta: '+27 за нед.',    positive: true },
  { labelRu: 'Свободных лотов Давактив', value: 12,   delta: '−2 за нед.',     positive: false },
  { labelRu: 'Новых обращений в B2G',    value: 43,   delta: '+8 за нед.',     positive: true },
];

// Top industries in district
const INDUSTRIES = [
  { name: 'Финансы', count: 642 },
  { name: 'ИТ и связь', count: 488 },
  { name: 'Торговля', count: 421 },
  { name: 'Услуги', count: 395 },
  { name: 'Производство', count: 310 },
  { name: 'Строительство', count: 248 },
  { name: 'Прочее', count: 1343 },
];

export function HokimCabinet() {
  const districtLots = LOTS.filter((l) => l.regionId === 'tashkent_c');

  return (
    <>
      <CabinetHero
        eyebrow="Панель хокимията · Яшнабадский район"
        title="Цифровая витрина района"
        subtitle="Управление специализацией, лотами Давактив и локальными мерами поддержки"
        badge={<Badge variant="priority-solid">hokim</Badge>}
      />

      <section className="container-wide py-10 md:py-14">
        {/* KPI */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {DISTRICT_KPI.map((k, i) => (
            <motion.div
              key={k.labelRu}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
            >
              <Card>
                <div className="text-xs uppercase tracking-wider text-ink-muted mb-1">{k.labelRu}</div>
                <div className="kpi-number text-navy">{k.value.toLocaleString('ru')}</div>
                <div className={`text-xs mt-2 flex items-center gap-1 ${k.positive ? 'text-success' : 'text-danger'}`}>
                  <TrendingUp className="h-3 w-3" /> {k.delta}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Actions row */}
        <div className="grid lg:grid-cols-3 gap-5 mb-8">
          <Link href="/modules/geo" className="group">
            <Card hover className="h-full">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-11 w-11 rounded-xl bg-gold/10 text-gold flex items-center justify-center">
                  <Warehouse className="h-5 w-5" />
                </div>
                <CardTitle className="text-[16px]">Управление лотами</CardTitle>
              </div>
              <CardDescription>Добавление, редактирование, архивация лотов Давактив района</CardDescription>
              <div className="mt-4 text-sm text-gold font-medium flex items-center gap-1 group-hover:gap-1.5 transition-all">
                Открыть <ChevronRight className="h-4 w-4" />
              </div>
            </Card>
          </Link>

          <Card hover className="h-full">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-11 w-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                <Handshake className="h-5 w-5" />
              </div>
              <CardTitle className="text-[16px]">Обращения МСБ</CardTitle>
            </div>
            <CardDescription>43 новых за неделю · обработано 67% · требует ответа 14</CardDescription>
            <Badge variant="warning" className="mt-4">SLA · 3 дня</Badge>
          </Card>

          <Card hover className="h-full">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-11 w-11 rounded-xl bg-success/10 text-success flex items-center justify-center">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <CardTitle className="text-[16px]">Специализация района</CardTitle>
            </div>
            <CardDescription>Финансы · ИТ · услуги · логистика</CardDescription>
            <Button variant="ghost" size="sm" className="mt-4">Редактировать</Button>
          </Card>
        </div>

        {/* ─────────────── Recommended niches in mahallas ─────────────── */}
        <Card padding="lg" className="mb-8 border-gold/25">
          <div className="flex items-start justify-between gap-4 mb-2 flex-wrap">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-gold" />
                <CardTitle>Рекомендуемые ниши по махаллям</CardTitle>
                <Badge variant="priority">ручной ввод</Badge>
              </div>
              <CardDescription className="mt-1">
                Данные вводят помощники хокима. Эти рекомендации видит каждый предприниматель в модуле (д) при выборе места для бизнеса.
              </CardDescription>
            </div>
            <Button size="sm" leftIcon={<Plus className="h-4 w-4" />}>Добавить нишу</Button>
          </div>

          <div className="grid md:grid-cols-3 gap-3 mt-4">
            {[
              {
                mahalla: 'Чилонзор-1',
                deficit: 'Детский развивающий центр',
                detail: 'На 6 500 детей — одно учреждение. Опрос родителей показал готовность к платным услугам.',
                linkedLot: 'Помещение 65 м² · ул. Дустлик, 14',
              },
              {
                mahalla: 'Яшнабад-Гулистан',
                deficit: 'Пекарня с утренней выпечкой',
                detail: 'Только сетевые магазины. Локальная пекарня — очевидная ниша. 340 домохозяйств в радиусе 500 м.',
                linkedLot: 'Павильон 28 м² · махаллинская площадь',
              },
              {
                mahalla: 'Кадышева',
                deficit: 'Ремонт обуви и мелкий быт',
                detail: 'Закрылись 2 точки за полгода. Ближайшая — 2.1 км. Высокий поток пешеходов утром и вечером.',
                linkedLot: 'Цокольное помещение 22 м² · ул. Навои, 8',
              },
            ].map((n) => (
              <div key={n.mahalla} className="p-4 rounded-xl border border-ink-line bg-bg-band/40 hover:border-gold/50 hover:bg-gold-soft/30 transition-all group">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs uppercase tracking-wider text-ink-muted font-medium">Махалля · {n.mahalla}</div>
                  <Badge variant="warning">дефицит</Badge>
                </div>
                <div className="font-serif text-[15px] text-navy leading-snug mb-1.5">{n.deficit}</div>
                <div className="text-xs text-ink-muted leading-snug mb-3">{n.detail}</div>
                <div className="pt-3 border-t border-ink-line/70 flex items-center justify-between">
                  <div className="text-[11px] text-gold font-medium flex items-center gap-1.5">
                    <Warehouse className="h-3 w-3" /> Связанный лот
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs px-2 h-7">Редактировать</Button>
                </div>
                <div className="text-xs text-ink mt-1">{n.linkedLot}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 p-4 rounded-lg bg-gold-soft/50 border border-gold/20 flex items-start gap-3">
            <Sparkles className="h-4 w-4 text-gold-dark mt-0.5 shrink-0" />
            <div className="text-xs text-ink">
              Этот блок — реализация ключевой логики модуля (д) из слайда 23 концепции. Помощник хокима привязывает «свободный объект → подходящий вид бизнеса» — и предприниматель видит эту связку на карте.
              Без данного канала ввода модуль геоаналитики выходит с пустой витриной — это один из пяти пунктов критического пути к 01.07.2026.
            </div>
          </div>
        </Card>

        {/* Chart + Lots */}
        <div className="grid lg:grid-cols-[1fr_1fr] gap-5">
          <Card padding="lg">
            <div className="flex items-center gap-2 mb-2">
              <Users2 className="h-5 w-5 text-gold" />
              <CardTitle>МСБ по отраслям</CardTitle>
            </div>
            <CardDescription>Яшнабадский район · 3 847 предприятий</CardDescription>
            <div className="h-80 mt-5">
              <ResponsiveContainer>
                <BarChart data={INDUSTRIES} layout="vertical" margin={{ top: 10, right: 20, left: 30, bottom: 0 }}>
                  <CartesianGrid horizontal={false} stroke="#EFF1F4" />
                  <XAxis type="number" fontSize={11} stroke="#5A6575" tickLine={false} axisLine={false} />
                  <YAxis type="category" dataKey="name" fontSize={12} stroke="#1B2A3D" width={110} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 13 }} cursor={{ fill: 'rgba(139,111,58,0.08)' }} />
                  <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                    {INDUSTRIES.map((_, i) => (
                      <Cell key={i} fill={i === 0 ? '#8B6F3A' : i < 3 ? '#B08D4C' : '#C5CBD3'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card padding="lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Warehouse className="h-5 w-5 text-gold" />
                <CardTitle>Лоты района</CardTitle>
              </div>
              <Button size="sm" leftIcon={<Plus className="h-4 w-4" />}>Добавить</Button>
            </div>
            <CardDescription>{districtLots.length} лот(а) в Яшнабадском районе</CardDescription>
            <div className="mt-5 space-y-2 max-h-80 overflow-y-auto scrollbar-slim pr-1">
              {districtLots.length > 0 ? districtLots.map((l) => (
                <div key={l.id} className="p-3 rounded-lg border border-ink-line bg-bg-band/40 flex items-start gap-3">
                  <Warehouse className="h-4 w-4 text-gold mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-ink">{l.type}</div>
                    <div className="text-xs text-ink-muted mt-0.5">{l.address}</div>
                    <div className="text-xs text-gold font-semibold mt-1">
                      {l.areaSqm} м² · {(l.priceMonthUzs / 1_000_000).toFixed(1)} млн сум/мес
                    </div>
                  </div>
                  <Badge variant={l.status === 'available' ? 'success' : 'queue'}>
                    {l.status === 'available' ? 'свободно' : l.status === 'reserved' ? 'резерв' : 'аренда'}
                  </Badge>
                </div>
              )) : (
                <div className="text-sm text-ink-muted py-8 text-center">В вашем районе пока нет опубликованных лотов</div>
              )}
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
