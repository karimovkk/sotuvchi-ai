import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, User, Send, Lock, ArrowRight, ShoppingBag, X, Zap } from 'lucide-react';
import { usePhone, PHONE_W, PHONE_H } from './PhoneExperienceContext';

/** Live wall-clock, ticking every second (displayed as HH:MM). */
function useClock(): Date {
  const [t, setT] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setT(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return t;
}

/** Real device battery via the Battery Status API, with a graceful fallback. */
function useBattery(): { level: number; charging: boolean; real: boolean } {
  const [s, setS] = useState({ level: 0.86, charging: false, real: false });
  useEffect(() => {
    let cancelled = false;
    let batt: any = null;
    let handler: (() => void) | null = null;
    const nav = navigator as any;
    if (typeof nav.getBattery === 'function') {
      nav.getBattery().then((b: any) => {
        if (cancelled) return;
        batt = b;
        handler = () => setS({ level: b.level, charging: b.charging, real: true });
        handler();
        b.addEventListener('levelchange', handler);
        b.addEventListener('chargingchange', handler);
      }).catch(() => {});
    }
    return () => {
      cancelled = true;
      if (batt && handler) {
        batt.removeEventListener('levelchange', handler);
        batt.removeEventListener('chargingchange', handler);
      }
    };
  }, []);
  return s;
}

const railBtn = (pos: React.CSSProperties): React.CSSProperties => ({
  position: 'absolute',
  background: 'linear-gradient(180deg, #4b5058 0%, #23272e 100%)',
  boxShadow: '0 1px 2px rgba(0,0,0,0.5)',
  ...pos,
});

/** The chat badge showed the raw enum ('fashion') to every locale — localise it. */
const BIZ_LABEL: Record<string, Record<string, string>> = {
  fashion:     { uz: 'Moda',        ru: 'Мода',        en: 'Fashion' },
  cosmetics:   { uz: 'Kosmetika',   ru: 'Косметика',   en: 'Cosmetics' },
  electronics: { uz: 'Elektronika', ru: 'Электроника', en: 'Electronics' },
};

/**
 * PhoneChat — the single shared phone, drawn entirely in CSS (titanium frame,
 * dynamic island, side buttons, glass gloss). The chat is a child of the screen
 * so it is always perfectly contained. Status bar shows a live clock + real
 * battery. Position, 3D tilt and flight are handled by <PhoneStage>.
 */
export const PhoneChat: React.FC = () => {
  const {
    locale, business, messages, isTyping, inputText, setInputText,
    sendMessage, showSignupGate, closeGate, starters, gate, priceLabel,
  } = usePhone();

  const listRef = useRef<HTMLDivElement>(null);
  const clock = useClock();
  const battery = useBattery();

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isTyping]);

  const hhmm = `${String(clock.getHours()).padStart(2, '0')}:${String(clock.getMinutes()).padStart(2, '0')}`;
  const batteryPct = Math.round(battery.level * 100);
  const orderLabel = locale === 'uz' ? 'Buyurtma' : locale === 'ru' ? 'Купить' : 'Order';
  const inputPlaceholder = showSignupGate
    ? (locale === 'uz' ? 'Demo tugadi' : locale === 'ru' ? 'Демо завершено' : 'Demo ended')
    : (locale === 'uz' ? 'Savol yozing…' : locale === 'ru' ? 'Напишите…' : 'Ask…');

  return (
    <div style={{ position: 'relative', width: PHONE_W, height: PHONE_H, userSelect: 'none' }}>
      {/* Side buttons on the titanium rail */}
      <div style={railBtn({ left: -2, top: 132, width: 3, height: 34, borderRadius: '3px 0 0 3px' })} />
      <div style={railBtn({ left: -2, top: 180, width: 3, height: 58, borderRadius: '3px 0 0 3px' })} />
      <div style={railBtn({ left: -2, top: 250, width: 3, height: 58, borderRadius: '3px 0 0 3px' })} />
      <div style={railBtn({ right: -2, top: 210, width: 3, height: 86, borderRadius: '0 3px 3px 0' })} />

      {/* Titanium frame */}
      <div style={{
        width: '100%', height: '100%', borderRadius: 58, padding: 6,
        background: 'linear-gradient(135deg, #5b616b 0%, #2f343c 22%, #171a20 50%, #2f343c 78%, #5b616b 100%)',
        boxShadow: '0 40px 80px rgba(0,0,0,0.6), 0 10px 26px rgba(0,0,0,0.5), inset 0 0 1px 1px rgba(255,255,255,0.28)',
      }}>
        {/* Black rim */}
        <div style={{ width: '100%', height: '100%', borderRadius: 52, padding: 3, background: '#04060b', boxShadow: 'inset 0 0 6px rgba(0,0,0,0.9)' }}>
          {/* Screen */}
          <div style={{
            width: '100%', height: '100%', borderRadius: 46, overflow: 'hidden', position: 'relative',
            background: 'linear-gradient(180deg, #050e1b 0%, #02060e 100%)',
            display: 'flex', flexDirection: 'column',
          }}>
            {/* Dynamic island — earpiece slit + IR sensor + a real glass front camera */}
            <div style={{
              position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
              width: 96, height: 28, background: '#000', borderRadius: 14, zIndex: 12,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 11,
              boxShadow: 'inset 0 0 1px 0.5px rgba(255,255,255,0.05)',
            }}>
              {/* earpiece speaker slit */}
              <div style={{ width: 22, height: 4, borderRadius: 2, background: 'linear-gradient(180deg, #0a0c0f, #000)', boxShadow: 'inset 0 0.5px 1px rgba(0,0,0,0.9)' }} />
              {/* IR / proximity sensor */}
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'radial-gradient(circle at 40% 40%, #101a1f, #000 72%)' }} />
              {/* front camera — dark glass lens with a coating tint and a specular catchlight */}
              <div style={{
                width: 12, height: 12, borderRadius: '50%', position: 'relative', flexShrink: 0,
                background: 'radial-gradient(circle at 35% 30%, #2b3d46 0%, #0a161b 45%, #01070a 100%)',
                boxShadow: 'inset 0 0 0 1px rgba(130,170,200,0.16), inset 0 -1px 2px rgba(0,0,0,0.8)',
              }}>
                {/* aperture */}
                <div style={{ position: 'absolute', inset: 3, borderRadius: '50%', background: 'radial-gradient(circle at 50% 50%, rgba(0,55,80,0.55), rgba(0,0,0,0.92) 82%)' }} />
                {/* glass catchlight */}
                <div style={{ position: 'absolute', top: 2.5, left: 3, width: 2.5, height: 2.5, borderRadius: '50%', background: 'rgba(190,225,255,0.8)' }} />
              </div>
            </div>

            {/* Glass gloss (subtle) */}
            <div style={{
              position: 'absolute', inset: 0, borderRadius: 46, zIndex: 11, pointerEvents: 'none',
              background: 'linear-gradient(125deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 22%, transparent 46%)',
            }} />

            {/* Status bar (live clock + real battery) */}
            <div style={{
              height: 46, padding: '0 22px 4px', flexShrink: 0,
              display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
              fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.85)',
            }}>
              <span>{hhmm}</span>
              <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                <span style={{ color: '#00c8ff', fontSize: 10, fontWeight: 700 }}>5G</span>
                {battery.charging && <Zap size={10} color="#22d07a" fill="#22d07a" />}
                <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)' }}>{batteryPct}%</span>
                <div style={{ width: 20, height: 10, border: '1px solid rgba(255,255,255,0.5)', borderRadius: 3, padding: 1.5, position: 'relative' }}>
                  <div style={{
                    width: `${Math.max(6, batteryPct)}%`, height: '100%', borderRadius: 1,
                    background: battery.charging ? '#22d07a' : batteryPct <= 15 ? '#ff5a5a' : 'rgba(255,255,255,0.85)',
                  }} />
                </div>
              </div>
            </div>

            {/* Chat header */}
            <div style={{
              padding: '9px 14px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              background: 'rgba(2,12,26,0.85)', borderBottom: '1px solid rgba(255,255,255,0.05)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: '50%', flexShrink: 0,
                  background: 'linear-gradient(135deg, #00c8ff, #0050a8)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Bot size={18} color="white" />
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'white', lineHeight: 1.2 }}>SotuvchiAI</div>
                  <div style={{ fontSize: 10, color: '#22d07a', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#22d07a', display: 'inline-block' }} />
                    {locale === 'ru' ? 'Онлайн' : 'Online'}
                  </div>
                </div>
              </div>
              <span style={{
                padding: '3px 8px', borderRadius: 6, background: 'rgba(0,200,255,0.06)',
                border: '1px solid rgba(0,200,255,0.14)', fontSize: 9, color: '#5fd4ff', fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: 0.4,
              }}>
                {BIZ_LABEL[business]?.[locale] || BIZ_LABEL[business]?.en || business}
              </span>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              style={{ flex: 1, overflowY: 'auto', padding: '12px 11px', display: 'flex', flexDirection: 'column', gap: 9, scrollbarWidth: 'none' }}
            >
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 7, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    style={{
                      display: 'flex', flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row',
                      gap: 6, alignItems: 'flex-end', maxWidth: '90%',
                      marginLeft: msg.sender === 'user' ? 'auto' : undefined,
                    }}
                  >
                    <div style={{
                      width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: msg.sender === 'ai' ? 'rgba(0,200,255,0.12)' : 'rgba(255,255,255,0.06)',
                      border: msg.sender === 'ai' ? '1px solid rgba(0,200,255,0.2)' : '1px solid rgba(255,255,255,0.1)',
                    }}>
                      {msg.sender === 'ai' ? <Bot size={12} color="#00c8ff" /> : <User size={12} color="rgba(255,255,255,0.6)" />}
                    </div>
                    <div style={{
                      padding: '8px 11px',
                      borderRadius: msg.sender === 'user' ? '13px 13px 3px 13px' : '13px 13px 13px 3px',
                      background: msg.sender === 'user' ? 'linear-gradient(135deg, #0083b8, #005584)' : 'rgba(6,22,44,0.9)',
                      border: msg.sender === 'ai' ? '1px solid rgba(255,255,255,0.05)' : 'none',
                      fontSize: 11.5, lineHeight: 1.45, color: 'rgba(255,255,255,0.92)',
                    }}>
                      <p style={{ margin: 0 }}>{msg.text}</p>
                      {msg.showCheckout && (
                        <div style={{
                          marginTop: 8, paddingTop: 8, borderTop: '1px solid rgba(0,200,255,0.14)',
                          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        }}>
                          <span style={{ fontSize: 11, color: '#5fd4ff', fontWeight: 700 }}>{priceLabel}</span>
                          <button style={{
                            padding: '4px 9px', borderRadius: 6, border: 'none', cursor: 'pointer',
                            background: 'linear-gradient(135deg, #16c672, #0f9a56)', fontSize: 10, color: 'white', fontWeight: 700,
                            display: 'flex', alignItems: 'center', gap: 4,
                          }}>
                            <ShoppingBag size={10} /> {orderLabel}
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}

                {isTyping && (
                  <motion.div
                    key="typing"
                    initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    style={{ display: 'flex', gap: 6, alignItems: 'flex-end' }}
                  >
                    <div style={{
                      width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
                      background: 'rgba(0,200,255,0.12)', border: '1px solid rgba(0,200,255,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Bot size={12} color="#00c8ff" />
                    </div>
                    <div style={{
                      padding: '9px 12px', borderRadius: '13px 13px 13px 3px',
                      background: 'rgba(6,22,44,0.9)', border: '1px solid rgba(255,255,255,0.05)',
                      display: 'flex', gap: 4, alignItems: 'center',
                    }}>
                      <span className="typing-dot" style={{ width: 5, height: 5, borderRadius: '50%', background: '#00c8ff' }} />
                      <span className="typing-dot" style={{ width: 5, height: 5, borderRadius: '50%', background: '#00c8ff' }} />
                      <span className="typing-dot" style={{ width: 5, height: 5, borderRadius: '50%', background: '#00c8ff' }} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Starter chips */}
            <div style={{ padding: '8px 11px', flexShrink: 0, background: 'rgba(2,9,20,0.8)', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
              <div style={{ display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none' }}>
                {starters.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(q)}
                    disabled={isTyping || showSignupGate}
                    style={{
                      padding: '4px 10px', borderRadius: 999, whiteSpace: 'nowrap', flexShrink: 0,
                      fontSize: 10, fontWeight: 600, color: '#5fd4ff', cursor: 'pointer',
                      background: 'rgba(0,200,255,0.04)', border: '1px solid rgba(0,200,255,0.12)',
                      opacity: showSignupGate ? 0.4 : 1,
                    }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div style={{ padding: '9px 11px 12px', flexShrink: 0, background: 'rgba(1,7,16,0.92)', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
              <form onSubmit={(e) => { e.preventDefault(); sendMessage(inputText); }} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  disabled={showSignupGate}
                  placeholder={inputPlaceholder}
                  style={{
                    flex: 1, background: 'rgba(6,24,48,0.8)', border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: 11, padding: '9px 12px', fontSize: 11.5, color: 'white', outline: 'none',
                    fontFamily: 'inherit', opacity: showSignupGate ? 0.5 : 1,
                  }}
                />
                <button
                  type="submit"
                  disabled={!inputText.trim() || isTyping || showSignupGate}
                  style={{
                    width: 34, height: 34, borderRadius: 10, flexShrink: 0, border: 'none', cursor: 'pointer',
                    background: 'linear-gradient(135deg, #00c8ff, #0060b4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    opacity: !inputText.trim() || isTyping || showSignupGate ? 0.35 : 1,
                  }}
                >
                  <Send size={15} color="white" />
                </button>
              </form>
            </div>

            {/* Signup gate */}
            <AnimatePresence>
              {showSignupGate && (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
                  style={{
                    position: 'absolute', inset: 0, zIndex: 15, borderRadius: 46,
                    background: 'rgba(1,6,16,0.93)', backdropFilter: 'blur(9px)', WebkitBackdropFilter: 'blur(9px)',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    padding: '28px 22px', textAlign: 'center',
                  }}
                >
                  <button
                    onClick={closeGate}
                    style={{
                      position: 'absolute', top: 14, right: 14, width: 28, height: 28, borderRadius: '50%',
                      background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'rgba(180,210,240,0.7)',
                    }}
                  >
                    <X size={15} />
                  </button>
                  <div style={{
                    width: 54, height: 54, borderRadius: '50%', marginBottom: 16,
                    background: 'rgba(0,200,255,0.1)', border: '1px solid rgba(0,200,255,0.22)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Lock size={22} color="#00c8ff" />
                  </div>
                  <h3 style={{ fontSize: 16, fontWeight: 800, color: 'white', margin: '0 0 8px' }}>{gate.title}</h3>
                  <p style={{ fontSize: 12, color: 'rgba(150,195,230,0.65)', margin: '0 0 18px', lineHeight: 1.45 }}>{gate.subtitle}</p>
                  <button style={{
                    padding: '11px 20px', borderRadius: 12, width: '100%', border: 'none', cursor: 'pointer',
                    background: 'linear-gradient(135deg, #00c8ff, #0060c4)', fontSize: 13, fontWeight: 700, color: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  }}>
                    <span>{gate.btn}</span> <ArrowRight size={14} />
                  </button>
                  <p style={{ marginTop: 10, fontSize: 10, color: 'rgba(120,160,200,0.5)' }}>{gate.hint}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
