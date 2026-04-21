'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { MapPin, Warehouse, TrendingUp, Briefcase, Users2, Sparkles, Plus, ShieldCheck, LandPlot } from 'lucide-react';
import { Tabs, TabPanel } from '@/components/ui/Tabs';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Dialog } from '@/components/ui/Dialog';
import { useT } from '@/lib/i18n';
import { useStore } from '@/lib/store';
import { UzMap } from './D_UzMap';
import { REGIONS } from '@/lib/data/regions';
import { LOTS, getLotsByRegion } from '@/lib/data/davaktiv_lots';

const USER_HOME_REGION = 'tashkent_c'; // Алишер Каримов — entrepreneur persona lives here

export function DGeoanalytics() {
  const t = useT();
  const role = useStore((s) => s.role);
  const [tab, setTab] = useState('map');
  const [selectedRegion, setSelectedRegion] = useState<string | null>('tashkent_c');

  return (
    <div className="container-wide py-10 md:py-14">
      <Tabs
        items={[
          { id: 'map',       label: 'Карта регионов' },
          { id: 'here-to-go', label: 'Куда пойти' },
          { id: 'hokim',     label: 'Панель хокимията' },
          { id: 'heat',      label: 'Heat map · МСБ' },
        ]}
        value={tab}
        onChange={setTab}
        size="lg"
      />

      <TabPanel active={tab === 'map'}>
        <MapTab selected={selectedRegion} onSelect={setSelectedRegion} entrepreneur={role === 'entrepreneur'} />
      </TabPanel>

      <TabPanel active={tab === 'here-to-go'}>
        <HereToGoTab />
      </TabPanel>

      <TabPanel active={tab === 'hokim'}>
        <HokimTab allowEdit={role === 'hokim'} />
      </TabPanel>

      <TabPanel active={tab === 'heat'}>
        <HeatMapTab />
      </TabPanel>
    </div>
  );
}

