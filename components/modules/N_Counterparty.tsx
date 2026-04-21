'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search, ShieldCheck, AlertTriangle, CheckCircle2, XCircle, Clock, FileText,
  Building, Gavel, Coins, Users, MapPin, Sparkles, ExternalLink,
} from 'lucide-react';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface CheckResult {
  verdict: 'ok' | 'warn' | 'risk';
  label: string;
  detail: string;
}

const DEMO_RESULTS: Record<string, CheckResult> = {
  reg:         { verdict: 'ok',   label: 'Регистрация',          detail: 'Зарегистрировано в Минюсте 14.03.2019 · действующее' },
  address:     { verdict: 'ok',   label: 'Юридический адрес',    detail: 'Не адрес массовой регистрации · 1 компания' },
  tax:         { verdict: 'warn', label: 'Налоговая история',    detail: 'Задолженность 1.2 млн сум, возникла 12.03.2026' },
  msp:         { verdict: 'ok',   label: 'Реестр МСБ',           detail: 'В реестре с 2019, категория «среднее»' },
  court:       { verdict: 'ok',   label: 'Судебные дела',        detail: '0 открытых дел · 2 завершённых (хозяйственные)' },
  disqual:     { verdict: 'ok',   label: 'Дисквалификация',      detail: 'Руководители не дисквалифицированы' },
  sanction:    { verdict: 'ok',   label: 'Санкции и чёрные списки', detail: 'Не находится в списках' },
  customs:     { verdict: 'ok',   label: 'Таможенные нарушения', detail: '0 правонарушений · 34 декларации за 12 мес' },
  bankruptcy:  { verdict: 'ok',   label: 'Банкротство',          detail: 'Производство не возбуждалось' },
  procurement: { verdict: 'ok',   label: 'Госзакупки',           detail: '8 контрактов · 4.2 млрд сум · исполнено 100%' },
};

const RECENT_CHECKS = [
  { inn: '301234567', name: 'ООО «Karimov Tekstil»',     checked: '2 часа назад', risk: 'low' as const },
  { inn: '302857114', name: 'ООО «Zarafshan Agro»',       checked: 'вчера',        risk: 'low' as const },
  { inn: '305991407', name: 'Агрокластер «Oltin Vodiy»', checked: '3 дня назад',  risk: 'medium' as const },
];

