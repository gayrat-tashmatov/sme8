import type { MaturityDimension, MaturityQuestion, Course } from '@/lib/types';

/** 6 dimensions of digital maturity assessment. */
export const DIMENSIONS: MaturityDimension[] = [
  { key: 'processes', labelKey: 'maturity.dim.processes' },
  { key: 'people',    labelKey: 'maturity.dim.people' },
  { key: 'data',      labelKey: 'maturity.dim.data' },
  { key: 'tech',      labelKey: 'maturity.dim.tech' },
  { key: 'security',  labelKey: 'maturity.dim.security' },
  { key: 'customer',  labelKey: 'maturity.dim.customer' },
];

export const DIMENSION_LABELS: Record<string, { ru: string; uz: string; en: string }> = {
  'maturity.dim.processes': { ru: 'Процессы',        uz: 'Jarayonlar',     en: 'Processes' },
  'maturity.dim.people':    { ru: 'Люди и навыки',    uz: 'Odamlar va koʻnikmalar', en: 'People & Skills' },
  'maturity.dim.data':      { ru: 'Данные',           uz: 'Maʼlumotlar',    en: 'Data' },
  'maturity.dim.tech':      { ru: 'Технологии',       uz: 'Texnologiyalar', en: 'Technology' },
  'maturity.dim.security':  { ru: 'Безопасность',    uz: 'Xavfsizlik',     en: 'Security' },
  'maturity.dim.customer':  { ru: 'Клиентоориентированность', uz: 'Mijozga yoʻnaltirilganlik', en: 'Customer-centricity' },
};

/** 15 questions — 2-3 per dimension. */
export const QUESTIONS: MaturityQuestion[] = [
  { id: 'q1',  dimension: 'processes', textKey: 'mat.q.q1',  type: 'scale' },
  { id: 'q2',  dimension: 'processes', textKey: 'mat.q.q2',  type: 'scale' },
  { id: 'q3',  dimension: 'processes', textKey: 'mat.q.q3',  type: 'scale' },
  { id: 'q4',  dimension: 'people',    textKey: 'mat.q.q4',  type: 'scale' },
  { id: 'q5',  dimension: 'people',    textKey: 'mat.q.q5',  type: 'scale' },
  { id: 'q6',  dimension: 'data',      textKey: 'mat.q.q6',  type: 'scale' },
  { id: 'q7',  dimension: 'data',      textKey: 'mat.q.q7',  type: 'scale' },
  { id: 'q8',  dimension: 'data',      textKey: 'mat.q.q8',  type: 'scale' },
  { id: 'q9',  dimension: 'tech',      textKey: 'mat.q.q9',  type: 'scale' },
  { id: 'q10', dimension: 'tech',      textKey: 'mat.q.q10', type: 'scale' },
  { id: 'q11', dimension: 'security',  textKey: 'mat.q.q11', type: 'scale' },
  { id: 'q12', dimension: 'security',  textKey: 'mat.q.q12', type: 'scale' },
  { id: 'q13', dimension: 'customer',  textKey: 'mat.q.q13', type: 'scale' },
  { id: 'q14', dimension: 'customer',  textKey: 'mat.q.q14', type: 'scale' },
  { id: 'q15', dimension: 'customer',  textKey: 'mat.q.q15', type: 'scale' },
];

export const QUESTION_TEXT: Record<string, string> = {
  'mat.q.q1':  'Процессы документируются и регулярно пересматриваются',
  'mat.q.q2':  'Ключевые задачи автоматизированы (без Excel и бумаги)',
  'mat.q.q3':  'Измеряется время выполнения основных бизнес-процессов',
  'mat.q.q4':  'Сотрудники имеют доступ к программам повышения квалификации',
  'mat.q.q5':  'Есть ответственный за цифровую трансформацию',
  'mat.q.q6':  'Данные о продажах и клиентах хранятся централизованно',
  'mat.q.q7':  'Используется BI / аналитика для принятия решений',
  'mat.q.q8':  'Отчётность формируется автоматически',
  'mat.q.q9':  'Используется облачная инфраструктура / SaaS',
  'mat.q.q10': 'Интеграция с госсервисами (Soliq, Кадастр) настроена',
  'mat.q.q11': 'Проводится резервное копирование и аудит доступа',
  'mat.q.q12': 'Есть политика обработки персональных данных',
  'mat.q.q13': 'Онлайн-канал продаж или присутствие на маркетплейсе',
  'mat.q.q14': 'Собирается обратная связь от клиентов',
  'mat.q.q15': 'Поддержка клиентов через несколько каналов',
};

