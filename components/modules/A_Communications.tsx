'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  MessageSquare, Building2, Inbox, Send, Plus, Search, Filter,
  TrendingUp, AlertCircle, CheckCircle2, Clock3,
} from 'lucide-react';
import { ModuleHero } from '@/components/sections/ModuleHero';
import { Tabs, TabPanel, useTabs } from '@/components/ui/Tabs';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Dialog } from '@/components/ui/Dialog';
import { StatusPill } from '@/components/ui/StatusPill';
import { Icon } from '@/components/ui/Icon';
import { MINISTRIES, MINISTRY_LABELS } from '@/lib/data/ministries';
import { useStore } from '@/lib/store';

const B2B_LISTINGS = [
  { id: 1, type: 'offer', title: 'Предложение: хлопковая пряжа 20/1, 50 тонн/мес', company: 'ООО «Текстиль Наманган»', price: '$3.20/кг', region: 'Наманганская обл.', date: '14 апр 2026' },
  { id: 2, type: 'demand', title: 'Ищу: упаковка картон A4, от 10 тыс. шт', company: 'ИП Каримов А.', price: 'договорная', region: 'г. Ташкент', date: '13 апр 2026' },
  { id: 3, type: 'offer', title: 'Предложение: IT-аутсорсинг (React/Node, команда 8 чел.)', company: 'ООО «Digital Uzb»', price: '$25–40/час', region: 'г. Ташкент', date: '12 апр 2026' },
  { id: 4, type: 'demand', title: 'Ищу: грузоперевозка, Ташкент–Самарканд, регулярно', company: 'ООО «Производство Плюс»', price: '6 млн сум/мес', region: 'Самаркандская обл.', date: '11 апр 2026' },
  { id: 5, type: 'offer', title: 'Предложение: складские услуги 500 м², класс B', company: 'ООО «Логистика Ташкент»', price: 'от 25 тыс. сум/м²', region: 'Ташкентская обл.', date: '10 апр 2026' },
];

const MY_APPLICATIONS = [
  { id: 'YARP-COM-2026-0142', title: 'Обращение в ГНК: разъяснение по НДС', to: 'Налоговый комитет', status: 'in-review' as const, statusLabel: 'На рассмотрении', date: '10 апр 2026' },
  { id: 'YARP-COM-2026-0128', title: 'Запрос справки в Минюст', to: 'Министерство юстиции', status: 'approved' as const, statusLabel: 'Ответ получен', date: '05 апр 2026' },
  { id: 'YARP-COM-2026-0115', title: 'Жалоба в Антимонопольный комитет', to: 'Антимонопольный комитет', status: 'submitted' as const, statusLabel: 'Принято', date: '02 апр 2026' },
  { id: 'YARP-COM-2026-0097', title: 'Консультация по таможенной пошлине', to: 'Таможенный комитет', status: 'approved' as const, statusLabel: 'Ответ получен', date: '28 мар 2026' },
];

const ADMIN_BY_AGENCY = [
  { agency: 'ГНК', count: 842 },
  { agency: 'Минюст', count: 517 },
  { agency: 'Таможня', count: 402 },
  { agency: 'МЭФ', count: 364 },
  { agency: 'IT-парк', count: 298 },
  { agency: 'Давактив', count: 201 },
  { agency: 'Кадастр', count: 156 },
  { agency: 'Антимон.', count: 67 },
];

