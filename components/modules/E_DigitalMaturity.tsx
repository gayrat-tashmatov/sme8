'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Factory, Store, Briefcase, Cpu, Play, Settings, Plus, Gauge } from 'lucide-react';
import { Tabs, TabPanel } from '@/components/ui/Tabs';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/Progress';
import { useT } from '@/lib/i18n';
import { useStore } from '@/lib/store';
import { SURVEYS, QUESTIONS, QUESTION_TEXT, DIMENSIONS, DIMENSION_LABELS } from '@/lib/data/maturity';
import { MaturityResult } from './E_MaturityResult';

const ICONS: Record<string, typeof Factory> = {
  Factory, Store, Briefcase, Cpu,
};

type View = 'catalog' | 'flow' | 'result' | 'admin';

export function EDigitalMaturity() {
  const t = useT();
  const role = useStore((s) => s.role);
  const [tab, setTab] = useState<View>('catalog');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [qi, setQi] = useState(0);

  function startFlow() {
    setAnswers({});
    setQi(0);
    setTab('flow');
  }

  function setAnswer(id: string, val: number) {
    setAnswers((a) => ({ ...a, [id]: val }));
  }

  function next() {
    if (qi < QUESTIONS.length - 1) setQi(qi + 1);
    else setTab('result');
  }

  // compute dimension scores
  const dimensionScores = Object.fromEntries(
    DIMENSIONS.map((d) => {
      const qs = QUESTIONS.filter((q) => q.dimension === d.key);
      const vals = qs.map((q) => answers[q.id] ?? 0);
      const avg = vals.reduce((a, b) => a + b, 0) / Math.max(1, vals.length);
      return [d.key, Math.round((avg / 5) * 100)];
    }),
  );

  return (
    <div className="container-wide py-10 md:py-14">
      <Tabs
        items={[
          { id: 'catalog', label: 'Каталог опросников' },
          { id: 'flow',    label: 'Прохождение' },
          { id: 'result',  label: 'Результат' },
          { id: 'admin',   label: 'Конструктор (admin)' },
        ]}
        value={tab}
        onChange={(v) => setTab(v as View)}
        size="lg"
      />

      <TabPanel active={tab === 'catalog'}>
        <div className="mb-6 max-w-2xl">
          <h2 className="font-serif text-2xl font-semibold">Выберите опросник по профилю бизнеса</h2>
          <p className="text-sm text-ink-muted mt-1">Результат определит уровень (Bronze/Silver/Gold/Platinum) и даст персональные рекомендации.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SURVEYS.map((s, i) => {
            const Ic = ICONS[s.iconName] ?? Factory;
            return (
              <motion.button
                key={s.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                onClick={startFlow}
                className="surface-card surface-card-hover p-5 text-left group focus-ring"
              >
                <div
                  className="h-12 w-12 rounded-xl flex items-center justify-center mb-4 transition-colors"
                  style={{ background: `${s.color}18`, color: s.color }}
                >
                  <Ic className="h-6 w-6" />
                </div>
                <div className="font-serif font-semibold text-lg text-ink">{s.title_ru}</div>
                <div className="text-xs text-ink-muted mt-1.5 flex items-center gap-2">
                  <span>{s.duration}</span>
                  <span>·</span>
                  <span>{s.questions} вопросов</span>
                </div>
                <div className="mt-4 text-sm text-gold font-medium flex items-center gap-1">
                  <Play className="h-3.5 w-3.5" /> Начать опрос
                </div>
              </motion.button>
            );
          })}
        </div>
      </TabPanel>

      <TabPanel active={tab === 'flow'}>
        <FlowPanel
          qi={qi}
          answers={answers}
          onAnswer={setAnswer}
          onNext={next}
          onBack={() => setQi(Math.max(0, qi - 1))}
        />
      </TabPanel>

      <TabPanel active={tab === 'result'}>
        {Object.keys(answers).length === 0 ? (
          <EmptyResult onStart={() => setTab('catalog')} />
        ) : (
          <MaturityResult dimensionScores={dimensionScores} onRestart={() => setTab('catalog')} />
        )}
      </TabPanel>

      <TabPanel active={tab === 'admin'}>
        {role === 'mef' ? (
          <AdminConstructor />
        ) : (
          <div className="surface-card p-10 text-center">
            <div className="mx-auto h-14 w-14 rounded-full bg-gold/10 text-gold flex items-center justify-center mb-4">
              <Settings className="h-7 w-7" />
            </div>
            <h3 className="font-serif text-xl font-semibold">Конструктор опросников</h3>
            <p className="mt-2 text-ink-muted">Доступно только для роли «Администратор МЭФ». Переключите роль в шапке.</p>
          </div>
        )}
      </TabPanel>
    </div>
  );
}

