import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { Section, SectionHeader } from '@/components/ui';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: 'How does the Neural AI Website Builder compile layouts?',
      answer: 'Our engine uses generative neural networks to translate text prompts into a nested JSON structure. This JSON structure is instantly rendered by our client-side dynamic renderer using predefined styled React components.',
    },
    {
      question: 'Can I export the code to host it myself?',
      answer: 'Yes! Users on Pro and Enterprise plans can export their generated site structures directly as clean, unminified HTML/CSS files or modular Vite + React components mapped to Tailwind CSS.',
    },
    {
      question: 'Can I connect custom domains to my generated websites?',
      answer: 'Absolutely. SiteNova supports custom domain bindings on our Pro and Enterprise plans, utilizing our high-speed edge cloud network for premium response times.',
    },
    {
      question: 'Is there a limit on how many websites I can generate?',
      answer: 'The Starter plan offers 5 AI generations per month. Pro and Enterprise plans offer unlimited AI generation requests, allowing you to generate, test, and discard as many layouts as you need.',
    },
  ];

  return (
    <Section id="faq" className="bg-slate-950/40">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          badgeText="Support Center"
          badgeIcon={<HelpCircle className="h-3.5 w-3.5 text-violet-400" />}
          titleText="Frequently Asked Questions"
          descriptionText="Everything you need to know about the SiteNova design platform."
        />

        {/* Collapsible FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-xl border border-white/5 bg-slate-900/10 overflow-hidden transition-all duration-300 hover:border-white/10"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer"
                >
                  <span className="text-sm font-bold text-white pr-4">{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 text-violet-400 shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 text-xs sm:text-sm text-slate-400 border-t border-white/5 pt-4 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
