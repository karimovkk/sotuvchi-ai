import React, { useEffect, useState, useRef } from 'react';
import { Bot, User, Send } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
}

const INITIAL_MSG: ChatMessage = {
  id: '1',
  sender: 'ai',
  text: "Salom! 👋 Men SotuvchiAI. Qanday yordam bera olaman?",
};

const getAIReply = (text: string): string => {
  const t = text.toLowerCase();
  if (t.includes('narx') || t.includes('qancha') || t.includes('price'))
    return "💰 Oylik: 299,000 so'm. To'liq imkoniyatlar uchun platformaga kiring! 🚀";
  if (t.includes('ishlaydi') || t.includes('nima') || t.includes('what'))
    return "🤖 SotuvchiAI do'koningizga 24/7 ishlaydigan AI sotuvchi — mijozlarga avtomatik javob beradi!";
  if (t.includes('salom') || t.includes('hello') || t.includes('hi'))
    return "👋 Salom! SotuvchiAI platformasiga xush kelibsiz!";
  return "💡 Ajoyib savol! To'liq imkoniyatlarni ko'rish uchun platformaga ulanib ko'ring ✨";
};

export const PhoneHero: React.FC = () => {
  const [dropped, setDropped] = useState(false);
  const [floating, setFloating] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MSG]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setDropped(true), 200);
    const t2 = setTimeout(() => setFloating(true), 1800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, isTyping]);

  const sendMessage = () => {
    if (!inputVal.trim() || isTyping) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), sender: 'user', text: inputVal };
    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now() + 'ai', sender: 'ai', text: getAIReply(userMsg.text) }]);
      setIsTyping(false);
    }, 1100);
  };

  // Precise coordinates based on pixel analysis of phone.png:
  // The white screen area of the phone occupies:
  //   left: ~22.3%, top: ~2%, width: ~55.3%, height: ~91.8%
  // The phone is tilted ~14° around Y axis, so we apply a matching transform
  const screenStyle: React.CSSProperties = {
    position: 'absolute',
    top: '2%',
    left: '22.3%',
    width: '55.3%',
    height: '91.8%',
    borderRadius: '22px 18px 14px 16px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    // Match the 3D perspective tilt baked into the phone PNG
    transform: 'perspective(900px) rotateY(-14deg) rotateX(1deg)',
    transformOrigin: 'center center',
    background: 'linear-gradient(170deg, #030c1e 0%, #010810 100%)',
    // Subtle reflection on the tilted screen
    boxShadow: 'inset 1px 0 20px rgba(0,200,255,0.04)',
  };

  const wrapperAnim: React.CSSProperties = {
    position: 'relative',
    width: '480px',
    height: '480px',
    animation: dropped
      ? floating
        ? 'phoneFloat 4s ease-in-out infinite'
        : 'phoneDrop 1.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards'
      : 'none',
    opacity: dropped ? 1 : 0,
    transition: 'opacity 0.3s ease',
    filter: 'drop-shadow(0 30px 60px rgba(0,200,255,0.18)) drop-shadow(0 10px 30px rgba(0,0,0,0.6))',
  };

  return (
    <div style={wrapperAnim}>
      {/* Phone glow */}
      <div style={{
        position: 'absolute',
        bottom: '-20px', left: '50%', transform: 'translateX(-50%)',
        width: '260px', height: '40px',
        background: 'radial-gradient(ellipse, rgba(0,200,255,0.25) 0%, transparent 70%)',
        filter: 'blur(14px)',
        pointerEvents: 'none',
      }} />

      {/* Phone IMAGE */}
      <img
        src="/img/phone.png"
        alt="SotuvchiAI phone"
        style={{
          position: 'absolute',
          top: 0, left: 0,
          width: '100%', height: '100%',
          objectFit: 'contain',
          userSelect: 'none',
          pointerEvents: 'none',
          zIndex: 2,
        }}
        draggable={false}
      />

      {/* CHAT OVERLAY on the phone screen */}
      <div style={screenStyle}>
        {/* Status bar */}
        <div style={{
          height: '36px', padding: '0 16px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          background: 'rgba(0,0,0,0.5)',
          fontSize: '9px', fontWeight: 700, color: 'rgba(255,255,255,0.6)',
          flexShrink: 0,
        }}>
          <span>9:41</span>
          <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
            <span style={{ color: '#00c8ff', fontSize: '8px' }}>5G</span>
            <div style={{ width: '15px', height: '8px', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '2px', padding: '1px' }}>
              <div style={{ width: '80%', height: '100%', background: 'rgba(255,255,255,0.6)', borderRadius: '1px' }} />
            </div>
          </div>
        </div>
        
        {/* Chat header */}
        <div style={{
          padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '8px',
          background: 'rgba(0,15,40,0.9)',
          borderBottom: '1px solid rgba(0,200,255,0.1)',
          flexShrink: 0,
        }}>
          <div style={{
            width: '28px', height: '28px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #00c8ff, #0044aa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 10px rgba(0,200,255,0.35)', flexShrink: 0,
          }}>
            <Bot size={14} color="white" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '10px', fontWeight: 700, color: 'white' }}>SotuvchiAI</div>
            <div style={{ fontSize: '8px', color: '#00e87a', display: 'flex', alignItems: 'center', gap: '3px' }}>
              <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#00e87a' }} />
              Online
            </div>
          </div>
        </div>

        {/* Messages */}
        <div
          ref={chatRef}
          style={{
            flex: 1, overflowY: 'auto', padding: '10px 8px',
            display: 'flex', flexDirection: 'column', gap: '8px',
            scrollbarWidth: 'none',
          }}
        >
          {messages.map(msg => (
            <div
              key={msg.id}
              style={{
                display: 'flex',
                flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row',
                gap: '5px', alignItems: 'flex-end',
                maxWidth: '90%',
                marginLeft: msg.sender === 'user' ? 'auto' : undefined,
                animation: 'fadeIn 0.25s ease forwards',
              }}
            >
              <div style={{
                width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0,
                background: msg.sender === 'ai' ? 'rgba(0,200,255,0.15)' : 'rgba(255,255,255,0.08)',
                border: msg.sender === 'ai' ? '1px solid rgba(0,200,255,0.25)' : '1px solid rgba(255,255,255,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {msg.sender === 'ai' ? <Bot size={10} color="#00c8ff" /> : <User size={10} color="rgba(255,255,255,0.6)" />}
              </div>
              <div style={{
                padding: '7px 9px',
                borderRadius: msg.sender === 'user' ? '11px 11px 2px 11px' : '11px 11px 11px 2px',
                background: msg.sender === 'user'
                  ? 'linear-gradient(135deg, #0088bb, #005588)'
                  : 'rgba(0,25,60,0.95)',
                border: msg.sender === 'ai' ? '1px solid rgba(0,200,255,0.1)' : 'none',
                fontSize: '9px', lineHeight: 1.5, color: 'rgba(255,255,255,0.9)',
              }}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div style={{ display: 'flex', gap: '5px', alignItems: 'flex-end', animation: 'fadeIn 0.25s ease forwards' }}>
              <div style={{
                width: '20px', height: '20px', borderRadius: '50%',
                background: 'rgba(0,200,255,0.15)', border: '1px solid rgba(0,200,255,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Bot size={10} color="#00c8ff" />
              </div>
              <div style={{
                padding: '8px 12px', borderRadius: '11px 11px 11px 2px',
                background: 'rgba(0,25,60,0.95)', border: '1px solid rgba(0,200,255,0.1)',
                display: 'flex', gap: '4px', alignItems: 'center',
              }}>
                <div className="typing-dot" style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#00c8ff' }} />
                <div className="typing-dot" style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#00c8ff' }} />
                <div className="typing-dot" style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#00c8ff' }} />
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div style={{
          padding: '8px', background: 'rgba(0,8,25,0.95)',
          borderTop: '1px solid rgba(0,200,255,0.08)',
          display: 'flex', gap: '5px', alignItems: 'center', flexShrink: 0,
        }}>
          <input
            type="text"
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Savol yozing..."
            style={{
              flex: 1,
              background: 'rgba(0,30,60,0.8)',
              border: '1px solid rgba(0,200,255,0.12)',
              borderRadius: '10px', padding: '6px 9px',
              fontSize: '9px', color: 'white', outline: 'none', fontFamily: 'inherit',
            }}
          />
          <button
            onClick={sendMessage}
            disabled={!inputVal.trim() || isTyping}
            style={{
              width: '27px', height: '27px', borderRadius: '8px',
              background: 'linear-gradient(135deg, #00c8ff, #0055aa)',
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              opacity: !inputVal.trim() || isTyping ? 0.35 : 1, transition: 'opacity 0.2s',
              flexShrink: 0,
            }}
          >
            <Send size={11} color="white" />
          </button>
        </div>
      </div>
    </div>
  );
};