function FlowPanel({ qi, answers, onAnswer, onNext, onBack }: { qi: number; answers: Record<string, number>; onAnswer: (id: string, v: number) => void; onNext: () => void; onBack: () => void }) {
  const q = QUESTIONS[qi];
  const dim = DIMENSIONS.find((d) => d.key === q.dimension)!;
  const pct = ((qi + 1) / QUESTIONS.length) * 100;
  const val = answers[q.id];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-ink-muted">Вопрос {qi + 1} из {QUESTIONS.length}</span>
          <Badge variant="warning">{DIMENSION_LABELS[dim.labelKey].ru}</Badge>
        </div>
        <ProgressBar value={pct} tone="gold" height="md" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.25 }}
        >
          <Card padding="lg">
            <div className="font-serif text-2xl font-semibold text-ink leading-snug">
              {QUESTION_TEXT[q.textKey]}
            </div>
            <p className="text-sm text-ink-muted mt-3">Оцените по шкале от 1 (совсем нет) до 5 (полностью внедрено).</p>

            <div className="mt-8 grid grid-cols-5 gap-2 md:gap-3">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => onAnswer(q.id, n)}
                  className={`h-16 rounded-xl border-2 font-serif text-2xl font-bold transition-all focus-ring ${
                    val === n
                      ? 'bg-gold text-white border-gold shadow-card scale-105'
                      : 'bg-bg-white text-ink border-ink-line hover:border-gold hover:bg-gold-soft'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="mt-3 flex justify-between text-xs text-ink-muted px-1">
              <span>Совсем нет</span>
              <span>Полностью</span>
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} disabled={qi === 0}>← Назад</Button>
        <Button onClick={onNext} disabled={val === undefined}>
          {qi === QUESTIONS.length - 1 ? 'Посмотреть результат' : 'Далее →'}
        </Button>
      </div>
    </div>
  );
}

function EmptyResult({ onStart }: { onStart: () => void }) {
  return (
    <div className="surface-card p-10 text-center">
      <div className="mx-auto h-14 w-14 rounded-full bg-gold/10 text-gold flex items-center justify-center mb-4">
        <Gauge className="h-7 w-7" />
      </div>
      <h3 className="font-serif text-xl font-semibold">Результат появится после опроса</h3>
      <p className="mt-2 text-ink-muted">Выберите опросник и ответьте на 15 вопросов.</p>
      <Button className="mt-6" onClick={onStart}>Перейти в каталог</Button>
    </div>
  );
}

function AdminConstructor() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold">Конструктор опросников</h2>
          <p className="text-sm text-ink-muted mt-1">Управляйте вопросами, связывайте их с мерами поддержки.</p>
        </div>
        <Button leftIcon={<Plus className="h-4 w-4" />}>Создать опросник</Button>
      </div>

      <Card padding="none" className="overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-ink-muted bg-bg-band">
              <th className="py-3 px-5 font-medium">Опросник</th>
              <th className="py-3 px-5 font-medium">Вопросов</th>
              <th className="py-3 px-5 font-medium">Время</th>
              <th className="py-3 px-5 font-medium">Прохождений</th>
              <th className="py-3 px-5 font-medium">Статус</th>
              <th className="py-3 px-5"></th>
            </tr>
          </thead>
          <tbody>
            {SURVEYS.map((s, i) => (
              <tr key={s.id} className="border-t border-ink-line hover:bg-bg-band/60 transition-colors">
                <td className="py-3 px-5 font-medium text-ink">{s.title_ru}</td>
                <td className="py-3 px-5 font-mono">{s.questions}</td>
                <td className="py-3 px-5 text-ink-muted">{s.duration}</td>
                <td className="py-3 px-5 font-mono">{1234 + i * 287}</td>
                <td className="py-3 px-5"><Badge variant="success">активен</Badge></td>
                <td className="py-3 px-5 text-right">
                  <Button variant="ghost" size="sm">Редактировать</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card padding="lg" className="mt-6">
        <CardTitle>Связывание вопросов с мерами поддержки</CardTitle>
        <CardDescription>Пример: низкий балл в «Технологии» → рекомендация меры M015 «Грант на цифровизацию МСБ»</CardDescription>
        <div className="mt-5 grid md:grid-cols-3 gap-3">
          {DIMENSIONS.slice(0, 3).map((d) => (
            <div key={d.key} className="rounded-lg border border-ink-line bg-bg-band p-4">
              <div className="text-xs uppercase tracking-wider text-ink-muted mb-1">Измерение</div>
              <div className="font-serif font-semibold text-ink">{DIMENSION_LABELS[d.labelKey].ru}</div>
              <div className="mt-3 text-xs text-ink-muted">→ связано с мерами</div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {['M005', 'M014', 'M015'].map((id) => <span key={id} className="chip font-mono text-xs">{id}</span>)}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
