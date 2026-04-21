'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend,
} from 'recharts';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Tabs, TabPanel } from '@/components/ui/Tabs';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/cn';
import {
  GDP_TIMELINE, SME_SHARE, MACRO_KPI, INDUSTRIES_BREAKDOWN, INDUSTRY_GROWTH,
  TOP_EXPORT_COUNTRIES, TRADE_BALANCE, COMMODITY_PRICES, MACRO_LABELS,
} from '@/lib/data/macro';

export function GBusinessInfo() {
  const t = useT();
  const [tab, setTab] = useState('macro');
  return (
    <div className="container-wide py-10 md:py-14">
      <Tabs
        items={[
          { id: 'macro',      label: 'Макроэкономика' },
          { id: 'industries', label: 'Отрасли' },
          { id: 'trade',      label: 'Внешняя торговля' },
          { id: 'prices',     label: 'Цены commodities' },
        ]}
        value={tab}
        onChange={setTab}
        size="lg"
      />

      <TabPanel active={tab === 'macro'}><MacroTab /></TabPanel>
      <TabPanel active={tab === 'industries'}><IndustriesTab /></TabPanel>
      <TabPanel active={tab === 'trade'}><TradeTab /></TabPanel>
      <TabPanel active={tab === 'prices'}><PricesTab /></TabPanel>
    </div>
  );
}

