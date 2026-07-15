import React from 'react';
import { useLanguage } from '../../../shared/i18n/LanguageContext';
import { motion } from 'motion/react';
import { ArrowRight, Bot, ShieldCheck } from 'lucide-react';

export const CTASection: React.FC = () => {
  const { locale, t } = useLanguage();

  return (
    <section style={{ padding: '100px 0', position: 'relative', overflow: 'hidden' }}>
      {/* Background glows */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,80,180,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            borderRadius: '32px',
            padding: '70px 60px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            background: 'linear-gradient(160deg, rgba(0,50,120,0.4) 0%, rgba(0,10,35,0.9) 100%)',
            border: '1px solid rgba(0,200,255,0.2)',
            backdropFilter: 'blur(30px)',
            WebkitBackdropFilter: 'blur(30px)',
            boxShadow: '0 0 0 1px rgba(0,200,255,0.08), 0 40px 100px rgba(0,0,0,0.6), 0 0 80px rgba(0,200,255,0.06)',
          }}
        >
          {/* Top cyan line */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
            background: 'linear-gradient(90deg, transparent, rgba(0,200,255,0.6), transparent)',
          }} />

          {/* Corner glow */}
          <div style={{
            position: 'absolute', top: '-40px', right: '-40px',
            width: '200px', height: '200px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,200,255,0.12) 0%, transparent 70%)',
            filter: 'blur(30px)', pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute', bottom: '-40px', left: '-40px',
            width: '200px', height: '200px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(80,0,200,0.08) 0%, transparent 70%)',
            filter: 'blur(30px)', pointerEvents: 'none',
          }} />

          {/* Icon */}
          <div style={{
            width: '64px', height: '64px', borderRadius: '18px', margin: '0 auto 28px',
            background: 'linear-gradient(135deg, rgba(0,200,255,0.15), rgba(0,100,200,0.3))',
            border: '1px solid rgba(0,200,255,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 40px rgba(0,200,255,0.2)',
          }}>
            <Bot size={30} color="#00c8ff" />
          </div>

          {/* Heading */}
          <h2 style={{
            fontSize: 'clamp(30px, 4vw, 48px)',
            fontWeight: 900,
            color: 'white',
            letterSpacing: '-1.5px',
            lineHeight: 1.1,
            margin: '0 0 16px',
          }}>
            {t('landing.cta.heading')}
          </h2>

          <p style={{
            fontSize: '17px',
            color: 'rgba(150,200,235,0.7)',
            lineHeight: 1.7,
            maxWidth: '540px',
            margin: '0 auto 40px',
          }}>
            {t('landing.cta.subheading')}
          </p>

          {/* CTAs */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '14px',
            flexWrap: 'wrap',
          }}>
            <button
              className="btn-neon"
              style={{
                padding: '16px 36px',
                borderRadius: '14px',
                fontSize: '15px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
              }}
            >
              <span>{t('landing.cta.button')}</span>
              <ArrowRight size={18} />
            </button>
            <button
              style={{
                padding: '16px 32px',
                borderRadius: '14px',
                fontSize: '15px',
                fontWeight: 600,
                background: 'rgba(0,200,255,0.04)',
                border: '1px solid rgba(0,200,255,0.15)',
                color: 'rgba(200,235,255,0.8)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.background = 'rgba(0,200,255,0.1)';
                (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(0,200,255,0.3)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.background = 'rgba(0,200,255,0.04)';
                (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(0,200,255,0.15)';
              }}
            >
              {t('landing.cta.secondary')}
            </button>
          </div>

          {/* Guarantee */}
          <div style={{
            marginTop: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontSize: '13px',
            color: 'rgba(100,160,200,0.6)',
          }}>
            <ShieldCheck size={15} color="#34d399" />
            <span>{t('landing.cta.guarantee')}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
