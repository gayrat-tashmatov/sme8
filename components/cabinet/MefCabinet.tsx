'use client';

import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Cell,
  LineChart, Line, PieChart, Pie,
} from 'recharts';
import { Users2, FileText, MessageSquare, TrendingUp, Sparkles, ShieldAlert, DatabaseZap, Activity } from 'lucide-react';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { CabinetHero } from './CabinetHero';
import { REGIONS } from '@/lib/data/regions';

const GLOBAL_KPI = [
  { label: 'Активных МСБ на Платформе',        value: '127k',   delta: '+18.2%' , Icon: Users2 },
  { label: 'Заявок на меры (мес.)',       value: '8 430',  delta: '+12.4%' , Icon: FileText },
  { label: 'Обращений в B2G (мес.)',      value: '2 847',  delta: '+6.8%'  , Icon: MessageSquare },
  { label: 'Сумма одобренных мер (мес.)', value: '₽ 412 млрд', delta: '+22.1%', Icon: TrendingUp },
];

const APPS_BY_MONTH = [
  { month: 'Ноя', submitted: 5400, approved: 3800 },
  { month: 'Дек', submitted: 6100, approved: 4400 },
  { month: 'Янв', submitted: 6800, approved: 5100 },
  { month: 'Фев', submitted: 7200, approved: 5600 },
  { month: 'Мар', submitted: 7900, approved: 6200 },
  { month: 'Апр', submitted: 8430, approved: 6700 },
];

const MEASURE_SPLIT = [
  { name: 'Субсидии', value: 42, color: '#8B6F3A' },
  { name: 'Кредиты',  value: 28, color: '#1B2A3D' },
  { name: 'Льготы',   value: 18, color: '#B08D4C' },
  { name: 'Гранты',   value: 12, color: '#5B8DB8' },
];

const ALERTS = [
  { title: 'Просрочено > 10% SLA по B2G',       agency: 'Антимонопольный комитет', severity: 'high' as const },
  { title: 'Снижение одобряемости в Каракалпакстане', agency: 'МЭФ · региональный',       severity: 'medium' as const },
  { title: 'Новая мера M015 — 1 283 заявки за неделю', agency: 'МЭФ',                      severity: 'low' as const },
];

