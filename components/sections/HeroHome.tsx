'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useT } from '@/lib/i18n';

export function HeroHome() {
  const t = useT();
  return (
    <section className="relative hero-glow text-white overflow-hidden">
      <div className="absolute inset-0 pattern-grid opacity-60 pointer-events-none" />
      <div className="container-wide relative py-20 md:py-28 lg:py-32 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-medium mb-6 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-gold-light" />
            <span>{t('ui.draft-badge')}</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-[1.05] text-balance">
            {t('home.hero.title')}
          </h1>
          <p className="mt-5 text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl">
            {t('home.hero.subtitle')}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/cabinet">
              <Button size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                {t('home.hero.cta-primary')}
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline-white">
                {t('home.hero.cta-secondary')}
              </Button>
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/65">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold-light" /> {t('home.hero.trust.oneid')}
            </span>
            <span className="flex items-center gap-2">
              <Rocket className="h-4 w-4 text-gold-light" /> {t('home.hero.trust.deadline')}
            </span>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
          className="hidden lg:block relative"
        >
          <HeroCollage />
        </motion.div>
      </div>
    </section>
  );
}

function HeroCollage() {
  return (
    <svg viewBox="0 0 520 480" className="w-full h-auto">
      <defs>
        <linearGradient id="card1" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#B08D4C" stopOpacity="0.2" />
          <stop offset="1" stopColor="#B08D4C" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="card2" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Map card */}
      <g transform="translate(40 60)">
        <rect width="260" height="200" rx="16" fill="url(#card1)" stroke="#B08D4C" strokeOpacity="0.5" />
        <text x="20" y="32" fill="#B08D4C" fontFamily="Georgia, serif" fontSize="12" fontWeight="700">GEO · 14 hududlar</text>
        <path
          d="M30 95 L80 72 L140 85 L180 65 L230 85 L240 125 L210 158 L160 170 L120 158 L60 165 L30 135 Z"
          fill="#B08D4C" fillOpacity="0.28" stroke="#B08D4C" strokeWidth="1.6"
        />
        {[[180,120],[140,135],[90,115],[200,130],[75,145]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r={i === 0 ? 5 : 3} fill={i === 0 ? '#F5EFE3' : '#B08D4C'} stroke={i === 0 ? '#B08D4C' : 'none'} strokeWidth="1.5" />
        ))}
        <text x="20" y="188" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="11" opacity="0.7">Toshkent · Samarqand · Buxoro</text>
      </g>
      {/* Chart card */}
      <g transform="translate(210 230)">
        <rect width="270" height="200" rx="16" fill="#ffffff" fillOpacity="0.07" stroke="#ffffff" strokeOpacity="0.25" />
        <rect width="270" height="200" rx="16" fill="url(#card2)" />
        <text x="20" y="32" fill="#ffffff" fontFamily="Georgia, serif" fontSize="12" fontWeight="700" opacity="0.95">GDP · 2020–2025</text>
        <text x="20" y="50" fill="#ffffff" fontSize="11" opacity="0.6">млрд USD</text>
        {/* grid */}
        {[60, 100, 140].map((y) => (
          <line key={y} x1="20" x2="250" y1={y} y2={y} stroke="#ffffff" strokeOpacity="0.08" />
        ))}
        {/* growth area */}
        <path
          d="M25 155 L70 140 L115 120 L160 95 L205 75 L250 55 L250 170 L25 170 Z"
          fill="#B08D4C" fillOpacity="0.18"
        />
        <polyline
          fill="none" stroke="#B08D4C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          points="25,155 70,140 115,120 160,95 205,75 250,55"
        />
        {[[25,155],[70,140],[115,120],[160,95],[205,75],[250,55]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r="3.5" fill="#B08D4C" stroke="#1B2A3D" strokeWidth="1.5" />
        ))}
        <text x="230" y="45" fill="#B08D4C" fontSize="12" fontWeight="700">+91%</text>
      </g>
      {/* Module badge */}
      <g transform="translate(290 30)">
        <rect width="180" height="52" rx="26" fill="#1B2A3D" stroke="#B08D4C" strokeOpacity="0.6" />
        <circle cx="30" cy="26" r="12" fill="#B08D4C" />
        <text x="30" y="32" textAnchor="middle" fontFamily="Georgia, serif" fill="#fff" fontSize="14" fontWeight="700">а</text>
        <text x="54" y="23" fill="#fff" fontSize="11" fontWeight="600">B2B · B2G</text>
        <text x="54" y="37" fill="#ffffff" fillOpacity="0.6" fontSize="10">коммуникация</text>
      </g>
    </svg>
  );
}