export function A_Communications() {
  const [tab, setTab] = useTabs('b2b');
  const [b2bFilter, setB2bFilter] = useState<'all' | 'offer' | 'demand'>('all');
  const [contactOpen, setContactOpen] = useState<string | null>(null);
  const [createListingOpen, setCreateListingOpen] = useState(false);
  const role = useStore((s) => s.role);

  const filteredListings = B2B_LISTINGS.filter((l) => b2bFilter === 'all' || l.type === b2bFilter);

  return (
    <>
      <ModuleHero
        letter="а"
        title="B2B и B2G коммуникация"
        subtitle="Единое пространство для прямого диалога предпринимателя с ведомствами и для публикации B2B-предложений и запросов между компаниями."
        phase="Фаза 1 · до 01.07.2026"
      />

      <section className="container-wide py-10 md:py-12">
        <Tabs
          items={[
            { id: 'b2b', label: 'B2B — объявления', icon: <MessageSquare className="h-4 w-4" /> },
            { id: 'b2g', label: 'B2G — ведомства', icon: <Building2 className="h-4 w-4" /> },
            { id: 'my',  label: 'Мои обращения',   icon: <Inbox className="h-4 w-4" /> },
            ...(role === 'mef' ? [{ id: 'admin', label: 'Админ · модерация', icon: <Filter className="h-4 w-4" /> }] : []),
          ]}
          value={tab}
          onChange={setTab}
        />

        {/* ───── B2B ───── */}
        <TabPanel active={tab === 'b2b'}>
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="flex items-center gap-1.5 bg-bg-band rounded-lg p-1">
              {[
                { id: 'all', label: 'Все' },
                { id: 'offer', label: 'Предложения' },
                { id: 'demand', label: 'Запросы' },
              ].map((f) => {
                const active = b2bFilter === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setB2bFilter(f.id as typeof b2bFilter)}
                    className={`h-9 px-3 rounded-md text-sm font-medium transition-all ${
                      active ? 'bg-bg-white text-ink shadow-subtle' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
            <div className="flex-1 min-w-[200px] max-w-md">
              <Input leftIcon={<Search className="h-4 w-4" />} placeholder="Поиск по объявлениям…" />
            </div>
            <Button leftIcon={<Plus className="h-4 w-4" />} onClick={() => setCreateListingOpen(true)}>
              Разместить
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {filteredListings.map((l, i) => (
              <motion.div
                key={l.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
              >
                <Card hover className="h-full">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <Badge variant={l.type === 'offer' ? 'success' : 'info'}>
                      {l.type === 'offer' ? 'Предложение' : 'Запрос'}
                    </Badge>
                    <span className="text-xs text-ink-muted">{l.date}</span>
                  </div>
                  <CardTitle className="text-[16px] leading-snug">{l.title}</CardTitle>
                  <div className="mt-3 space-y-1.5 text-sm text-ink-muted">
                    <div className="flex items-center gap-2"><Building2 className="h-3.5 w-3.5" /> {l.company}</div>
                    <div>Цена: <span className="text-ink font-medium">{l.price}</span></div>
                    <div>Регион: <span className="text-ink">{l.region}</span></div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-ink-line flex justify-end">
                    <Button size="sm" variant="ghost">Связаться →</Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabPanel>

        {/* ───── B2G ───── */}
        <TabPanel active={tab === 'b2g'}>
          <div className="mb-6 text-ink-muted">
            Нажмите на ведомство, чтобы подать официальное обращение через единое окно Платформы.
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MINISTRIES.map((m, i) => (
              <motion.button
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                onClick={() => setContactOpen(m.id)}
                className="text-left group surface-card surface-card-hover p-5 focus-ring"
              >
                <div className="h-12 w-12 rounded-full bg-gold/10 text-gold flex items-center justify-center mb-3 group-hover:bg-gold group-hover:text-white transition-colors">
                  <Icon name={m.iconName} className="h-5 w-5" />
                </div>
                <div className="font-serif font-semibold text-ink text-[15px] leading-tight">
                  {MINISTRY_LABELS[m.nameKey].ru}
                </div>
                <div className="mt-1.5 text-xs text-ink-muted">
                  {MINISTRY_LABELS[m.jurisdictionKey].ru}
                </div>
                <div className="mt-4 text-sm text-gold font-medium">Написать обращение →</div>
              </motion.button>
            ))}
          </div>
        </TabPanel>

        {/* ───── My applications ───── */}
        <TabPanel active={tab === 'my'}>
          <div className="surface-card overflow-hidden">
            <div className="px-5 py-4 bg-bg-band border-b border-ink-line flex items-center gap-3">
              <Inbox className="h-5 w-5 text-ink-muted" />
              <div className="font-serif font-semibold">Мои обращения в ведомства</div>
              <span className="ml-auto text-sm text-ink-muted">{MY_APPLICATIONS.length} обращений</span>
            </div>
            <div className="divide-y divide-ink-line">
              {MY_APPLICATIONS.map((a) => (
                <div key={a.id} className="px-5 py-4 hover:bg-bg-band/50 transition-colors flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-ink leading-tight">{a.title}</div>
                    <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted">
                      <span className="font-mono">{a.id}</span>
                      <span>· {a.to}</span>
                      <span>· {a.date}</span>
                    </div>
                  </div>
                  <StatusPill status={a.status} label={a.statusLabel} />
                </div>
              ))}
            </div>
          </div>
        </TabPanel>

        {/* ───── Admin moderation ───── */}
        {role === 'mef' && (
          <TabPanel active={tab === 'admin'}>
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              {[
                { num: '2 847', label: 'Всего обращений', tone: 'navy', Icon: MessageSquare },
                { num: '423',   label: 'В работе',        tone: 'gold', Icon: Clock3 },
                { num: '2 290', label: 'Закрыто',         tone: 'success', Icon: CheckCircle2 },
                { num: '134',   label: 'Просрочено',      tone: 'danger', Icon: AlertCircle },
              ].map((k) => {
                const bgTone =
                  k.tone === 'navy' ? 'bg-navy text-white'
                  : k.tone === 'gold' ? 'bg-gold/10 text-gold'
                  : k.tone === 'success' ? 'bg-success/10 text-success'
                  : 'bg-danger/10 text-danger';
                return (
                  <Card key={k.label}>
                    <div className={`inline-flex h-10 w-10 rounded-xl items-center justify-center mb-3 ${bgTone}`}>
                      <k.Icon className="h-5 w-5" />
                    </div>
                    <div className="kpi-number text-ink">{k.num}</div>
                    <div className="mt-1 text-sm text-ink-muted">{k.label}</div>
                  </Card>
                );
              })}
            </div>

            <Card>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="h-5 w-5 text-gold" />
                <CardTitle>Распределение обращений по ведомствам</CardTitle>
              </div>
              <div className="h-64">
                <ResponsiveContainer>
                  <BarChart data={ADMIN_BY_AGENCY} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="agency" tick={{ fontSize: 12, fill: '#5A6575' }} stroke="#E5E7EB" />
                    <YAxis tick={{ fontSize: 12, fill: '#5A6575' }} stroke="#E5E7EB" />
                    <Tooltip
                      contentStyle={{ borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 13 }}
                      cursor={{ fill: '#F5EFE3', opacity: 0.5 }}
                    />
                    <Bar dataKey="count" fill="#8B6F3A" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </TabPanel>
        )}
      </section>

      {/* Ministry contact modal */}
      <Dialog
        open={contactOpen !== null}
        onClose={() => setContactOpen(null)}
        title={contactOpen ? `Обращение в ${MINISTRY_LABELS[MINISTRIES.find((m) => m.id === contactOpen)!.nameKey].ru}` : ''}
        description="Сообщение будет зарегистрировано в единой очереди обращений Платформы"
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setContactOpen(null)}>Отмена</Button>
            <Button leftIcon={<Send className="h-4 w-4" />} onClick={() => setContactOpen(null)}>Отправить</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Select
            label="Тип обращения"
            options={[
              { value: 'q', label: 'Разъяснение/консультация' },
              { value: 'c', label: 'Жалоба' },
              { value: 'p', label: 'Предложение' },
              { value: 'r', label: 'Запрос справки' },
            ]}
          />
          <Input label="Тема" placeholder="Коротко опишите тему обращения" />
          <Textarea label="Текст обращения" placeholder="Подробно изложите суть…" rows={6} />
          <div className="text-xs text-ink-muted">
            По Закону № 445 «Об обращениях физических и юридических лиц» ответ — в срок до 30 дней.
          </div>
        </div>
      </Dialog>

      {/* Create B2B listing modal */}
      <Dialog
        open={createListingOpen}
        onClose={() => setCreateListingOpen(false)}
        title="Разместить объявление"
        description="Ваше объявление увидят все верифицированные МСБ в Платформе"
        footer={
          <>
            <Button variant="ghost" onClick={() => setCreateListingOpen(false)}>Отмена</Button>
            <Button onClick={() => setCreateListingOpen(false)}>Опубликовать</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Select
            label="Тип"
            options={[
              { value: 'offer', label: 'Предложение (я продаю/предлагаю)' },
              { value: 'demand', label: 'Запрос (я ищу/покупаю)' },
            ]}
          />
          <Input label="Заголовок" placeholder="Например: Хлопковая пряжа 20/1, 50 тонн/мес" />
          <Textarea label="Описание" placeholder="Характеристики, условия, сроки…" rows={4} />
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Цена" placeholder="или «договорная»" />
            <Input label="Регион" placeholder="Ташкент, Наманган…" />
          </div>
        </div>
      </Dialog>
    </>
  );
}
