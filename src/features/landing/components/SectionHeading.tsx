import React from 'react';
import { motion } from 'motion/react';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  subtitle,
  align = 'center'
}) => {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7 }}
      style={{
        maxWidth: '720px',
        marginBottom: '60px',
        ...(isCenter ? { marginLeft: 'auto', marginRight: 'auto', textAlign: 'center' } : { textAlign: 'left' }),
      }}
    >
      {badge && (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '6px 14px',
            borderRadius: '999px',
            background: 'rgba(0,200,255,0.07)',
            border: '1px solid rgba(0,200,255,0.18)',
            fontSize: '11px',
            fontWeight: 700,
            color: '#00c8ff',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}
        >
          {badge}
        </div>
      )}

      <h2
        style={{
          fontSize: 'clamp(28px, 4vw, 44px)',
          fontWeight: 800,
          color: 'white',
          letterSpacing: '-1px',
          lineHeight: 1.15,
          margin: 0,
        }}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          style={{
            marginTop: '14px',
            fontSize: '16px',
            color: 'rgba(150,200,230,0.6)',
            lineHeight: 1.7,
          }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
