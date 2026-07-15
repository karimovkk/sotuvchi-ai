import React from 'react';
import { useLanguage } from '../../../shared/i18n/LanguageContext';
import { SectionHeading } from './SectionHeading';
import { motion } from 'motion/react';
import { Cable, ShieldCheck, Database, Check } from 'lucide-react';

export const Integrations: React.FC = () => {
  const { locale, t } = useLanguage();

  const integrationPlatforms = [
    {
      name: 'Telegram Bot',
      description: locale === 'uz' ? 'Mijozlar bilan 24/7 avtomatik muloqot va guruhlarni boshqarish.' : locale === 'ru' ? 'Автоматическое общение с клиентами 24/7 и управление группами.' : '24/7 automated client communication and group management.',
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="12" fill="url(#tgGrad)" />
          <path d="M16.5 7.5L6.5 11.5L9.5 13L14.5 9.5L11 14L15.5 15.5L16.5 7.5Z" fill="white" />
          <defs>
            <linearGradient id="tgGrad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2AABEE" />
              <stop offset="1" stopColor="#229ED9" />
            </linearGradient>
          </defs>
        </svg>
      ),
      glowColor: 'group-hover:shadow-sky-500/10'
    },
    {
      name: 'Instagram Direct',
      description: locale === 'uz' ? 'Direct va izohlardagi barcha so\'rovlarga bir zumda javob berish.' : locale === 'ru' ? 'Мгновенный ответ на все запросы в Direct и комментариях.' : 'Instant response to all queries in Direct and comments.',
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="24" height="24" rx="6" fill="url(#igGrad)" />
          <rect x="5" y="5" width="14" height="14" rx="4" stroke="white" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="3" stroke="white" strokeWidth="1.5" />
          <circle cx="16.5" cy="7.5" r="1" fill="white" />
          <defs>
            <linearGradient id="igGrad" x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FEE140" />
              <stop offset="0.5" stopColor="#FA709A" />
              <stop offset="1" stopColor="#833AB4" />
            </linearGradient>
          </defs>
        </svg>
      ),
      glowColor: 'group-hover:shadow-pink-500/10'
    },
    {
      name: 'Google Sheets',
      description: locale === 'uz' ? 'Yangi lidlar va buyurtmalarni jadvalga avtomatik yuklash.' : locale === 'ru' ? 'Автоматическая выгрузка новых лидов и заказов в таблицы.' : 'Automatic export of new leads and orders into spreadsheets.',
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="24" height="24" rx="6" fill="#0F9D58" />
          <rect x="7" y="7" width="10" height="10" rx="1" stroke="white" strokeWidth="1.5" />
          <line x1="11" y1="7" x2="11" y2="17" stroke="white" strokeWidth="1.5" />
          <line x1="7" y1="11" x2="17" y2="11" stroke="white" strokeWidth="1.5" />
        </svg>
      ),
      glowColor: 'group-hover:shadow-emerald-500/10'
    },
    {
      name: 'amoCRM',
      description: locale === 'uz' ? 'Sotuv voronkasiga ulanish va har bir suhbat tarixini saqlash.' : locale === 'ru' ? 'Интеграция с воронкой продаж и сохранение истории диалогов.' : 'Integration with sales funnels and dialogue history preservation.',
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="24" height="24" rx="6" fill="#FC3B1F" />
          <path d="M7 16V8M17 16V8M12 14V10" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <path d="M7 10L12 8L17 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      glowColor: 'group-hover:shadow-red-500/10'
    },
    {
      name: 'Bitrix24',
      description: locale === 'uz' ? 'Bitrix lendlari va bitimlari bilan to\'liq sinxronizatsiya.' : locale === 'ru' ? 'Полная синхронизация с лидами и сделками Битрикс24.' : 'Full synchronization with Bitrix24 leads and deals.',
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="24" height="24" rx="6" fill="#1DBBF2" />
          <circle cx="10" cy="10" r="3" stroke="white" strokeWidth="1.5" />
          <circle cx="15" cy="15" r="3" stroke="white" strokeWidth="1.5" />
          <line x1="12" y1="12" x2="13" y2="13" stroke="white" strokeWidth="1.5" />
        </svg>
      ),
      glowColor: 'group-hover:shadow-cyan-500/10'
    },
    {
      name: 'Web Chat widget',
      description: locale === 'uz' ? 'Saytingizga xush kelgan mijozlar uchun darchali chat vidjeti.' : locale === 'ru' ? 'Чат-виджет на вашем сайте для удержания зашедших клиентов.' : 'Interactive chat widget on your website to retain visitors.',
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="24" height="24" rx="6" fill="url(#chatGrad)" />
          <path d="M17 7.5H7C5.61929 7.5 4.5 8.61929 4.5 10V14.5C4.5 15.8807 5.61929 17 7 17H13.5L17.5 19.5V17C18.3807 17 19.5 15.8807 19.5 14.5V10C19.5 8.61929 18.3807 7.5 17 7.5Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="8.5" cy="12" r="1" fill="white" />
          <circle cx="12" cy="12" r="1" fill="white" />
          <circle cx="15.5" cy="12" r="1" fill="white" />
          <defs>
            <linearGradient id="chatGrad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8A2387" />
              <stop offset="0.5" stopColor="#E94057" />
              <stop offset="1" stopColor="#F27121" />
            </linearGradient>
          </defs>
        </svg>
      ),
      glowColor: 'group-hover:shadow-orange-500/10'
    }
  ];

  return (
    <section id="integrations" className="py-24 bg-slate-950 border-t border-slate-900/40 relative overflow-hidden">
      {/* Abstract light rays in background */}
      <div className="absolute top-[20%] right-0 w-[40%] aspect-square rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge={locale === 'uz' ? 'Moslashuvchanlik' : locale === 'ru' ? 'Гибкость' : 'Compatibility'}
          title={t('landing.integrations.heading')}
          subtitle={t('landing.integrations.subheading')}
        />

        {/* Channels Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {integrationPlatforms.map((platform, index) => (
            <motion.div
              key={platform.name}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group relative p-6 rounded-3xl border border-slate-900 bg-slate-900/25 backdrop-blur-md hover:bg-slate-900/50 hover:border-slate-800 transition-all duration-300 overflow-hidden flex flex-col gap-5 ${platform.glowColor}`}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-900 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform duration-300">
                  {platform.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-cyan-400 transition-colors">
                    {platform.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase">
                      {locale === 'uz' ? 'Tayyor ulash' : locale === 'ru' ? 'Готов к подключению' : 'Ready'}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed text-left flex-1">
                {platform.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