export function MefCabinet() {
  // Synthetic regional breakdown — proportional to SME density
  const regional = [...REGIONS]
    .map((r) => ({
      name: r.name_ru.replace(' обл.', '').replace('Республика ', ''),
      apps: Math.round(r.smeDensity * 38 + Math.random() * 120),
    }))
    .sort((a, b) => b.apps - a.apps);

  return (
    <>
      <CabinetHero
        eyebrow="Министерство экономики и финансов · сводная аналитика"
        title="Платформа в цифрах"
        subtitle="14 регионов + Ташкент + Каракалпакстан · 885 инструментов в 4 реестрах"
        badge={<Badge variant="priority-solid">mef</Badge>}
      />

      <section className="container-wide py-10 md:py-14 space-y-6">
        {/* Global KPI */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {GLOBAL_KPI.map((k, i) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
            >
              <Card>
                <div className="flex items-start justify-between mb-2">
                  <k.Icon className="h-5 w-5 text-gold" />
                  <span className="text-xs text-success flex items-center gap-0.5">
                    <TrendingUp className="h-3 w-3" /> {k.delta}
                  </span>
                </div>
                <div className="kpi-number text-navy">{k.value}</div>
                <div className="text-sm text-ink-muted mt-1">{k.label}</div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Main charts */}
        <div className="grid lg:grid-cols-[2fr_1fr] gap-5">
          <Card padding="lg">
            <CardTitle>Динамика заявок</CardTitle>
            <CardDescription>Отправлено vs. одобрено, последние 6 месяцев</CardDescription>
            <div className="h-80 mt-5">
              <ResponsiveContainer>
                <LineChart data={APPS_BY_MONTH} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke="#EFF1F4" />
                  <XAxis dataKey="month" fontSize={11} stroke="#5A6575" tickLine={false} />
                  <YAxis fontSize={11} stroke="#5A6575" tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 13 }} />
                  <Line type="monotone" dataKey="submitted" stroke="#1B2A3D" strokeWidth={2.5} dot={{ r: 4, fill: '#1B2A3D' }} name="Отправлено" />
                  <Line type="monotone" dataKey="approved"  stroke="#8B6F3A" strokeWidth={2.5} dot={{ r: 4, fill: '#8B6F3A' }} name="Одобрено" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card padding="lg">
            <CardTitle>Распределение мер</CardTitle>
            <CardDescription>По типам финансирования, %</CardDescription>
            <div className="h-80 mt-5">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={MEASURE_SPLIT}
                    dataKey="value" nameKey="name"
                    cx="50%" cy="50%"
                    innerRadius={50} outerRadius={100}
                    paddingAngle={2}
                    label={(e) => `${e.value}%`}
                    labelLine={false}
                  >
                    {MEASURE_SPLIT.map((m, i) => <Cell key={i} fill={m.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 13 }} formatter={(v: number) => `${v}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs mt-2">
              {MEASURE_SPLIT.map((m) => (
                <span key={m.name} className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full inline-block" style={{ background: m.color }} />
                  {m.name}
                </span>
              ))}
            </div>
          </Card>
        </div>

        {/* Regions */}
        <Card padding="lg">
          <div className="flex items-center justify-between mb-2">
            <div>
              <CardTitle>Заявки по регионам</CardTitle>
              <CardDescription>Все 14 регионов РУз, этот месяц</CardDescription>
            </div>
            <Badge variant="info">апрель 2026</Badge>
          </div>
          <div className="h-80 mt-5">
            <ResponsiveContainer>
              <BarChart data={regional} margin={{ top: 10, right: 16, left: 0, bottom: 60 }}>
                <CartesianGrid vertical={false} stroke="#EFF1F4" />
                <XAxis dataKey="name" fontSize={10} stroke="#5A6575" angle={-35} textAnchor="end" interval={0} />
                <YAxis fontSize={11} stroke="#5A6575" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 13 }} cursor={{ fill: 'rgba(139,111,58,0.08)' }} />
                <Bar dataKey="apps" radius={[6, 6, 0, 0]}>
                  {regional.map((_, i) => (
                    <Cell key={i} fill={i === 0 ? '#8B6F3A' : i < 3 ? '#B08D4C' : '#5B8DB8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Alerts + System */}
        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-5">
          <Card padding="lg">
            <div className="flex items-center gap-2 mb-4">
              <ShieldAlert className="h-5 w-5 text-danger" />
              <CardTitle>Алерты системы</CardTitle>
            </div>
            <div className="space-y-2">
              {ALERTS.map((a, i) => (
                <div key={i} className={`p-3.5 rounded-lg border flex items-start gap-3 ${
                  a.severity === 'high'   ? 'border-danger/30 bg-danger/5' :
                  a.severity === 'medium' ? 'border-gold/30 bg-gold-soft/40' :
                                            'border-ink-line bg-bg-band/40'
                }`}>
                  <ShieldAlert className={`h-5 w-5 mt-0.5 shrink-0 ${
                    a.severity === 'high' ? 'text-danger' : a.severity === 'medium' ? 'text-gold' : 'text-ink-muted'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-ink text-sm">{a.title}</div>
                    <div className="text-xs text-ink-muted mt-0.5">{a.agency}</div>
                  </div>
                  <Badge variant={a.severity === 'high' ? 'danger' : a.severity === 'medium' ? 'warning' : 'outline'}>
                    {a.severity === 'high' ? 'high' : a.severity === 'medium' ? 'medium' : 'info'}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card padding="lg" tone="navy" className="text-white">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="h-5 w-5 text-gold-light" />
              <CardTitle className="text-white">Статус системы</CardTitle>
            </div>
            <div className="space-y-3">
              <StatusLine text="API gateway"   pct={99.98} />
              <StatusLine text="OneID"          pct={99.95} />
              <StatusLine text="Soliq API"      pct={99.84} />
              <StatusLine text="Давактив sync" pct={97.12} />
            </div>
            <div className="mt-5 pt-4 border-t border-white/10 text-xs text-white/60 flex items-center gap-1.5">
              <DatabaseZap className="h-3.5 w-3.5 text-gold-light" /> Обновлено минуту назад
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}

function StatusLine({ text, pct }: { text: string; pct: number }) {
  const color = pct >= 99.9 ? '#4CAF50' : pct >= 99 ? '#B08D4C' : '#E57373';
  return (
    <div>
      <div className="flex items-center justify-between text-sm mb-1.5">
        <span className="text-white/80">{text}</span>
        <span className="font-mono font-semibold text-white">{pct.toFixed(2)}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}