/* ─────────── Tab 1: interactive map ─────────── */
function MapTab({ selected, onSelect, entrepreneur }: { selected: string | null; onSelect: (id: string) => void; entrepreneur: boolean }) {
  const highlightIds = entrepreneur ? [USER_HOME_REGION] : [];
  const sel = REGIONS.find((r) => r.id === selected);
  const lots = selected ? getLotsByRegion(selected) : [];

  return (
    <>
      {entrepreneur && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-5 rounded-xl bg-gold/10 border border-gold/30 px-5 py-3 flex items-center gap-3"
        >
          <Sparkles className="h-5 w-5 text-gold shrink-0" />
          <div className="text-sm text-ink">
            <strong>Ваш бизнес расположен в г. Ташкенте, Яшнабадском районе.</strong> Регион выделен золотом на карте.
          </div>
        </motion.div>
      )}
      <div className="grid lg:grid-cols-[3fr_2fr] gap-5">
        <Card padding="none" className="overflow-hidden">
          <UzMap selected={selected} onSelect={onSelect} highlightIds={highlightIds} className="p-2" />
        </Card>

        <div>
          {sel ? (
            <motion.div
              key={sel.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
            >
              <Card padding="lg">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gold/10 text-gold flex items-center justify-center">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <CardTitle>{sel.name_ru}</CardTitle>
                    <CardDescription>{sel.spec}</CardDescription>
                    {highlightIds.includes(sel.id) && (
                      <Badge variant="priority-solid" className="mt-2">
                        <ShieldCheck className="h-3 w-3" /> Рекомендуется по вашему бизнесу
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-bg-band p-3">
                    <div className="text-xs text-ink-muted uppercase tracking-wider">Плотность МСБ</div>
                    <div className="font-serif text-2xl font-semibold text-navy mt-1">{sel.smeDensity}<span className="text-xs text-ink-muted"> /1000</span></div>
                  </div>
                  <div className="rounded-lg bg-bg-band p-3">
                    <div className="text-xs text-ink-muted uppercase tracking-wider">Лотов Давактив</div>
                    <div className="font-serif text-2xl font-semibold text-gold mt-1">{sel.lots}</div>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="text-sm font-medium text-ink mb-2">Топ-3 отрасли</div>
                  <div className="flex flex-wrap gap-2">
                    {sel.topIndustries.map((ind) => (
                      <span key={ind} className="chip">{ind}</span>
                    ))}
                  </div>
                </div>

                {lots.length > 0 && (
                  <div className="mt-5">
                    <div className="text-sm font-medium text-ink mb-2">Свободные лоты</div>
                    <div className="space-y-2">
                      {lots.slice(0, 3).map((l) => (
                        <div key={l.id} className="rounded-lg border border-ink-line bg-bg-white p-3 flex items-start gap-3">
                          <Warehouse className="h-4 w-4 text-gold mt-0.5 shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-ink">{l.type}</div>
                            <div className="text-xs text-ink-muted mt-0.5">{l.address} · {l.areaSqm} м²</div>
                            <div className="text-xs text-gold font-semibold mt-1">
                              {(l.priceMonthUzs / 1_000_000).toFixed(1)} млн сум/мес
                            </div>
                          </div>
                          <Badge variant={l.status === 'available' ? 'success' : 'outline'}>
                            {l.status === 'available' ? 'свободно' : 'занято'}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            </motion.div>
          ) : (
            <Card padding="lg">
              <div className="text-center py-8">
                <MapPin className="h-10 w-10 text-ink-muted mx-auto mb-3 opacity-40" />
                <div className="text-ink-muted">Кликните на регион, чтобы увидеть паспорт</div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}

/* ─────────── Tab 2: "here to go" scoring ─────────── */
function HereToGoTab() {
  const [form, setForm] = useState({ industry: 'manufacturing', budget: '200', employees: '20', priority: 'near-tashkent' });
  const [results, setResults] = useState<null | Array<{ region: typeof REGIONS[number]; score: number; reasons: string[] }>>(null);

  function compute() {
    const scores = REGIONS.map((r) => {
      let score = 50;
      const reasons: string[] = [];
      if (form.priority === 'near-tashkent' && (r.id === 'tashkent_c' || r.id === 'tashkent_o')) {
        score += 25;
        reasons.push('Близко к столице и логистическим узлам');
      }
      if (form.priority === 'cheap-rent' && r.id !== 'tashkent_c') {
        score += 15;
        reasons.push('Низкие ставки аренды');
      }
      if (form.priority === 'benefits' && ['karakalpakstan', 'jizzakh', 'surkhandarya'].includes(r.id)) {
        score += 20;
        reasons.push('Расширенные налоговые льготы для приоритетных районов');
      }
      const indMatch = r.topIndustries.some((i) => i.toLowerCase().includes(form.industry));
      if (indMatch) { score += 15; reasons.push(`Специализация региона соответствует вашей отрасли`); }
      if (r.lots >= 5) { score += 8; reasons.push(`${r.lots} свободных лотов Давактив`); }
      return { region: r, score: Math.min(100, score), reasons };
    });
    scores.sort((a, b) => b.score - a.score);
    setResults(scores.slice(0, 3));
  }

  return (
    <div className="grid lg:grid-cols-[1fr_1.3fr] gap-6">
      <Card padding="lg">
        <CardTitle>Параметры вашего бизнеса</CardTitle>
        <CardDescription>Рассчитаем 3 рекомендованных региона</CardDescription>
        <div className="mt-5 space-y-4">
          <Select
            label="Отрасль"
            options={[
              { value: 'manufacturing', label: 'Промышленность' },
              { value: 'текстиль', label: 'Текстиль' },
              { value: 'сельхоз', label: 'Сельское хозяйство' },
              { value: 'туризм', label: 'Туризм' },
              { value: 'ит', label: 'ИТ' },
            ]}
            value={form.industry}
            onChange={(e) => setForm({ ...form, industry: e.target.value })}
          />
          <Input
            label="Бюджет инвестиций, млн сум"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            rightAddon="млн"
          />
          <Input
            label="Планируемое число сотрудников"
            value={form.employees}
            onChange={(e) => setForm({ ...form, employees: e.target.value })}
            rightAddon="чел."
          />
          <Select
            label="Приоритет при выборе"
            options={[
              { value: 'near-tashkent', label: 'Близость к Ташкенту' },
              { value: 'cheap-rent',    label: 'Дешёвая аренда' },
              { value: 'benefits',      label: 'Максимум льгот' },
            ]}
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
          />
          <Button fullWidth onClick={compute}>Получить рекомендации</Button>
        </div>
      </Card>

      <div>
        {!results ? (
          <Card padding="lg" className="h-full flex items-center justify-center text-center">
            <div>
              <TrendingUp className="h-10 w-10 text-ink-muted mx-auto mb-3 opacity-40" />
              <div className="text-ink-muted">Заполните параметры и нажмите «Получить рекомендации»</div>
            </div>
          </Card>
        ) : (
          <AnimatePresence>
            <div className="space-y-3">
              {results.map((r, i) => (
                <motion.div
                  key={r.region.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                >
                  <Card>
                    <div className="flex items-start gap-4">
                      <div className={`font-serif text-2xl font-bold w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        i === 0 ? 'bg-gold text-white' : i === 1 ? 'bg-gold/30 text-gold-dark' : 'bg-bg-band text-ink-muted'
                      }`}>
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <CardTitle className="text-[17px]">{r.region.name_ru}</CardTitle>
                          <div className="text-right">
                            <div className="font-serif font-bold text-2xl text-gold">{r.score}</div>
                            <div className="text-xs text-ink-muted uppercase tracking-wider">из 100</div>
                          </div>
                        </div>
                        <CardDescription>{r.region.spec}</CardDescription>
                        <ul className="mt-3 space-y-1">
                          {r.reasons.map((rr, j) => (
                            <li key={j} className="text-sm text-ink flex items-start gap-2">
                              <ShieldCheck className="h-4 w-4 text-success mt-0.5 shrink-0" /> {rr}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

/* ─────────── Tab 3: hokim admin panel ─────────── */
function HokimTab({ allowEdit }: { allowEdit: boolean }) {
  const [addOpen, setAddOpen] = useState(false);
  return (
    <div>
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold">Управление Яшнабадским районом</h2>
          <p className="text-sm text-ink-muted mt-1">
            Специализация района и свободные лоты.
          </p>
        </div>
        {allowEdit ? (
          <Button leftIcon={<Plus className="h-4 w-4" />} onClick={() => setAddOpen(true)}>Добавить лот</Button>
        ) : (
          <Badge variant="outline">Просмотр только для роли хокимията</Badge>
        )}
      </div>

      {/* Specialization editor */}
      <Card padding="lg" className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <LandPlot className="h-5 w-5 text-gold" />
          <CardTitle>Специализация района</CardTitle>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <Input
            label="Основная специализация"
            defaultValue="Финансы · ИТ · услуги · логистика"
            disabled={!allowEdit}
          />
          <Input
            label="Приоритетные отрасли для привлечения"
            defaultValue="ИТ, fintech, логистика"
            disabled={!allowEdit}
          />
        </div>
      </Card>

      {/* Lots table */}
      <Card padding="none" className="overflow-hidden">
        <div className="p-5 border-b border-ink-line flex items-center justify-between">
          <CardTitle>Лоты Давактив района</CardTitle>
          <Badge variant="info">{LOTS.filter((l) => l.regionId === 'tashkent_c').length} лот(а)</Badge>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-ink-muted bg-bg-band">
              <th className="py-3 px-5 font-medium">ID</th>
              <th className="py-3 px-5 font-medium">Тип</th>
              <th className="py-3 px-5 font-medium">Адрес</th>
              <th className="py-3 px-5 font-medium text-right">Площадь</th>
              <th className="py-3 px-5 font-medium text-right">Цена/мес</th>
              <th className="py-3 px-5 font-medium">Статус</th>
            </tr>
          </thead>
          <tbody>
            {LOTS.slice(0, 5).map((l) => (
              <tr key={l.id} className="border-t border-ink-line hover:bg-bg-band/60 transition-colors">
                <td className="py-3 px-5 font-mono text-xs text-ink-muted">{l.id}</td>
                <td className="py-3 px-5 font-medium text-ink">{l.type}</td>
                <td className="py-3 px-5 text-ink-muted text-xs">{l.address}</td>
                <td className="py-3 px-5 text-right font-mono">{l.areaSqm} м²</td>
                <td className="py-3 px-5 text-right font-mono font-semibold text-ink">{(l.priceMonthUzs / 1_000_000).toFixed(1)} млн</td>
                <td className="py-3 px-5">
                  <Badge variant={l.status === 'available' ? 'success' : l.status === 'reserved' ? 'warning' : 'queue'}>
                    {l.status === 'available' ? 'свободно' : l.status === 'reserved' ? 'резерв' : 'аренда'}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Add lot dialog */}
      <Dialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Добавить лот Давактив"
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setAddOpen(false)}>Отмена</Button>
            <Button onClick={() => setAddOpen(false)}>Опубликовать лот</Button>
          </>
        }
      >
        <div className="grid md:grid-cols-2 gap-4">
          <Select label="Тип объекта" options={[
            { value: 'cex', label: 'Производственный цех' },
            { value: 'sklad', label: 'Склад' },
            { value: 'office', label: 'Офисное помещение' },
          ]} />
          <Input label="Адрес" placeholder="Район, улица, дом" />
          <Input label="Площадь" rightAddon="м²" />
          <Input label="Цена за месяц" rightAddon="сум" />
          <Input label="Контакт" placeholder="+998 71 ..." />
          <Select label="Статус" options={[
            { value: 'available', label: 'Свободно' },
            { value: 'reserved',  label: 'Резерв' },
          ]} />
        </div>
      </Dialog>
    </div>
  );
}

/* ─────────── Tab 4: heat map ─────────── */
function HeatMapTab() {
  const data = [...REGIONS]
    .map((r) => ({ name: r.name_ru.replace(' обл.', '').replace('Республика ', ''), density: r.smeDensity }))
    .sort((a, b) => b.density - a.density);
  return (
    <Card padding="lg">
      <CardTitle>Плотность МСБ по регионам</CardTitle>
      <CardDescription>Число МСБ на 1000 человек населения</CardDescription>
      <div className="h-96 mt-5">
        <ResponsiveContainer>
          <BarChart data={data} layout="vertical" margin={{ top: 10, right: 16, left: 20, bottom: 0 }}>
            <CartesianGrid horizontal={false} stroke="#EFF1F4" />
            <XAxis type="number" fontSize={11} stroke="#5A6575" tickLine={false} axisLine={false} />
            <YAxis type="category" dataKey="name" fontSize={11} stroke="#1B2A3D" width={170} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 13 }} cursor={{ fill: 'rgba(139,111,58,0.08)' }} />
            <Bar dataKey="density" radius={[0, 6, 6, 0]}>
              {data.map((_, i) => (
                <Cell key={i} fill={i === 0 ? '#8B6F3A' : i < 5 ? '#B08D4C' : '#C5A476'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
