import React from 'react';
import { useLanguage } from '../../../shared/i18n/LanguageContext';
import { SectionHeading } from './SectionHeading';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const AVATAR_COLORS = [
  { bg: 'linear-gradient(135deg, #00c8ff, #0055aa)', glow: 'rgba(0,200,255,0.3)' },
  { bg: 'linear-gradient(135deg, #a78bfa, #7c3aed)', glow: 'rgba(167,139,250,0.3)' },
  { bg: 'linear-gradient(135deg, #34d399, #059669)', glow: 'rgba(52,211,153,0.3)' },
];

export const Testimonials: React.FC = () => {
  const { locale, t } = useLanguage();

  const testimonialList = [
    { id: 'item1', avatarLabel: 'AA' },
    { id: 'item2', avatarLabel: 'MR' },
    { id: 'item3', avatarLabel: 'DB' },
  ];

  return (
    <section
      id="testimonials"
      style={{ padding: '100px 0', position: 'relative', overflow: 'hidden' }}
    >
      <div style={{
        position: 'absolute', bottom: '0', right: '0',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(80,0,200,0.05) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
        <SectionHeading
          badge={locale === 'uz' ? 'Sharhlar' : locale === 'ru' ? 'Отзывы' : 'Testimonials'}
          title={t('landing.testimonials.heading')}
          subtitle={t('landing.testimonials.subheading')}
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
        }}>
          {testimonialList.map((item, index) => {
            const palette = AVATAR_COLORS[index % AVATAR_COLORS.length];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card card-3d"
                style={{
                  borderRadius: '20px',
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  overflow: 'hidden',
                  minHeight: '220px',
                }}
              >
                {/* Big quote icon */}
                <div style={{ position: 'absolute', top: '16px', right: '20px', opacity: 0.08 }}>
                  <Quote size={48} color="#00c8ff" />
                </div>

                {/* Top line glow */}
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
                  background: `linear-gradient(90deg, transparent, ${palette.glow}, transparent)`,
                }} />

                <div>
                  {/* Stars */}
                  <div style={{ display: 'flex', gap: '3px', marginBottom: '16px' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p style={{
                    fontSize: '14px',
                    color: 'rgba(180,220,255,0.75)',
                    lineHeight: 1.7,
                    fontStyle: 'italic',
                  }}>
                    "{t(`landing.testimonials.${item.id}.quote`)}"
                  </p>
                </div>

                {/* Author */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginTop: '24px',
                  paddingTop: '20px',
                  borderTop: '1px solid rgba(0,200,255,0.08)',
                }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '50%',
                    background: palette.bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '14px', fontWeight: 800, color: 'white',
                    boxShadow: `0 0 16px ${palette.glow}`,
                    flexShrink: 0,
                  }}>
                    {item.avatarLabel}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'white', margin: '0 0 3px' }}>
                      {t(`landing.testimonials.${item.id}.name`)}
                    </h4>
                    <p style={{ fontSize: '12px', color: 'rgba(100,160,200,0.6)', margin: 0 }}>
                      {t(`landing.testimonials.${item.id}.role`)}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
