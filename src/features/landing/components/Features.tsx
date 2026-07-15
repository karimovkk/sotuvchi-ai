import React from 'react';
import { useLanguage } from '../../../shared/i18n/LanguageContext';
import { featureItems } from '../constants/features';
import { SectionHeading } from './SectionHeading';
import { motion } from 'motion/react';
import { MessageSquareCode, UserCheck, ShoppingCart, Shuffle, BarChart3, Zap } from 'lucide-react';

const iconMap = {
  MessageSquareCode,
  UserCheck,
  ShoppingCart,
  Shuffle,
  BarChart3,
  Zap
};

const ICON_COLORS = [
  { color: '#00c8ff', bg: 'rgba(0,200,255,0.08)', glow: 'rgba(0,200,255,0.2)' },
  { color: '#a78bfa', bg: 'rgba(167,139,250,0.08)', glow: 'rgba(167,139,250,0.2)' },
  { color: '#34d399', bg: 'rgba(52,211,153,0.08)', glow: 'rgba(52,211,153,0.2)' },
  { color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', glow: 'rgba(245,158,11,0.2)' },
  { color: '#00c8ff', bg: 'rgba(0,200,255,0.08)', glow: 'rgba(0,200,255,0.2)' },
  { color: '#a78bfa', bg: 'rgba(167,139,250,0.08)', glow: 'rgba(167,139,250,0.2)' },
];

interface FeatureCardProps {
  iconName: keyof typeof iconMap;
  title: string;
  description: string;
  index: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ iconName, title, description, index }) => {
  const IconComponent = iconMap[iconName] || Zap;
  const palette = ICON_COLORS[index % ICON_COLORS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="glass-card card-3d"
      style={{
        borderRadius: '20px',
        padding: '32px',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
      }}
    >
      {/* Top glow line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: `linear-gradient(90deg, transparent, ${palette.color}55, transparent)`,
          opacity: 0.6,
        }}
      />

      {/* Corner accent */}
      <div
        style={{
          position: 'absolute',
          bottom: '-20px',
          right: '-20px',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: palette.glow,
          filter: 'blur(20px)',
          pointerEvents: 'none',
        }}
      />

      {/* Icon */}
      <div
        style={{
          width: '52px',
          height: '52px',
          borderRadius: '14px',
          background: palette.bg,
          border: `1px solid ${palette.color}22`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '20px',
          boxShadow: `0 0 20px ${palette.glow}`,
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        <IconComponent size={24} color={palette.color} />
      </div>

      <h3
        style={{
          fontSize: '18px',
          fontWeight: 700,
          color: 'white',
          marginBottom: '12px',
          letterSpacing: '-0.3px',
          lineHeight: 1.3,
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontSize: '14px',
          color: 'rgba(150,200,230,0.65)',
          lineHeight: 1.7,
          margin: 0,
        }}
      >
        {description}
      </p>
    </motion.div>
  );
};

export const Features: React.FC = () => {
  const { locale, t } = useLanguage();

  return (
    <section
      id="features"
      style={{
        padding: '100px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,100,200,0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      <div className="bg-dots"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.3,
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
        <SectionHeading
          badge={locale === 'uz' ? 'Imkoniyatlar' : locale === 'ru' ? 'Возможности' : 'Features'}
          title={t('landing.features.heading')}
          subtitle={t('landing.features.subheading')}
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
          }}
        >
          {featureItems.map((item, index) => (
            <FeatureCard
              key={item.id}
              iconName={item.iconName}
              title={t(`landing.features.items.${item.key}.title`)}
              description={t(`landing.features.items.${item.key}.description`)}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
