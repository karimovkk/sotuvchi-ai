import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { usePhone, BusinessType } from './PhoneExperienceContext';
import { PhoneAnchor } from './PhoneAnchor';
import { PhoneChat } from './PhoneChat';

/**
 * InteractiveDemo — the landing spot for the shared phone.
 * The phone itself is the same instance that started in the Hero; here we only
 * render its anchor (left) plus the controls/info column (right). On desktop the
 * phone is painted by <PhoneStage>; on mobile it lives inline in the anchor.
 */
export const InteractiveDemo: React.FC = () => {
  const { locale, desktop, business, setBusiness } = usePhone();

  const businesses: { id: BusinessType; label: string }[] = [
    { id: 'fashion', label: locale === 'ru' ? '👗 Мода' : locale === 'uz' ? '👗 Moda' : '👗 Fashion' },
    { id: 'cosmetics', label: locale === 'ru' ? '💄 Косметика' : locale === 'uz' ? '💄 Kosmetika' : '💄 Cosmetics' },
    { id: 'electronics', label: locale === 'ru' ? '📱 Электроника' : locale === 'uz' ? '📱 Elektronika' : '📱 Electronics' },
  ];

  const features = [
    locale === 'uz' ? "10+ tilni qo'llab-quvvatlaydi" : locale === 'ru' ? 'Поддержка 10+ языков' : 'Supports 10+ languages',
    locale === 'uz' ? "E'tirozlar bilan ishlaydi" : locale === 'ru' ? 'Работа с возражениями' : 'Objection handling',
    locale === 'uz' ? '24/7 avtomatik javob' : locale === 'ru' ? 'Ответы 24/7' : '24/7 auto-response',
    locale === 'uz' ? 'Buyurtma qabul qiladi' : locale === 'ru' ? 'Приём заказов' : 'Order intake',
  ];

  return (
    <div
      className="demo-grid"
      style={{
        width: '100%', maxWidth: '1080px', margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'minmax(0, 360px) 1fr', gap: '56px', alignItems: 'center',
      }}
    >
      {/* Phone side (left) */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <PhoneAnchor place="demo">
          {!desktop && <PhoneChat />}
        </PhoneAnchor>
      </div>

      {/* Info + controls side (right) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
        <div style={{
          display: 'inline-flex', alignSelf: 'flex-start', alignItems: 'center', gap: '8px',
          padding: '6px 14px', borderRadius: '999px',
          background: 'rgba(0,200,255,0.06)', border: '1px solid rgba(0,200,255,0.16)',
          fontSize: '12px', fontWeight: 700, color: '#5fd4ff',
        }}>
          <Sparkles size={13} />
          <span>{locale === 'uz' ? 'Jonli demo' : locale === 'ru' ? 'Живое демо' : 'Live Demo'}</span>
        </div>

        <h3 style={{ fontSize: '28px', fontWeight: 800, color: 'white', letterSpacing: '-0.5px', lineHeight: 1.2, margin: 0 }}>
          {locale === 'uz' ? "Mijoz bilan muloqotni o'zingiz sinab ko'ring"
            : locale === 'ru' ? 'Протестируйте диалог с клиентом'
            : 'Test the customer chat yourself'}
        </h3>

        <p style={{ fontSize: '14px', color: 'rgba(150,200,230,0.62)', lineHeight: 1.7, margin: 0 }}>
          {locale === 'uz' ? "Telefonda SotuvchiAI qanday ishlashini amalda ko'ring. Biznes turini tanlang yoki o'z savolingizni yozing."
            : locale === 'ru' ? 'Посмотрите, как SotuvchiAI ведёт диалог. Выберите сферу бизнеса или задайте свой вопрос.'
            : 'See how SotuvchiAI handles a real sales dialogue. Pick a business type or type your own question.'}
        </p>

        {/* Business selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, color: 'rgba(120,170,205,0.55)', textTransform: 'uppercase', letterSpacing: '1px' }}>
            {locale === 'uz' ? 'Biznes turi:' : locale === 'ru' ? 'Тип бизнеса:' : 'Business type:'}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {businesses.map((b) => {
              const active = business === b.id;
              return (
                <button
                  key={b.id}
                  onClick={() => setBusiness(b.id)}
                  style={{
                    padding: '8px 16px', borderRadius: '10px', fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                    transition: 'border-color 0.2s, color 0.2s, background 0.2s',
                    background: active ? 'rgba(0,200,255,0.08)' : 'rgba(0,20,45,0.4)',
                    border: active ? '1px solid rgba(0,200,255,0.35)' : '1px solid rgba(255,255,255,0.07)',
                    color: active ? '#5fd4ff' : 'rgba(150,195,225,0.6)',
                  }}
                >
                  {b.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Feature list */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px',
          paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.06)',
        }}>
          {features.map((feat, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'rgba(150,195,225,0.6)' }}>
              <Check size={14} color="#00c8ff" style={{ flexShrink: 0 }} />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .demo-grid {
            grid-template-columns: 1fr !important;
            justify-items: center;
            gap: 36px !important;
          }
        }
      `}</style>
    </div>
  );
};
