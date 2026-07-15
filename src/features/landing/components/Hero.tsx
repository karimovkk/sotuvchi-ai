import React from 'react';
import { useLanguage } from '../../../shared/i18n/LanguageContext';
import { motion } from 'motion/react';
import { ArrowRight, Zap, Sparkles, Star, MessageSquareCode, ChevronDown } from 'lucide-react';
import { Phone3D } from './Phone3D';

export const Hero: React.FC = () => {
  const { locale, t } = useLanguage();

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        padding: '100px 0 60px',
      }}
    >
      {/* Background radial glows */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,180,255,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,100,200,0.06) 0%, transparent 70%)',
          filter: 'blur(80px)',
          pointerEvents: 'none',
        }}
      />

      {/* Grid overlay */}
      <div
        className="bg-grid"
        style={{
          position: 'absolute',
          inset: 0,
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)',
          pointerEvents: 'none',
          opacity: 0.5,
        }}
      />

      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          width: '100%',
          position: 'relative',
          zIndex: 10,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
        }}
        className="hero-grid"
      >
        {/* LEFT — Text Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ display: 'inline-flex', alignSelf: 'flex-start' }}
          >
            <div
              className="badge-pulse"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '999px',
                background: 'rgba(0,200,255,0.08)',
                border: '1px solid rgba(0,200,255,0.25)',
                fontSize: '12px',
                fontWeight: 700,
                color: '#00e5ff',
                letterSpacing: '0.5px',
              }}
            >
              <Sparkles size={13} />
              <span>{t('landing.hero.badge')}</span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h1
              style={{
                fontSize: 'clamp(40px, 5vw, 68px)',
                fontWeight: 900,
                lineHeight: 1.08,
                margin: 0,
                letterSpacing: '-2px',
              }}
            >
              <span className="gradient-text-hero">
                {t('landing.hero.title_gradient')}
              </span>
              <br />
              <span style={{ color: 'white' }}>
                {t('landing.hero.title_main')}
              </span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: '17px',
              color: 'rgba(180,220,255,0.7)',
              lineHeight: 1.7,
              margin: 0,
              maxWidth: '520px',
            }}
          >
            {t('landing.hero.subtitle')}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}
          >
            <button
              className="btn-neon"
              style={{
                padding: '15px 32px',
                borderRadius: '14px',
                fontSize: '15px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
              }}
            >
              <span>{t('landing.hero.cta_primary')}</span>
              <ArrowRight size={18} />
            </button>

            <a
              href="#demo"
              style={{
                padding: '15px 28px',
                borderRadius: '14px',
                fontSize: '15px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(0,200,255,0.04)',
                border: '1px solid rgba(0,200,255,0.18)',
                color: 'rgba(200,235,255,0.85)',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(0,200,255,0.1)';
                (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(0,200,255,0.35)';
                (e.currentTarget as HTMLAnchorElement).style.color = 'white';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(0,200,255,0.04)';
                (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(0,200,255,0.18)';
                (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(200,235,255,0.85)';
              }}
            >
              <span>{t('landing.hero.cta_secondary')}</span>
            </a>
          </motion.div>

          {/* Trust text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ fontSize: '12px', color: 'rgba(100,160,200,0.6)', margin: 0 }}
          >
            {t('landing.hero.trust_text')}
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1px',
              background: 'rgba(0,200,255,0.08)',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid rgba(0,200,255,0.1)',
              marginTop: '8px',
            }}
          >
            {[
              { value: '98%', label: t('landing.hero.stat_accuracy'), icon: <Star size={14} color="#f59e0b" />, color: '#f59e0b' },
              { value: '< 3s', label: t('landing.hero.stat_speed'), icon: <Zap size={14} color="#00c8ff" />, color: '#00c8ff' },
              { value: '+45%', label: t('landing.hero.stat_sales'), icon: <MessageSquareCode size={14} color="#a78bfa" />, color: '#a78bfa' },
            ].map((stat, i) => (
              <div
                key={i}
                style={{
                  padding: '18px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(0,10,25,0.7)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {stat.icon}
                  <span
                    style={{
                      fontSize: '24px',
                      fontWeight: 900,
                      color: stat.color,
                      textShadow: `0 0 20px ${stat.color}55`,
                      letterSpacing: '-0.5px',
                    }}
                  >
                    {stat.value}
                  </span>
                </div>
                <span style={{ fontSize: '10px', color: 'rgba(150,200,230,0.6)', textAlign: 'center', lineHeight: 1.3 }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — 3D Phone */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          {/* Outer glow ring */}
          <div
            style={{
              position: 'absolute',
              width: '320px',
              height: '320px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0,200,255,0.06) 0%, transparent 70%)',
              filter: 'blur(40px)',
              pointerEvents: 'none',
            }}
          />

          {/* Decorative ring */}
          <div
            style={{
              position: 'absolute',
              width: '360px',
              height: '360px',
              borderRadius: '50%',
              border: '1px solid rgba(0,200,255,0.06)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              width: '440px',
              height: '440px',
              borderRadius: '50%',
              border: '1px solid rgba(0,200,255,0.03)',
              pointerEvents: 'none',
            }}
          />

          <Phone3D />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        style={{
          position: 'absolute',
          bottom: '28px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          color: 'rgba(0,200,255,0.4)',
          fontSize: '11px',
          fontWeight: 500,
          letterSpacing: '1px',
          textTransform: 'uppercase',
          zIndex: 10,
        }}
      >
        <span>Pastga</span>
        <ChevronDown size={18} style={{ animation: 'phoneDrop 2s ease infinite' }} />
      </motion.div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-grid > div:first-child {
            align-items: center;
          }
          .hero-grid > div:last-child {
            display: none;
          }
        }
      `}</style>
    </section>
  );
};
