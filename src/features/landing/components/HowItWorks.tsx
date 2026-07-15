import React from 'react';
import { useLanguage } from '../../../shared/i18n/LanguageContext';
import { SectionHeading } from './SectionHeading';
import { motion } from 'motion/react';
import { Upload, Sliders, Cable, ArrowRight, ShieldCheck, FileText, Globe, Bot } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const { locale, t } = useLanguage();

  const steps = [
    {
      number: '01',
      title: t('landing.how.step1.title'),
      description: t('landing.how.step1.description'),
      icon: <Upload className="w-6 h-6 text-cyan-400" />,
      visual: (
        <div className="w-full h-36 bg-slate-950/90 rounded-2xl border border-slate-900 p-4 flex flex-col justify-center items-center gap-2.5 relative overflow-hidden group-hover:border-cyan-500/20 transition-colors">
          <div className="absolute top-[-50%] left-[-50%] w-full h-full bg-cyan-500/5 blur-xl pointer-events-none" />
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
            <Upload className="w-5 h-5 animate-bounce" />
          </div>
          <div className="flex gap-1.5">
            <span className="text-[10px] bg-slate-900 border border-slate-800 text-slate-400 px-2 py-1 rounded flex items-center gap-1">
              <FileText className="w-3 h-3 text-emerald-400" /> products.xlsx
            </span>
            <span className="text-[10px] bg-slate-900 border border-slate-800 text-slate-400 px-2 py-1 rounded flex items-center gap-1">
              <Globe className="w-3 h-3 text-sky-400" /> mysite.uz
            </span>
          </div>
          <span className="text-[10px] text-slate-500">Drag & drop files or enter links</span>
        </div>
      )
    },
    {
      number: '02',
      title: t('landing.how.step2.title'),
      description: t('landing.how.step2.description'),
      icon: <Sliders className="w-6 h-6 text-violet-400" />,
      visual: (
        <div className="w-full h-36 bg-slate-950/90 rounded-2xl border border-slate-900 p-4 flex flex-col justify-center gap-3 relative overflow-hidden group-hover:border-violet-500/20 transition-colors">
          <div className="absolute bottom-[-50%] right-[-50%] w-full h-full bg-violet-500/5 blur-xl pointer-events-none" />
          {/* Mock Slider UI */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>Tone of voice (Muloqot ohangi)</span>
              <span className="text-violet-400 font-bold">Friendly (Do'stona)</span>
            </div>
            <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <div className="w-[75%] h-full bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full" />
            </div>
          </div>
          {/* Quick toggle chips */}
          <div className="flex gap-2 justify-center pt-1">
            <span className="text-[9px] bg-violet-500/10 border border-violet-500/20 text-violet-400 px-2 py-0.5 rounded-full font-bold">Friendly</span>
            <span className="text-[9px] bg-slate-900 border border-slate-800 text-slate-500 px-2 py-0.5 rounded-full">Professional</span>
            <span className="text-[9px] bg-slate-900 border border-slate-800 text-slate-500 px-2 py-0.5 rounded-full">Formal</span>
          </div>
        </div>
      )
    },
    {
      number: '03',
      title: t('landing.how.step3.title'),
      description: t('landing.how.step3.description'),
      icon: <Cable className="w-6 h-6 text-cyan-400" />,
      visual: (
        <div className="w-full h-36 bg-slate-950/90 rounded-2xl border border-slate-900 p-4 flex justify-center items-center gap-4 relative overflow-hidden group-hover:border-cyan-500/20 transition-colors">
          {/* Center node connecting outward */}
          <div className="w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 z-10 shrink-0">
            <Bot className="w-5 h-5" />
          </div>
          <div className="flex flex-col gap-2.5 z-10">
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-bold text-white">Telegram bot</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-bold text-white">Instagram Direct</span>
            </div>
          </div>
          {/* Animated line pattern background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c111d_1px,transparent_1px)] bg-[size:1.5rem] opacity-50" />
        </div>
      )
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-slate-950 relative overflow-hidden border-t border-slate-900/40">
      <div className="absolute top-1/4 left-[10%] w-[40%] aspect-square rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge={locale === 'uz' ? 'Oson Bosqichlar' : locale === 'ru' ? 'Простые шаги' : 'Easy steps'}
          title={t('landing.how.heading')}
          subtitle={t('landing.how.subheading')}
        />

        {/* Steps Flow Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
          
          {/* Line connector between steps on large screens */}
          <div className="hidden lg:block absolute top-[16%] left-[15%] right-[15%] h-[1px] border-t border-dashed border-slate-800 -z-0" />

          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative flex flex-col gap-6 p-4 rounded-3xl bg-slate-950 hover:bg-slate-900/10 transition-colors duration-300 group z-10"
            >
              {/* Step counter & Icon header */}
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                  {step.icon}
                </div>
                <span className="text-4xl font-extrabold text-slate-800 tracking-tight select-none font-sans group-hover:text-cyan-500/20 transition-colors">
                  {step.number}
                </span>
              </div>

              {/* Step visual mockup container */}
              <div className="w-full">
                {step.visual}
              </div>

              {/* Step descriptions */}
              <div className="space-y-2 text-left">
                <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-cyan-400 transition-colors">
                  {step.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