/** Catalog of surveys — 4 specialised questionnaires. */
export const SURVEYS = [
  { id: 's-manufacturing', title_ru: 'Производство',   iconName: 'Factory',       duration: '~10 мин', questions: 15, color: '#8B6F3A' },
  { id: 's-trade',         title_ru: 'Торговля · retail', iconName: 'Store',      duration: '~8 мин',  questions: 12, color: '#5B8DB8' },
  { id: 's-services',      title_ru: 'Услуги',          iconName: 'Briefcase',     duration: '~8 мин',  questions: 12, color: '#4CAF50' },
  { id: 's-it',            title_ru: 'ИТ и цифровые',    iconName: 'Cpu',          duration: '~9 мин',  questions: 14, color: '#1B2A3D' },
];

/** Levels: Bronze < 50 | Silver 50-69 | Gold 70-84 | Platinum 85+ */
export function getLevel(score: number): { key: 'bronze'|'silver'|'gold'|'platinum'; label: string; color: string } {
  if (score >= 85) return { key: 'platinum', label: 'Platinum', color: '#E5E4E2' };
  if (score >= 70) return { key: 'gold',     label: 'Gold',     color: '#8B6F3A' };
  if (score >= 50) return { key: 'silver',   label: 'Silver',   color: '#A8A8A8' };
  return              { key: 'bronze',   label: 'Bronze',   color: '#B26B35' };
}

/** Demo recommendations linked to concrete measures. */
export const RECOMMENDATIONS = [
  {
    dimension: 'tech' as const,
    title: 'Переход на облачную инфраструктуру',
    desc: 'Перевод учётной системы в SaaS сократит IT-издержки на 30–40%.',
    linkedMeasureId: 'M015',
    priority: 'high' as const,
  },
  {
    dimension: 'customer' as const,
    title: 'Выход на онлайн-маркетплейс',
    desc: 'Добавит канал продаж с охватом до 5× вашей нынешней аудитории.',
    linkedMeasureId: 'M014',
    priority: 'high' as const,
  },
  {
    dimension: 'data' as const,
    title: 'Внедрение CRM',
    desc: 'Централизация клиентских данных повысит конверсию повторных продаж.',
    linkedMeasureId: 'M015',
    priority: 'medium' as const,
  },
  {
    dimension: 'security' as const,
    title: 'Политика ИБ и резервное копирование',
    desc: 'Обязательный минимум перед внедрением облачных сервисов.',
    linkedMeasureId: 'M012',
    priority: 'medium' as const,
  },
  {
    dimension: 'people' as const,
    title: 'Программа обучения персонала',
    desc: 'Субсидия покроет до 70% расходов на обучение сотрудников.',
    linkedMeasureId: 'M012',
    priority: 'medium' as const,
  },
];

/** 6 recommended courses (no real provider names per project rules). */
export const COURSES: Course[] = [
  { id: 'c1', titleKey: 'course.process-automation', duration: '6 нед.',  level: 'basic',        dimension: 'processes' },
  { id: 'c2', titleKey: 'course.digital-leadership', duration: '4 нед.',  level: 'intermediate', dimension: 'people' },
  { id: 'c3', titleKey: 'course.data-bi',            duration: '8 нед.',  level: 'intermediate', dimension: 'data' },
  { id: 'c4', titleKey: 'course.cloud-migration',    duration: '5 нед.',  level: 'advanced',     dimension: 'tech' },
  { id: 'c5', titleKey: 'course.cybersecurity-sme',  duration: '3 нед.',  level: 'basic',        dimension: 'security' },
  { id: 'c6', titleKey: 'course.ecommerce-launch',   duration: '6 нед.',  level: 'intermediate', dimension: 'customer' },
];

export const COURSE_LABELS: Record<string, string> = {
  'course.process-automation': 'Автоматизация бизнес-процессов',
  'course.digital-leadership': 'Цифровое лидерство для руководителей',
  'course.data-bi':            'Данные и BI-аналитика для МСБ',
  'course.cloud-migration':    'Переход в облако для производственного бизнеса',
  'course.cybersecurity-sme':  'Кибербезопасность малого бизнеса',
  'course.ecommerce-launch':   'Запуск онлайн-продаж и e-commerce',
};
