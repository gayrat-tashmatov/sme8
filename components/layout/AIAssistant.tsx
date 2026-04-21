'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, X, Send, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useT } from '@/lib/i18n';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/cn';

const QUICK_ROUTES = [
  { key: 'ai.quick.q1', href: '/modules/registry' },
  { key: 'ai.quick.q2', href: '/modules/registry' },
  { key: 'ai.quick.q3', href: '/modules/geo' },
];

export default function AIAssistant() {
  const t = useT();
  const { assistantOpen, toggleAssistant, closeAssistant } = useStore();
  const [input, setInput] = useState('');

  return (
    <>
      {/* Floating launcher with label */}
      <div
        className={cn(
          'fixed bottom-6 right-6 z-40 flex items-center gap-3',
          assistantOpen && 'scale-90 opacity-0 pointer-events-none',
          'transition-all duration-200',
        )}
      >
        {/* Label bubble (desktop only) */}
        <div className="hidden md:flex items-center gap-2 bg-navy text-white pl-4 pr-4 py-2.5 rounded-full shadow-card-hover border border-gold/30">
          <Sparkles className="h-3.5 w-3.5 text-gold-light" />
          <span className="text-xs font-medium whitespace-nowrap">AI-помощник</span>
          <span className="text-[10px] text-white/50 font-mono">uz · ru · en</span>
        </div>

        {/* Main button */}
        <button
          onClick={toggleAssistant}
          aria-label={t('ai.title')}
          className="relative h-16 w-16 rounded-full shadow-card-hover focus-ring bg-gold-gradient text-white flex items-center justify-center hover:scale-105 transition-transform duration-200"
        >
          {/* Animated pulse rings */}
          <span className="absolute inset-0 rounded-full bg-gold/40 animate-ping" />
          <span className="absolute inset-[-6px] rounded-full border border-gold/25" />
          <Bot className="h-7 w-7 relative z-10" />
          <span className="absolute top-1 right-1 h-3 w-3 rounded-full bg-success border-2 border-bg-white z-10" />
        </button>
      </div>

      {/* Panel */}
      <AnimatePresence>
        {assistantOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed bottom-6 right-6 z-50 w-[calc(100vw-3rem)] sm:w-[360px] max-h-[calc(100vh-3rem)] h-[480px] rounded-2xl bg-bg-white shadow-card-hover border border-ink-line overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="relative px-5 py-4 bg-navy-gradient text-white flex items-center gap-3 overflow-hidden">
              <div className="absolute inset-0 pattern-dots opacity-40 pointer-events-none" />
              <div className="relative h-10 w-10 rounded-full bg-gold-gradient flex items-center justify-center">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="relative flex-1 leading-tight">
                <div className="font-serif font-semibold">{t('ai.title')}</div>
                <div className="text-xs text-white/70 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" /> online
                </div>
              </div>
              <button
                onClick={closeAssistant}
                className="relative h-8 w-8 rounded-full hover:bg-white/10 flex items-center justify-center focus-ring"
                aria-label={t('ui.close')}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages area */}
            <div className="flex-1 overflow-y-auto scrollbar-slim p-4 space-y-3 bg-bg">
              <div className="flex gap-2.5 items-start">
                <div className="shrink-0 h-8 w-8 rounded-full bg-gold/15 text-gold flex items-center justify-center">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="bg-bg-white border border-ink-line rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-sm text-ink leading-relaxed max-w-[85%]">
                  {t('ai.greeting')}
                </div>
              </div>

              {/* Quick actions */}
              <div className="flex flex-col gap-2 pt-1">
                {QUICK_ROUTES.map((q) => (
                  <Link
                    key={q.key}
                    href={q.href}
                    onClick={closeAssistant}
                    className="group flex items-center gap-2 rounded-xl border border-ink-line bg-bg-white hover:border-gold hover:bg-gold-soft px-3.5 py-2.5 text-sm text-ink transition-all focus-ring"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-gold" />
                    <span className="flex-1">{t(q.key)}</span>
                    <span className="text-ink-muted group-hover:text-gold transition-colors">→</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setInput('');
              }}
              className="px-3 py-3 border-t border-ink-line bg-bg-white flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('ai.input-placeholder')}
                className="flex-1 h-10 px-3 rounded-lg bg-bg-band border border-transparent focus-visible:border-gold focus-visible:bg-bg-white focus-ring text-sm"
              />
              <button
                type="submit"
                className="h-10 w-10 rounded-lg bg-gold text-white hover:bg-gold-dark transition-colors flex items-center justify-center focus-ring"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
