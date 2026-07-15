import React from 'react';
import { useLanguage } from '../../../shared/i18n/LanguageContext';
import { Bot, Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

export const MarketingFooter: React.FC = () => {
  const { locale, t } = useLanguage();

  const productLinks = [
    { label: locale === 'uz' ? 'Imkoniyatlar' : locale === 'ru' ? 'Возможности' : 'Features', href: '#features' },
    { label: locale === 'uz' ? 'Tariflar' : locale === 'ru' ? 'Тарифы' : 'Pricing', href: '#pricing' },
    { label: locale === 'uz' ? 'Integratsiyalar' : locale === 'ru' ? 'Интеграции' : 'Integrations', href: '#integrations' }
  ];

  const companyLinks = [
    { label: locale === 'uz' ? 'Biz haqimizda' : locale === 'ru' ? 'О нас' : 'About us', href: '#' },
    { label: locale === 'uz' ? 'Karyera' : locale === 'ru' ? 'Карьера' : 'Careers', href: '#' },
    { label: locale === 'uz' ? 'Blog' : locale === 'ru' ? 'Блог' : 'Blog', href: '#' }
  ];

  const resourceLinks = [
    { label: locale === 'uz' ? 'Hujjatlar' : locale === 'ru' ? 'Документация' : 'Documentation', href: '#' },
    { label: locale === 'uz' ? 'Qo\'llab-quvvatlash' : locale === 'ru' ? 'Поддержка' : 'Help Center', href: '#faq' },
    { label: locale === 'uz' ? 'API xizmati' : locale === 'ru' ? 'API сервис' : 'API reference', href: '#' }
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-20 pb-10 relative overflow-hidden">
      
      {/* Background shadow overlay */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          
          {/* Logo Column (Col: 4) */}
          <div className="md:col-span-4 text-left space-y-6">
            <a href="#" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-violet-600 flex items-center justify-center shadow-lg text-white">
                <Bot className="w-4.5 h-4.5" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Sotuvchi <span className="text-cyan-400">AI</span>
              </span>
            </a>
            
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              {t('landing.footer.description')}
            </p>

            {/* Social channels mini icons */}
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-850 transition-colors cursor-pointer" aria-label="Telegram channel">
                <Send className="w-4 h-4 text-cyan-400" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-850 transition-colors cursor-pointer" aria-label="Instagram page">
                <MessageCircle className="w-4 h-4 text-pink-400" />
              </a>
            </div>
          </div>

          {/* Links Column 1: Product (Col: 2) */}
          <div className="md:col-span-2 text-left space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              {t('landing.footer.product')}
            </h4>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 2: Company (Col: 2) */}
          <div className="md:col-span-2 text-left space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              {t('landing.footer.company')}
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 3: Resources (Col: 2) */}
          <div className="md:col-span-2 text-left space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              {t('landing.footer.resources')}
            </h4>
            <ul className="space-y-2.5">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts info Column (Col: 2) */}
          <div className="md:col-span-2 text-left space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              {locale === 'uz' ? 'Aloqa' : locale === 'ru' ? 'Контакты' : 'Contact'}
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span className="break-all select-all">info@sotuvchiai.uz</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span className="select-all">+998 71 200 00 00</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Tashkent, Uzbekistan</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom divider */}
        <div className="h-[1px] bg-slate-900" />

        {/* Copyright and Legal footer */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>{t('landing.footer.rights')}</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              {t('landing.footer.privacy')}
            </a>
            <a href="#" className="hover:text-white transition-colors">
              {t('landing.footer.terms')}
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
