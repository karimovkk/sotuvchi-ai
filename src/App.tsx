/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LanguageProvider, useLanguage } from './shared/i18n/LanguageContext';
import { AuroraBackground } from './features/landing/components/AuroraBackground';
import { PhoneExperienceProvider, usePhone } from './features/landing/components/PhoneExperienceContext';
import { PhoneStage } from './features/landing/components/PhoneStage';
import {
  MarketingHeader,
  MarketingFooter,
  Hero,
  Features,
  HowItWorks,
  Integrations,
  Pricing,
  Testimonials,
  FAQ,
  CTASection,
  InteractiveDemo
} from './features/landing/components';

function LandingPageContent() {
  const { desktop } = usePhone();
  return (
    <div
      style={{
        background: 'var(--color-bg)',
        color: 'var(--color-text)',
        minHeight: '100vh',
        fontFamily: "'Inter', 'Outfit', system-ui, sans-serif",
        position: 'relative',
        overflowX: 'hidden',
      }}
    >
      {/* Global aurora backdrop — calm, smooth, GPU-light */}
      <AuroraBackground />

      {/* Shared flying phone (desktop) — Hero → Demo choreography */}
      {desktop && <PhoneStage />}

      {/* All content above background */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <MarketingHeader />

        <main>
          {/* Hero — 3D Phone drop animation */}
          <Hero />

          {/* Demo section divider */}
          <div className="section-divider" />

          {/* Interactive Demo */}
          <section
            id="demo"
            style={{
              padding: '100px 0',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{
              position: 'absolute',
              top: '20%', left: '50%', transform: 'translateX(-50%)',
              width: '500px', height: '500px', borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0,100,200,0.025) 0%, transparent 70%)',
              filter: 'blur(80px)', pointerEvents: 'none',
            }} />
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
              <InteractiveDemo />
            </div>
          </section>

          <div className="section-divider" />

          {/* Features */}
          <Features />

          <div className="section-divider" />

          {/* How It Works */}
          <HowItWorks />

          <div className="section-divider" />

          {/* Integrations */}
          <Integrations />

          <div className="section-divider" />

          {/* Pricing */}
          <Pricing />

          <div className="section-divider" />

          {/* Testimonials */}
          <Testimonials />

          <div className="section-divider" />

          {/* FAQ */}
          <FAQ />

          <div className="section-divider" />

          {/* Final CTA */}
          <CTASection />
        </main>

        <MarketingFooter />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PhoneExperienceProvider>
        <LandingPageContent />
      </PhoneExperienceProvider>
    </LanguageProvider>
  );
}