/* ─────────── Tab 1: macro ─────────── */
function MacroTab() {
  return (
    <div>
      <div className="text-xs text-ink-muted mb-4">Данные требуют верификации по stat.uz / cbu.uz перед публикацией</div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {MACRO_KPI.map((k) => (
          <Card key={k.labelKey}>
            <div className="text-xs uppercase tracking-wider text-ink-muted mb-1">{MACRO_LABELS[k.labelKey as keyof typeof MACRO_LABELS].ru}</div>
            <div className="flex items-end gap-2">
              <div className="kpi-number text-navy">{k.value}</div>
              <div className="text-xs text-ink-muted mb-1.5">{k.unit}</div>
            </div>
            <div className={cn('text-xs flex items-center gap-1 mt-2', k.positive ? 'text-success' : 'text-danger')}>
              <TrendingUp className="h-3 w-3" /> {k.delta}
            </div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <Card padding="lg">
          <CardTitle>ВВП и экспорт · 2020–2025</CardTitle>
          <CardDescription>млрд долларов США</CardDescription>
          <div className="h-72 mt-5">
            <ResponsiveContainer>
              <AreaChart data={GDP_TIMELINE} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gdpFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B6F3A" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#8B6F3A" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="expFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5B8DB8" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#5B8DB8" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#EFF1F4" />
                <XAxis dataKey="year" fontSize={11} stroke="#5A6575" tickLine={false} />
                <YAxis fontSize={11} stroke="#5A6575" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 13 }} />
                <Area type="monotone" dataKey="gdp" stroke="#8B6F3A" strokeWidth={2.5} fill="url(#gdpFill)" name="ВВП" />
                <Area type="monotone" dataKey="export" stroke="#5B8DB8" strokeWidth={2.5} fill="url(#expFill)" name="Экспорт" />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card padding="lg">
          <CardTitle>Доля МСБ в ВВП</CardTitle>
          <CardDescription>2020–2025, %</CardDescription>
          <div className="h-72 mt-5">
            <ResponsiveContainer>
              <LineChart data={SME_SHARE} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#EFF1F4" />
                <XAxis dataKey="year" fontSize={11} stroke="#5A6575" tickLine={false} />
                <YAxis fontSize={11} stroke="#5A6575" tickLine={false} axisLine={false} domain={[50, 65]} />
                <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 13 }} />
                <Line type="monotone" dataKey="share" stroke="#1B2A3D" strokeWidth={3} dot={{ r: 4, fill: '#8B6F3A', stroke: '#1B2A3D', strokeWidth: 2 }} name="Доля МСБ, %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ─────────── Tab 2: industries ─────────── */
function IndustriesTab() {
  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <Card padding="lg">
        <CardTitle>Структура ВВП по отраслям</CardTitle>
        <CardDescription>2025, %</CardDescription>
        <div className="h-80 mt-5">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={INDUSTRIES_BREAKDOWN}
                dataKey="value"
                nameKey="name"
                cx="50%" cy="50%"
                outerRadius={110}
                innerRadius={55}
                paddingAngle={2}
                label={(e) => `${e.value}%`}
                labelLine={false}
              >
                {INDUSTRIES_BREAKDOWN.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip
                contentStyle={{ borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 13 }}
                formatter={(v: number) => `${v}%`}
              />
              <Legend iconType="circle" layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ fontSize: 12, paddingLeft: 16 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card padding="lg">
        <CardTitle>Рост отраслей YoY</CardTitle>
        <CardDescription>2025, %</CardDescription>
        <div className="h-80 mt-5">
          <ResponsiveContainer>
            <BarChart data={INDUSTRY_GROWTH} layout="vertical" margin={{ top: 10, right: 16, left: 10, bottom: 0 }}>
              <CartesianGrid horizontal={false} stroke="#EFF1F4" />
              <XAxis type="number" fontSize={11} stroke="#5A6575" tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="name" fontSize={12} stroke="#1B2A3D" width={120} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 13 }} formatter={(v: number) => `${v}%`} cursor={{ fill: 'rgba(139,111,58,0.08)' }} />
              <Bar dataKey="growth" radius={[0, 6, 6, 0]} fill="#8B6F3A" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

/* ─────────── Tab 3: trade ─────────── */
function TradeTab() {
  return (
    <div>
      <div className="grid md:grid-cols-4 gap-3 mb-6">
        <Card><div className="text-xs text-ink-muted">Экспорт 2025</div><div className="kpi-number text-success mt-1">{TRADE_BALANCE.exports}<span className="text-sm text-ink-muted"> млрд $</span></div></Card>
        <Card><div className="text-xs text-ink-muted">Импорт 2025</div><div className="kpi-number text-navy mt-1">{TRADE_BALANCE.imports}<span className="text-sm text-ink-muted"> млрд $</span></div></Card>
        <Card><div className="text-xs text-ink-muted">Сальдо</div><div className="kpi-number text-danger mt-1">{TRADE_BALANCE.balance}<span className="text-sm text-ink-muted"> млрд $</span></div></Card>
        <Card><div className="text-xs text-ink-muted">Покрытие импорта</div><div className="kpi-number text-gold mt-1">{TRADE_BALANCE.coverage}<span className="text-sm text-ink-muted">%</span></div></Card>
      </div>

      <Card padding="lg">
        <CardTitle>Топ-7 стран экспорта</CardTitle>
        <CardDescription>млрд $ и % экспорта, 2025</CardDescription>
        <div className="h-80 mt-5">
          <ResponsiveContainer>
            <BarChart data={TOP_EXPORT_COUNTRIES} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="#EFF1F4" />
              <XAxis dataKey="country" fontSize={11} stroke="#5A6575" tickLine={false} />
              <YAxis fontSize={11} stroke="#5A6575" tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 13 }}
                cursor={{ fill: 'rgba(139,111,58,0.08)' }}
                formatter={(v: number, name) => [name === 'billion' ? `${v} млрд $` : `${v}%`, name === 'billion' ? 'Объём' : 'Доля']}
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="billion" fill="#1B2A3D" radius={[6, 6, 0, 0]} name="Объём, млрд $" />
              <Bar dataKey="pct" fill="#8B6F3A" radius={[6, 6, 0, 0]} name="Доля, %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

/* ─────────── Tab 4: commodity prices ─────────── */
function PricesTab() {
  return (
    <Card padding="none" className="overflow-hidden">
      <div className="p-5 border-b border-ink-line flex items-center justify-between">
        <div>
          <CardTitle>Цены ключевых commodities</CardTitle>
          <CardDescription>Еженедельный snapshot</CardDescription>
        </div>
        <Badge variant="info">Обновлено: 15 апр. 2026</Badge>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-ink-muted bg-bg-band">
            <th className="py-3 px-5 font-medium">Товар</th>
            <th className="py-3 px-5 font-medium">Ед. изм.</th>
            <th className="py-3 px-5 font-medium text-right">Цена</th>
            <th className="py-3 px-5 font-medium text-right">Δ за неделю</th>
          </tr>
        </thead>
        <tbody>
          {COMMODITY_PRICES.map((c, i) => {
            const Icon = c.change > 0 ? TrendingUp : c.change < 0 ? TrendingDown : Minus;
            const col = c.change > 0 ? 'text-success' : c.change < 0 ? 'text-danger' : 'text-ink-muted';
            return (
              <tr key={i} className="border-t border-ink-line hover:bg-bg-band/60 transition-colors">
                <td className="py-3 px-5 font-medium text-ink">{c.name}</td>
                <td className="py-3 px-5 text-ink-muted">{c.unit}</td>
                <td className="py-3 px-5 text-right font-mono font-semibold text-ink">{c.price.toLocaleString('ru')}</td>
                <td className={cn('py-3 px-5 text-right font-medium', col)}>
                  <span className="inline-flex items-center gap-1 justify-end">
                    <Icon className="h-3.5 w-3.5" />
                    {c.change > 0 ? '+' : ''}{c.change}%
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Card>
  );
}
