import React, { useState } from 'react';
import { useLanguage } from '../../../shared/i18n/LanguageContext';
import { faqItems } from '../constants/faq';
import { SectionHeading } from './SectionHeading';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FaqRowProps {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const FaqRow: React.FC<FaqRowProps> = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div className="border-b border-slate-900 last:border-0">
      <button
        onClick={onToggle}
        className="w-full py-6 flex justify-between items-center text-left gap-4 hover:text-cyan-400 transition-colors focus:outline-none cursor-pointer group"
        aria-expanded={isOpen}
      >
        <div className="flex gap-3.5 items-start">
          <HelpCircle className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <span className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
            {question}
          </span>
        </div>
        <div className={`w-8 h-8 rounded-lg bg-slate-900 border border-slate-800/80 flex items-center justify-center shrink-0 transition-all duration-300 ${
          isOpen ? 'rotate-180 bg-cyan-500/10 border-cyan-500/30 text-cyan-400' : 'text-slate-400 group-hover:text-white'
        }`}>
          <ChevronDown className="w-4 h-4" />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pb-6 pl-9 text-slate-400 text-sm sm:text-base leading-relaxed text-left">
              <p>{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQ: React.FC = () => {
  const { locale, t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>('faq-1'); // Default open first row

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-slate-950 border-t border-slate-900/40 relative overflow-hidden">
      <div className="absolute top-1/2 left-[-10%] w-[40%] aspect-square rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge={locale === 'uz' ? 'Yordam' : locale === 'ru' ? 'Помощь' : 'FAQ'}
          title={t('landing.faq.heading')}
          subtitle={t('landing.faq.subheading')}
        />

        {/* Accordions Container */}
        <div className="mt-12 rounded-3xl border border-slate-900 bg-slate-900/10 backdrop-blur-md p-6 sm:p-8">
          {faqItems.map((item) => (
            <FaqRow
              key={item.id}
              id={item.id}
              question={t(`landing.faq.${item.questionKey}`)}
              answer={t(`landing.faq.${item.answerKey}`)}
              isOpen={openId === item.id}
              onToggle={() => handleToggle(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
