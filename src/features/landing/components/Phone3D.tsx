import React, { useEffect, useState, useRef } from 'react';
import { Bot, User, Send, Sparkles } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
}

const DEMO_MESSAGES: ChatMessage[] = [
  { id: '1', sender: 'ai', text: "Salom! 👋 Men SotuvchiAI. Sizga qanday yordam bera olaman?" },
];

export const Phone3D: React.FC = () => {
  const [dropped, setDropped] = useState(false);
  const [floating, setFloating] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(DEMO_MESSAGES);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Start drop animation on mount
    const t1 = setTimeout(() => setDropped(true), 100);
    const t2 = setTimeout(() => setFloating(true), 1600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const getAIReply = (text: string): string => {
    const t = text.toLowerCase();
    if (t.includes('narx') || t.includes('qancha') || t.includes('price')) {
      return "💰 Narxlarimiz juda qulay! Oylik: 299,000 so'm. Yillik: 2,490,000 so'm. Batafsil ma'lumot uchun to'liq platformaga kiring! 🚀";
    }
    if (t.includes('ishlaydi') || t.includes('nima') || t.includes('what')) {
      return "🤖 SotuvchiAI sizning do'koningizga 24/7 ishlaydigan AI sotuvchi! Mijozlarga avtomatik javob beradi, buyurtma qabul qiladi!";
    }
    if (t.includes('salom') || t.includes('hello') || t.includes('hi')) {
      return "👋 Salom! SotuvchiAI platformasiga xush kelibsiz. Savol bering, yordam beraman!";
    }
    return "💡 Ajoyib savol! To'liq imkoniyatlarni ko'rish uchun platformaga ulanib ko'ring. Demo versiyadan to'liqroq foydalaning! ✨";
  };

  const sendMessage = () => {
    if (!inputVal.trim() || isTyping) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), sender: 'user', text: inputVal };
    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);
    setTimeout(() => {
      const reply = getAIReply(userMsg.text);
      setMessages(prev => [...prev, { id: Date.now().toString() + 'ai', sender: 'ai', text: reply }]);
      setIsTyping(false);
    }, 1200);
  };

  const phoneClass = dropped
    ? floating
      ? 'phone-float'
      : ''
    : 'opacity-0';

  return (
    <div
      className={`relative select-none ${dropped ? 'phone-drop' : 'opacity-0'} ${floating ? 'phone-float' : ''}`}
      style={{
        width: '280px',
        height: '560px',
        animationFillMode: 'forwards',
      }}
    >
      {/* Glow below phone */}
      <div
        style={{
          position: 'absolute',
          bottom: '-30px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '180px',
          height: '40px',
          background: 'radial-gradient(ellipse, rgba(0,200,255,0.3) 0%, transparent 70%)',
          filter: 'blur(12px)',
          pointerEvents: 'none',
        }}
      />

      {/* Phone outer shell */}
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '42px',
          background: 'linear-gradient(145deg, #1a2a3a 0%, #0d1520 40%, #080e18 100%)',
          border: '2px solid rgba(0,200,255,0.25)',
          boxShadow: `
            0 0 0 1px rgba(0,200,255,0.1),
            0 30px 80px rgba(0,0,0,0.8),
            0 0 60px rgba(0,200,255,0.12),
            inset 0 1px 0 rgba(255,255,255,0.08),
            -8px 0 30px rgba(0,0,0,0.5),
            8px 0 20px rgba(0,200,255,0.05)
          `,
          padding: '10px',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Dynamic Island */}
        <div
          style={{
            position: 'absolute',
            top: '14px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100px',
            height: '28px',
            background: '#000',
            borderRadius: '14px',
            zIndex: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: '0 0 10px rgba(0,0,0,0.8)',
          }}
        >
          <div style={{ width: '8px', height: '8px', background: '#111', borderRadius: '50%' }} />
          <div
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #003344, #001a22)',
              border: '1px solid rgba(0,200,255,0.3)',
            }}
          />
        </div>

        {/* Side buttons (right) */}
        <div
          style={{
            position: 'absolute',
            right: '-3px',
            top: '120px',
            width: '4px',
            height: '60px',
            background: 'linear-gradient(180deg, #1a2a3a, #0d1a2a)',
            borderRadius: '0 3px 3px 0',
            boxShadow: '2px 0 4px rgba(0,0,0,0.5)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: '-3px',
            top: '200px',
            width: '4px',
            height: '90px',
            background: 'linear-gradient(180deg, #1a2a3a, #0d1a2a)',
            borderRadius: '0 3px 3px 0',
            boxShadow: '2px 0 4px rgba(0,0,0,0.5)',
          }}
        />

        {/* Volume buttons (left) */}
        <div
          style={{
            position: 'absolute',
            left: '-3px',
            top: '100px',
            width: '4px',
            height: '36px',
            background: 'linear-gradient(180deg, #1a2a3a, #0d1a2a)',
            borderRadius: '3px 0 0 3px',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '-3px',
            top: '148px',
            width: '4px',
            height: '60px',
            background: 'linear-gradient(180deg, #1a2a3a, #0d1a2a)',
            borderRadius: '3px 0 0 3px',
          }}
        />

        {/* Screen */}
        <div
          style={{
            flex: 1,
            borderRadius: '34px',
            background: 'linear-gradient(160deg, #020c1a 0%, #010810 100%)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            marginTop: '8px',
            position: 'relative',
          }}
        >
          {/* Scan line effect */}
          <div className="scan-line" />

          {/* Status bar */}
          <div
            style={{
              height: '44px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              padding: '0 20px 6px',
              fontSize: '10px',
              color: 'rgba(255,255,255,0.7)',
              fontWeight: 600,
              background: 'rgba(0,0,0,0.4)',
              flexShrink: 0,
            }}
          >
            <span>9:41</span>
            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <span style={{ color: '#00c8ff', fontSize: '9px', fontWeight: 700 }}>5G</span>
              <div style={{ width: '18px', height: '10px', border: '1px solid rgba(255,255,255,0.4)', borderRadius: '3px', padding: '2px', display: 'flex' }}>
                <div style={{ flex: 1, background: 'rgba(255,255,255,0.7)', borderRadius: '1px' }} />
              </div>
            </div>
          </div>

          {/* Chat header */}
          <div
            style={{
              padding: '10px 14px',
              background: 'rgba(0,20,40,0.9)',
              backdropFilter: 'blur(10px)',
              borderBottom: '1px solid rgba(0,200,255,0.12)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #00c8ff, #0044aa)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 12px rgba(0,200,255,0.4)',
                flexShrink: 0,
              }}
            >
              <Bot size={16} color="white" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '11px', fontWeight: 700, color: 'white', lineHeight: 1.2 }}>SotuvchiAI</div>
              <div style={{ fontSize: '9px', color: '#00e87a', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00e87a', flexShrink: 0 }} />
                Online
              </div>
            </div>
            <div
              style={{
                padding: '3px 7px',
                borderRadius: '6px',
                background: 'rgba(0,200,255,0.1)',
                border: '1px solid rgba(0,200,255,0.2)',
                fontSize: '8px',
                color: '#00c8ff',
                fontWeight: 700,
              }}
            >
              AI
            </div>
          </div>

          {/* Messages */}
          <div
            ref={chatRef}
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '12px 10px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              background: 'linear-gradient(180deg, rgba(0,10,25,0.5) 0%, rgba(0,5,15,0.8) 100%)',
              scrollbarWidth: 'none',
            }}
          >
            {messages.map(msg => (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row',
                  gap: '6px',
                  alignItems: 'flex-end',
                  maxWidth: '90%',
                  marginLeft: msg.sender === 'user' ? 'auto' : undefined,
                  animation: 'fadeIn 0.3s ease forwards',
                }}
              >
                <div
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    background: msg.sender === 'ai'
                      ? 'linear-gradient(135deg, #00c8ff22, #004488)'
                      : 'rgba(255,255,255,0.1)',
                    border: msg.sender === 'ai' ? '1px solid rgba(0,200,255,0.3)' : '1px solid rgba(255,255,255,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {msg.sender === 'ai'
                    ? <Bot size={11} color="#00c8ff" />
                    : <User size={11} color="rgba(255,255,255,0.6)" />
                  }
                </div>
                <div
                  style={{
                    padding: '8px 10px',
                    borderRadius: msg.sender === 'user' ? '14px 14px 2px 14px' : '14px 14px 14px 2px',
                    background: msg.sender === 'user'
                      ? 'linear-gradient(135deg, #00a8d8, #006699)'
                      : 'rgba(0,30,60,0.9)',
                    border: msg.sender === 'ai' ? '1px solid rgba(0,200,255,0.12)' : 'none',
                    fontSize: '9.5px',
                    lineHeight: 1.5,
                    color: 'rgba(255,255,255,0.9)',
                    boxShadow: msg.sender === 'ai' ? '0 4px 20px rgba(0,0,0,0.4)' : '0 4px 20px rgba(0,100,200,0.2)',
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-end', animation: 'fadeIn 0.3s ease forwards' }}>
                <div
                  style={{
                    width: '22px', height: '22px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, #00c8ff22, #004488)',
                    border: '1px solid rgba(0,200,255,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}
                >
                  <Bot size={11} color="#00c8ff" />
                </div>
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: '14px 14px 14px 2px',
                    background: 'rgba(0,30,60,0.9)',
                    border: '1px solid rgba(0,200,255,0.12)',
                    display: 'flex', gap: '4px', alignItems: 'center',
                  }}
                >
                  <div className="typing-dot" style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#00c8ff' }} />
                  <div className="typing-dot" style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#00c8ff' }} />
                  <div className="typing-dot" style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#00c8ff' }} />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div
            style={{
              padding: '10px',
              background: 'rgba(0,10,25,0.95)',
              backdropFilter: 'blur(10px)',
              borderTop: '1px solid rgba(0,200,255,0.1)',
              display: 'flex',
              gap: '6px',
              alignItems: 'center',
              flexShrink: 0,
            }}
          >
            <input
              type="text"
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Savol yozing..."
              style={{
                flex: 1,
                background: 'rgba(0,30,60,0.8)',
                border: '1px solid rgba(0,200,255,0.15)',
                borderRadius: '12px',
                padding: '7px 10px',
                fontSize: '10px',
                color: 'white',
                outline: 'none',
                fontFamily: 'inherit',
              }}
            />
            <button
              onClick={sendMessage}
              disabled={!inputVal.trim() || isTyping}
              style={{
                width: '30px',
                height: '30px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #00c8ff, #0055aa)',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                opacity: !inputVal.trim() || isTyping ? 0.4 : 1,
                transition: 'opacity 0.2s',
              }}
            >
              <Send size={12} color="white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
