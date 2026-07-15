import React, { useState } from 'react';
import { useLanguage } from '../../../shared/i18n/LanguageContext';
import { pricingPlans } from '../constants/pricing-plans';
import { SectionHeading } from './SectionHeading';
import { motion } from 'motion/react';
import { Check, X, ArrowRight, Zap } from 'lucide-react';

export const Pricing: React.FC = () => {
  const { locale, t } = useLanguage();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const formatPrice = (uzs: number, usd: number) => {
    const isUZS = locale === 'uz' || locale === 'ru';
    let basePrice = isUZS ? uzs : usd;
    if (billingCycle === 'yearly') basePrice = Math.round(basePrice * 0.8);
    if (isUZS) return `${basePrice.toLocaleString()} so'm`;
    return `$${basePrice}`;
  };

  return (
    <section
      id="pricing"
      style={{ padding: '100px 0', position: 'relative', overflow: 'hidden' }}
    >
      {/* Glow */}
      <div style={{
        position: 'absolute', top: '30%', left: '-5%',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,200,255,0.06) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', right: '-5%',
        width: '300px', height: '300px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(100,0,200,0.04) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
        <SectionHeading
          badge={locale === 'uz' ? 'Tariflar' : locale === 'ru' ? 'Тарифы' : 'Pricing'}
          title={t('landing.pricing.heading')}
          subtitle={t('landing.pricing.subheading')}
        />

        {/* Toggle */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '60px' }}>
          <div
            style={{
              position: 'relative',
              display: 'flex',
              padding: '6px',
              borderRadius: '16px',
              background: 'rgba(0,10,30,0.8)',
              border: '1px solid rgba(0,200,255,0.12)',
              backdropFilter: 'blur(10px)',
            }}
          >
            {/* Slider pill */}
            <div
              style={{
                position: 'absolute',
                top: '6px',
                bottom: '6px',
                left: '6px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #00c8ff, #0055cc)',
                transition: 'transform 0.3s ease, width 0.3s ease',
                width: 'calc(50% - 6px)',
                transform: billingCycle === 'yearly' ? 'translateX(100%)' : 'translateX(0)',
                boxShadow: '0 0 20px rgba(0,200,255,0.3)',
              }}
            />
            {['monthly', 'yearly'].map(cycle => (
              <button
                key={cycle}
                onClick={() => setBillingCycle(cycle as 'monthly' | 'yearly')}
                style={{
                  position: 'relative',
                  padding: '10px 24px',
                  borderRadius: '10px',
                  background: 'none',
                  border: 'none',
                  fontSize: '14px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  color: billingCycle === cycle ? 'white' : 'rgba(150,200,230,0.6)',
                  transition: 'color 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                {cycle === 'monthly' ? t('landing.pricing.monthly') : t('landing.pricing.yearly')}
                {cycle === 'yearly' && (
                  <span style={{
                    padding: '2px 6px',
                    borderRadius: '6px',
                    background: 'rgba(52,211,153,0.15)',
                    border: '1px solid rgba(52,211,153,0.2)',
                    fontSize: '10px',
                    color: '#34d399',
                    fontWeight: 700,
                  }}>
                    {t('landing.pricing.discount')}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            maxWidth: '1000px',
            margin: '0 auto',
            alignItems: 'center',
          }}
        >
          {pricingPlans.map((plan, index) => {
            const formattedPrice = formatPrice(plan.priceMonthlyUZS, plan.priceMonthlyUSD);

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                style={{
                  borderRadius: '24px',
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  transform: plan.isPopular ? 'translateY(-12px) scale(1.02)' : 'none',
                  background: plan.isPopular
                    ? 'linear-gradient(160deg, rgba(0,80,150,0.5) 0%, rgba(0,20,60,0.8) 100%)'
                    : 'rgba(0,10,30,0.7)',
                  border: plan.isPopular
                    ? '1px solid rgba(0,200,255,0.35)'
                    : '1px solid rgba(0,200,255,0.08)',
                  backdropFilter: 'blur(20px)',
                  boxShadow: plan.isPopular
                    ? '0 0 0 1px rgba(0,200,255,0.15), 0 30px 80px rgba(0,0,0,0.6), 0 0 60px rgba(0,200,255,0.1)'
                    : '0 20px 60px rgba(0,0,0,0.4)',
                }}
              >
                {/* Top glow line for popular */}
                {plan.isPopular && (
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
                    background: 'linear-gradient(90deg, transparent, #00c8ff, transparent)',
                  }} />
                )}

                {/* Popular badge */}
                {plan.isPopular && (
                  <div style={{
                    position: 'absolute', top: '16px', right: '16px',
                    padding: '4px 12px', borderRadius: '999px',
                    background: 'linear-gradient(135deg, #00c8ff, #0055cc)',
                    fontSize: '10px', fontWeight: 700, color: 'white',
                    letterSpacing: '0.5px', textTransform: 'uppercase',
                    boxShadow: '0 0 20px rgba(0,200,255,0.4)',
                  }}>
                    <Zap size={9} style={{ display: 'inline', marginRight: '3px' }} />
                    {t('landing.pricing.most_popular')}
                  </div>
                )}

                {/* Plan name */}
                <h3 style={{
                  fontSize: '20px', fontWeight: 800,
                  color: plan.isPopular ? '#00e5ff' : 'white',
                  marginBottom: '16px', letterSpacing: '-0.3px',
                }}>
                  {t(`landing.pricing.${plan.nameKey}`)}
                </h3>

                {/* Price */}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '24px' }}>
                  <span style={{
                    fontSize: '36px', fontWeight: 900,
                    color: 'white', letterSpacing: '-1px',
                    textShadow: plan.isPopular ? '0 0 30px rgba(0,200,255,0.4)' : 'none',
                  }}>
                    {formattedPrice}
                  </span>
                  <span style={{ fontSize: '13px', color: 'rgba(150,200,230,0.5)' }}>
                    /{t('landing.pricing.per_month')}
                  </span>
                </div>

                <div style={{ height: '1px', background: 'rgba(0,200,255,0.1)', marginBottom: '24px' }} />

                {/* Features */}
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1, marginBottom: '28px' }}>
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px' }}>
                      {feature.included ? (
                        <Check size={16} color="#00c8ff" style={{ flexShrink: 0, marginTop: '1px' }} />
                      ) : (
                        <X size={16} color="rgba(100,150,200,0.3)" style={{ flexShrink: 0, marginTop: '1px' }} />
                      )}
                      <span style={{
                        color: feature.included ? 'rgba(200,230,255,0.85)' : 'rgba(100,150,200,0.35)',
                        textDecoration: feature.included ? 'none' : 'line-through',
                      }}>
                        {t(`landing.pricing.features.${feature.key}`)}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className={plan.isPopular ? 'btn-neon' : ''}
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    transition: 'all 0.3s ease',
                    ...(!plan.isPopular ? {
                      background: 'rgba(0,200,255,0.05)',
                      border: '1px solid rgba(0,200,255,0.15)',
                      color: 'rgba(200,230,255,0.8)',
                    } : {}),
                  }}
                >
                  <span>{t('landing.pricing.cta')}</span>
                  <ArrowRight size={15} />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