export function N_Counterparty() {
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setShown(true);
  };

  return (
    <section className="container-wide py-10 md:py-14 space-y-8">
      {/* ─── Search hero ─── */}
      <Card padding="lg" tone="navy" className="text-white relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-30 pointer-events-none" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <Badge variant="new">NEW</Badge>
            <span className="text-xs uppercase tracking-wider text-gold-light">Адаптация мсп.рф · ФНС-модель</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl text-white mb-2">Проверьте контрагента за секунды</h2>
          <p className="text-white/75 max-w-2xl text-sm mb-6">
            Бесплатно, без ограничений по запросам. Источники: Минюст (Adliya*), Soliq (GNK*),
            ГТК, реестр дисквалифицированных лиц, судебная статистика, реестр госзакупок.
          </p>

          <form onSubmit={handleSearch} className="flex gap-2 max-w-2xl">
            <div className="flex-1 relative">
              <Search className="h-5 w-5 text-white/60 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Введите ИНН, ПИНФЛ или название юрлица…"
                className="w-full pl-12 pr-4 h-12 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-gold focus:bg-white/15"
              />
            </div>
            <Button type="submit" size="lg">Проверить</Button>
          </form>

          <div className="mt-4 text-xs text-white/55 flex flex-wrap gap-4">
            <button onClick={() => { setQuery('301234567'); setShown(true); }} className="hover:text-gold-light">
              → 301234567 · ООО «Karimov Tekstil»
            </button>
            <span>·</span>
            <button onClick={() => { setQuery('305991407'); setShown(true); }} className="hover:text-gold-light">
              → 305991407 · Агрокластер «Oltin Vodiy»
            </button>
          </div>
        </div>
      </Card>

      {/* ─── Result card (shown after search) ─── */}
      {shown && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <Card padding="lg">
            <div className="flex items-start justify-between flex-wrap gap-3 mb-4 pb-4 border-b border-ink-line">
              <div>
                <div className="text-xs text-ink-muted font-mono">ИНН {query || '301234567'}</div>
                <CardTitle className="mt-1">ООО «Karimov Tekstil»</CardTitle>
                <CardDescription className="mt-0.5">
                  Производство текстильной продукции · г. Ташкент, Яшнабадский р-н ·
                  зарегистрировано 14.03.2019
                </CardDescription>
              </div>
              <div className="text-right">
                <Badge variant="warning">1 предупреждение</Badge>
                <div className="text-xs text-ink-muted mt-2">По 10 из 10 параметров</div>
              </div>
            </div>

            {/* Grid of checks */}
            <div className="grid md:grid-cols-2 gap-2">
              {Object.entries(DEMO_RESULTS).map(([key, r]) => (
                <CheckRow key={key} result={r} />
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-ink-line grid md:grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-bg-band/40">
                <div className="flex items-center gap-2 mb-1">
                  <Users className="h-4 w-4 text-gold" />
                  <div className="text-sm font-medium text-ink">Руководство</div>
                </div>
                <div className="text-xs text-ink-muted">Каримов А. К. · директор с 2019</div>
                <div className="text-xs text-ink-muted">Юлдашева М. · главный бухгалтер</div>
              </div>
              <div className="p-3 rounded-lg bg-bg-band/40">
                <div className="flex items-center gap-2 mb-1">
                  <Coins className="h-4 w-4 text-gold" />
                  <div className="text-sm font-medium text-ink">Финансовые показатели</div>
                </div>
                <div className="text-xs text-ink-muted">Выручка 2025: 8.4 млрд сум</div>
                <div className="text-xs text-ink-muted">Налогов уплачено: 410 млн сум</div>
              </div>
              <div className="p-3 rounded-lg bg-bg-band/40">
                <div className="flex items-center gap-2 mb-1">
                  <Building className="h-4 w-4 text-gold" />
                  <div className="text-sm font-medium text-ink">Размер бизнеса</div>
                </div>
                <div className="text-xs text-ink-muted">42 сотрудника · категория «среднее»</div>
                <div className="text-xs text-ink-muted">В реестре МСБ с 2019</div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <Button size="sm" leftIcon={<FileText className="h-4 w-4" />}>Скачать PDF</Button>
              <Button size="sm" variant="ghost" leftIcon={<ExternalLink className="h-4 w-4" />}>Открыть в Минюсте</Button>
              <Button size="sm" variant="ghost">Добавить в избранное</Button>
            </div>
          </Card>
        </motion.div>
      )}

      {/* ─── Sources + Recent ─── */}
      <div className="grid lg:grid-cols-[2fr_1fr] gap-5">
        <Card padding="lg">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="h-5 w-5 text-gold" />
            <CardTitle className="text-[16px]">По 10 параметрам · из государственных источников</CardTitle>
          </div>
          <div className="grid md:grid-cols-2 gap-2">
            {[
              { src: 'Минюст (Adliya*)',           what: 'Реестр юрлиц и ИП, статус, адрес, учредители' },
              { src: 'Soliq (GNK*)',               what: 'Налоговая задолженность, реестр плательщиков МСБ' },
              { src: 'ГТК',                        what: 'Таможенные декларации и нарушения' },
              { src: 'Суды',                       what: 'Открытые и завершённые дела' },
              { src: 'Реестр дисквалификации',     what: 'Запреты руководителям на должности' },
              { src: 'Реестр адресов',             what: 'Массовая регистрация по юр.адресу' },
              { src: 'Госзакупки · xarid.uz',      what: 'Контракты, исполнение, штрафы' },
              { src: 'Санкционные списки',         what: 'Международные и национальные ограничения' },
              { src: 'Единый реестр МСБ',          what: 'Категория · дата включения · статус' },
              { src: 'Банкротство',                what: 'История производств по банкротству' },
            ].map((s) => (
              <div key={s.src} className="flex items-start gap-2 p-2.5 rounded-lg bg-bg-band/40">
                <div className="h-1.5 w-1.5 rounded-full bg-gold mt-1.5 shrink-0" />
                <div>
                  <div className="text-[13px] font-medium text-ink">{s.src}</div>
                  <div className="text-[11.5px] text-ink-muted">{s.what}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card padding="lg">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-5 w-5 text-gold" />
            <CardTitle className="text-[16px]">Недавние проверки</CardTitle>
          </div>
          <div className="space-y-2">
            {RECENT_CHECKS.map((c) => (
              <div key={c.inn} className="p-3 rounded-lg border border-ink-line hover:border-gold/40 cursor-pointer transition-colors">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-mono text-ink-muted">{c.inn}</span>
                  <Badge variant={c.risk === 'low' ? 'success' : 'warning'}>
                    {c.risk === 'low' ? 'низкий риск' : 'средний риск'}
                  </Badge>
                </div>
                <div className="text-sm text-ink leading-snug">{c.name}</div>
                <div className="text-xs text-ink-muted mt-1">{c.checked}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* ─── Footer callout ─── */}
      <Card padding="lg" className="border-success/25 bg-success/[0.03]">
        <div className="flex items-start gap-4">
          <div className="h-10 w-10 rounded-lg bg-success/10 text-success flex items-center justify-center shrink-0">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="font-serif font-semibold text-ink">Предложение из международного опыта</div>
            <CardDescription className="mt-1">
              Референс — сервис «Проверка контрагента» на <strong>мсп.рф</strong> (Корпорация МСП · Россия). Запущен в декабре 2022, проверка по 20+ параметрам из данных ФНС, бесплатно и без ограничений. В Узбекистане такого единого сервиса нет — проверка делается вручную по 5–7 источникам. Этот модуль предлагаем как НОВЫЙ на витрину 01.07.2026.
            </CardDescription>
            <div className="mt-3 flex gap-2 flex-wrap">
              <Badge variant="new">NEW · на витрину 01.07.2026</Badge>
              <Badge variant="outline">Бесплатно и без ограничений</Badge>
              <Badge variant="outline">Связан с модулем (а) B2B/B2G</Badge>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}

function CheckRow({ result }: { result: CheckResult }) {
  const Icon = result.verdict === 'ok' ? CheckCircle2 : result.verdict === 'warn' ? AlertTriangle : XCircle;
  const color = result.verdict === 'ok' ? 'text-success' : result.verdict === 'warn' ? 'text-gold' : 'text-danger';
  const bg = result.verdict === 'ok' ? 'bg-success/10' : result.verdict === 'warn' ? 'bg-gold/10' : 'bg-danger/10';
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg border border-ink-line bg-bg-white">
      <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${bg} ${color}`}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-medium text-ink">{result.label}</div>
        <div className="text-xs text-ink-muted mt-0.5 leading-snug">{result.detail}</div>
      </div>
    </div>
  );
}
