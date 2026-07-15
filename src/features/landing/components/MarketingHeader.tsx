import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../../shared/i18n/LanguageContext';
import { navLinks } from '../constants/nav-links';
import { LocaleSwitcher } from './LocaleSwitcher';
import { Menu, X, Bot, ArrowRight } from 'lucide-react';

export const MarketingHeader: React.FC = () => {
  const { locale, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => { setIsScrolled(window.scrollY > 20); };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'all 0.3s ease',
        padding: isScrolled ? '12px 0' : '20px 0',
        background: isScrolled
          ? 'rgba(2,5,16,0.85)'
          : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px) saturate(1.5)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(20px) saturate(1.5)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(0,200,255,0.08)' : 'none',
        boxShadow: isScrolled ? '0 4px 40px rgba(0,0,0,0.4)' : 'none',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #00c8ff, #0055bb)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(0,200,255,0.3)',
              transition: 'transform 0.3s ease',
            }}
            onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.transform = 'scale(1.08)'}
            onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.transform = 'scale(1)'}
          >
            <Bot size={20} color="white" />
          </div>
          <span
            style={{
              fontSize: '20px',
              fontWeight: 800,
              color: 'white',
              letterSpacing: '-0.5px',
            }}
          >
            Sotuvchi <span style={{ color: '#00c8ff' }}>AI</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="desktop-nav">
          {navLinks.map(link => (
            <a
              key={link.key}
              href={link.href}
              style={{
                fontSize: '14px',
                fontWeight: 500,
                color: 'rgba(180,220,255,0.7)',
                textDecoration: 'none',
                position: 'relative',
                paddingBottom: '4px',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.color = 'white';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(180,220,255,0.7)';
              }}
            >
              {t(`landing.nav.${link.key}`)}
              <span
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  height: '1.5px',
                  width: '0',
                  background: '#00c8ff',
                  borderRadius: '999px',
                  transition: 'width 0.3s ease',
                }}
                className="nav-underline"
              />
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="desktop-ctas">
          <LocaleSwitcher />
          <button
            style={{
              fontSize: '14px',
              fontWeight: 600,
              color: 'rgba(180,220,255,0.7)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px 12px',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.color = 'white'}
            onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.color = 'rgba(180,220,255,0.7)'}
          >
            {t('landing.nav.login')}
          </button>
          <button
            className="btn-neon"
            style={{
              padding: '10px 20px',
              borderRadius: '10px',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
            }}
          >
            <span>{t('landing.nav.register')}</span>
            <ArrowRight size={15} />
          </button>
        </div>

        {/* Mobile toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }} className="mobile-nav-toggle">
          <LocaleSwitcher />
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              padding: '8px',
              borderRadius: '10px',
              background: 'rgba(0,200,255,0.05)',
              border: '1px solid rgba(0,200,255,0.15)',
              color: 'rgba(180,220,255,0.8)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease',
            }}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'rgba(2,5,16,0.97)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(0,200,255,0.1)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            animation: 'fadeIn 0.2s ease forwards',
          }}
        >
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {navLinks.map(link => (
              <a
                key={link.key}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  fontSize: '16px',
                  fontWeight: 600,
                  color: 'rgba(180,220,255,0.8)',
                  textDecoration: 'none',
                  paddingBottom: '14px',
                  borderBottom: '1px solid rgba(0,200,255,0.06)',
                  transition: 'color 0.2s',
                }}
              >
                {t(`landing.nav.${link.key}`)}
              </a>
            ))}
          </nav>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button
              style={{
                padding: '14px',
                borderRadius: '12px',
                background: 'rgba(0,200,255,0.05)',
                border: '1px solid rgba(0,200,255,0.15)',
                color: 'rgba(180,220,255,0.8)',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {t('landing.nav.login')}
            </button>
            <button
              className="btn-neon"
              style={{
                padding: '14px',
                borderRadius: '12px',
                fontSize: '14px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}
            >
              <span>{t('landing.nav.register')}</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .mobile-nav-toggle { display: none !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .desktop-ctas { display: none !important; }
        }
        .desktop-nav a:hover .nav-underline {
          width: 100% !important;
        }
      `}</style>
    </header>
  );
};
