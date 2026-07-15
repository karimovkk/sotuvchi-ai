import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../../../shared/i18n/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, Check, Sparkles, ShoppingBag, Lock, ArrowRight, X } from 'lucide-react';

type BusinessType = 'fashion' | 'cosmetics' | 'electronics';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
  showCheckout?: boolean;
}

const DEMO_LIMIT = 3; // After 3 user messages, show signup gate

export const InteractiveDemo: React.FC = () => {
  const { locale, t } = useLanguage();
  const [business, setBusiness] = useState<BusinessType>('fashion');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [userMessageCount, setUserMessageCount] = useState(0);
  const [showSignupGate, setShowSignupGate] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const starterQuestions: Record<BusinessType, Record<string, string[]>> = {
    fashion: {
      uz: ["Kurtka bormi va narxi qancha?", "Yetkazib berish shartlari qanday?", "Qanday ranglari bor?"],
      ru: ["Есть ли куртка и какая цена?", "Какие условия доставки?", "Какие цвета в наличии?"],
      en: ["Do you have jackets and what is the price?", "What are the shipping terms?", "What colors are available?"]
    },
    cosmetics: {
      uz: ["Yuz kremi bormi?", "Mahsulotlar originalmi?", "Terini namlash uchun nima tavsiya qilasiz?"],
      ru: ["Есть ли крем для лица?", "Продукция оригинальная?", "Что посоветуете для увлажнения?"],
      en: ["Do you have face cream?", "Are your products authentic?", "What do you suggest for dry skin?"]
    },
    electronics: {
      uz: ["Smartfon narxi qancha va kafolat bormi?", "Muddatli to'lovga olsa bo'ladimi?", "Yetkazib berish necha kun?"],
      ru: ["Сколько стоит смартфон и есть ли гарантия?", "Можно ли купить в рассрочку?", "Сколько дней занимает доставка?"],
      en: ["How much is the smartphone and is there a warranty?", "Is installment plan available?", "How many days for delivery?"]
    }
  };

  const getSmartReply = (userText: string, biz: BusinessType, lang: string): { reply: string, checkout: boolean } => {
    const text = userText.toLowerCase();
    if (lang === 'uz') {
      if (biz === 'fashion') {
        if (text.includes('kurtka') || text.includes('narx') || text.includes('qancha'))
          return { reply: "Ha, albatta! Bizning premium qishki kurtkalarimiz hozirda 450,000 so'm. O'lchamlari S dan XXL gacha bor. Qora va jigarrang ranglari mavjud. Qaysi o'lchamni tanlaysiz?", checkout: false };
        if (text.includes('yetkaz') || text.includes('dostavka') || text.includes('shart'))
          return { reply: "O'zbekiston bo'ylab yetkazib berish xizmati 1 kunda amalga oshiriladi. Toshkent shahrida yetkazib berish mutlaqo bepul! Viloyatlarga esa 25,000 so'm.", checkout: false };
        if (text.includes('rang') || text.includes('jigarrang') || text.includes('qora'))
          return { reply: "Hozirda klassik qora va oliyjanob jigarrang ranglar mavjud. Ikkalasi ham suv o'tkazmaydigan materialdan tikilgan. Buyurtma qilishni xohlaysizmi?", checkout: true };
      } else if (biz === 'cosmetics') {
        if (text.includes('krem') || text.includes('yuz'))
          return { reply: "Ha, Koreyaning namlantiruvchi kremimiz mavjud! Tarkibi gialuron kislotasiga boy va terini 24 soat davomida oziqlantiradi. Narxi 180,000 so'm.", checkout: false };
        if (text.includes('original') || text.includes('kafolat') || text.includes('sifat'))
          return { reply: "Bizning barcha kosmetika mahsulotlarimiz 100% original, to'g'ridan-to'g'ri Koreya va Yevropadan keltirilgan va sertifikatlarga ega!", checkout: false };
        if (text.includes('namlash') || text.includes('tavsiya') || text.includes('quruq'))
          return { reply: "Quruq teri uchun biz gialuron kislotali krem va gidrofil moy to'plamini tavsiya qilamiz. Hozirda aksiyada: 250,000 so'm. Buyurtma qilamizmi?", checkout: true };
      } else if (biz === 'electronics') {
        if (text.includes('smartfon') || text.includes('narx') || text.includes('kafolat'))
          return { reply: "Smartfonlarimiz 12 oy rasmiy kafolat bilan sotiladi. Eng xaridorgir modelimiz narxi hozirda 2,900,000 so'm. Komplektda zaryadlovchi va g'ilof sovg'a!", checkout: false };
        if (text.includes('kredit') || text.includes('muddatli') || text.includes('to\'lov'))
          return { reply: "Ha, albatta! Boshlang'ich to'lovsiz, 6 yoki 12 oyga muddatli to'lov mavjud. Pasportingiz bo'lsa kifoya, ariza 5 daqiqada tasdiqlanadi!", checkout: true };
        if (text.includes('kun') || text.includes('yetkaz') || text.includes('vaqt'))
          return { reply: "Toshkent shahri ichida 3 soatda yetkazib beramiz. Viloyatlarga pochta yoki kuryer orqali 24-48 soat ichida yetib boradi.", checkout: false };
      }
      return { reply: "Sotuvchi AI sizning savolingizga javob berishdan mamnun! Mahsulotlarimiz, narxlar yoki yetkazib berish bo'yicha yana qanday savollaringiz bor?", checkout: false };
    } else if (lang === 'ru') {
      if (biz === 'fashion') {
        if (text.includes('куртк') || text.includes('цен') || text.includes('скольк'))
          return { reply: "Да, конечно! Наши зимние куртки сейчас стоят 450,000 сум. Размеры от S до XXL. Цвета: черный и коричневый. Какой размер вас интересует?", checkout: false };
        if (text.includes('доставк') || text.includes('услови'))
          return { reply: "Доставка по всему Узбекистану занимает всего 1 день. По Ташкенту доставка абсолютно бесплатная! В регионы — 25,000 сум.", checkout: false };
        if (text.includes('цвет') || text.includes('черн') || text.includes('корич'))
          return { reply: "В наличии классический черный и благородный коричневый. Оба выполнены из водоотталкивающего материала. Желаете оформить заказ?", checkout: true };
      } else if (biz === 'cosmetics') {
        if (text.includes('крем') || text.includes('лиц'))
          return { reply: "Да, корейский увлажняющий крем в наличии! Богат гиалуроновой кислотой, питает кожу 24 часа. Цена: 180,000 сум.", checkout: false };
        if (text.includes('оригинал') || text.includes('гарант') || text.includes('качеств'))
          return { reply: "Вся наша косметика на 100% оригинальная, поставляется напрямую из Кореи и Европы. Гарантия качества!", checkout: false };
        if (text.includes('увлажн') || text.includes('совет') || text.includes('сух'))
          return { reply: "Для сухой кожи рекомендуем набор: увлажняющий крем + гидрофильное масло. Акция: 250,000 сум. Оформляем?", checkout: true };
      } else {
        if (text.includes('смартфон') || text.includes('цен') || text.includes('гарант'))
          return { reply: "Смартфоны с официальной гарантией 12 месяцев. Самая популярная модель — 2,900,000 сум + зарядное и чехол в подарок!", checkout: false };
        if (text.includes('рассрочк') || text.includes('кредит') || text.includes('оплат'))
          return { reply: "Рассрочка на 6 или 12 месяцев без первоначального взноса. Нужен только паспорт, одобрение за 5 минут. Оформляем?", checkout: true };
        if (text.includes('доставк') || text.includes('дней') || text.includes('дн'))
          return { reply: "По Ташкенту — за 3 часа. В регионы — 24-48 часов почтой или курьером.", checkout: false };
      }
      return { reply: "Sotuvchi AI рад ответить на ваш вопрос! Какие еще вопросы о товарах, ценах или доставке?", checkout: false };
    } else {
      if (biz === 'fashion') {
        if (text.includes('jacket') || text.includes('price') || text.includes('how much'))
          return { reply: "Yes! Our premium winter jackets are $39. Sizes S to XXL in black and brown. Which size would you like?", checkout: false };
        if (text.includes('ship') || text.includes('deliver') || text.includes('terms'))
          return { reply: "We deliver nationwide within 1 day. Capital city delivery is FREE! Regional shipping is just $3.", checkout: false };
        if (text.includes('color') || text.includes('black') || text.includes('brown'))
          return { reply: "Classic black and noble brown available — both waterproof. Would you like to place an order?", checkout: true };
      } else if (biz === 'cosmetics') {
        if (text.includes('cream') || text.includes('face'))
          return { reply: "Yes! Our Korean moisturizing cream is in stock — rich in hyaluronic acid, 24-hour nourishment. $15. Shall I order?", checkout: false };
        if (text.includes('authentic') || text.includes('original') || text.includes('guarantee'))
          return { reply: "100% original cosmetics from Korea and Europe, fully certified. Premium quality guaranteed!", checkout: false };
        if (text.includes('moistur') || text.includes('suggest') || text.includes('dry'))
          return { reply: "For dry skin: Moisturizer + Hydrating Cleanser bundle on sale for $22 (regular $28). Shall we order?", checkout: true };
      } else {
        if (text.includes('phone') || text.includes('price') || text.includes('warranty'))
          return { reply: "Smartphones with 12-month warranty. Best-seller at $249 — includes free case and fast charger!", checkout: false };
        if (text.includes('installment') || text.includes('credit') || text.includes('pay'))
          return { reply: "6 or 12-month interest-free installment — no down payment! Approval in 5 minutes. Ready to apply?", checkout: true };
        if (text.includes('days') || text.includes('delivery') || text.includes('time'))
          return { reply: "3-hour delivery in the capital. 24-48 hours to other regions via express courier.", checkout: false };
      }
      return { reply: "Sotuvchi AI is happy to help! Any more questions about products, pricing, or shipping?", checkout: false };
    }
  };

  useEffect(() => {
    const getWelcomeMessage = (): string => {
      if (locale === 'uz') {
        if (business === 'fashion') return "Assalomu alaykum! 👗 Moda do'konimizga xush kelibsiz! Men Sotuvchi AI yordamchisiman.";
        if (business === 'cosmetics') return "Salom! 💄 Go'zallik brendimizga xush kelibsiz. Teri uchun mos kosmetikalar tanlashda yordam beraman!";
        return "Xush kelibsiz! 📱 Elektronika do'konimizda barcha gadjetlar rasmiy kafolat bilan.";
      } else if (locale === 'ru') {
        if (business === 'fashion') return "Здравствуйте! 👗 Добро пожаловать! Я ваш ИИ-продавец одежды.";
        if (business === 'cosmetics') return "Привет! 💄 Добро пожаловать! Помогу выбрать лучший уход для вашей кожи.";
        return "Добро пожаловать! 📱 Вся техника с гарантией. Чем могу помочь?";
      } else {
        if (business === 'fashion') return "Hello! 👗 Welcome to our Fashion Store. I'm Sotuvchi AI — how can I help?";
        if (business === 'cosmetics') return "Welcome! 💄 Discover our premium cosmetics. Can I help you pick the right product?";
        return "Hi there! 📱 All devices come with official warranty. What would you like to know?";
      }
    };
    setMessages([{ id: 'welcome', sender: 'ai', text: getWelcomeMessage(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setUserMessageCount(0);
    setShowSignupGate(false);
  }, [business, locale]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;
    if (userMessageCount >= DEMO_LIMIT) { setShowSignupGate(true); return; }

    const userMsg: Message = { id: Math.random().toString(), sender: 'user', text: textToSend, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);
    const newCount = userMessageCount + 1;
    setUserMessageCount(newCount);

    setTimeout(() => {
      const { reply, checkout } = getSmartReply(textToSend, business, locale);
      const aiMsg: Message = { id: Math.random().toString(), sender: 'ai', text: reply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), showCheckout: checkout };
      setIsTyping(false);
      setMessages(prev => [...prev, aiMsg]);
      // After last allowed message, show gate
      if (newCount >= DEMO_LIMIT) {
        setTimeout(() => setShowSignupGate(true), 1800);
      }
    }, 1400);
  };

  const gateText = {
    uz: { title: "Demo versiya tugadi!", subtitle: "To'liq imkoniyatlardan foydalanish uchun ro'yxatdan o'ting", btn: "Bepul boshlash", hint: "Kredit karta talab qilinmaydi" },
    ru: { title: "Демо версия завершена!", subtitle: "Зарегистрируйтесь для полного доступа", btn: "Начать бесплатно", hint: "Кредитная карта не нужна" },
    en: { title: "Demo ended!", subtitle: "Sign up for full access to all features", btn: "Start for free", hint: "No credit card required" },
  };
  const gate = gateText[locale as keyof typeof gateText] || gateText.en;

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '5fr 7fr',
        gap: '48px',
        alignItems: 'center',
      }}
      className="demo-grid"
    >
      {/* Info side */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{
          display: 'inline-flex', alignSelf: 'flex-start',
          alignItems: 'center', gap: '8px',
          padding: '6px 14px', borderRadius: '999px',
          background: 'rgba(0,200,255,0.08)', border: '1px solid rgba(0,200,255,0.2)',
          fontSize: '12px', fontWeight: 700, color: '#00c8ff',
        }}>
          <Sparkles size={13} />
          <span>{locale === 'uz' ? 'Jonli demo' : locale === 'ru' ? 'Живое демо' : 'Live Demo'}</span>
        </div>

        <h3 style={{ fontSize: '28px', fontWeight: 800, color: 'white', letterSpacing: '-0.5px', lineHeight: 1.2, margin: 0 }}>
          {locale === 'uz' ? "Mijozingiz bilan muloqotni sinab ko'ring"
            : locale === 'ru' ? "Протестируйте общение с клиентом"
            : "Test customer chat yourself"}
        </h3>

        <p style={{ fontSize: '14px', color: 'rgba(150,200,230,0.65)', lineHeight: 1.7, margin: 0 }}>
          {locale === 'uz' ? "O'ng tomondagi telefonda Sotuvchi AI qanday ishlashini amalda ko'ring. Turli biznes sohalarini tanlang yoki o'z savolingizni yozing!"
            : locale === 'ru' ? "Посмотрите, как Sotuvchi AI ведёт диалог на телефоне. Выберите бизнес-сферу или отправьте свой вопрос!"
            : "See how Sotuvchi AI handles sales dialogues. Select business type, tap suggestions, or type your own question!"}
        </p>

        {/* Business selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, color: 'rgba(100,160,200,0.6)', textTransform: 'uppercase', letterSpacing: '1px' }}>
            {locale === 'uz' ? 'Biznes turini tanlang:' : locale === 'ru' ? 'Выберите тип бизнеса:' : 'Select Business:'}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {[
              { id: 'fashion', label: locale === 'uz' ? '👗 Moda' : locale === 'ru' ? '👗 Мода' : '👗 Fashion' },
              { id: 'cosmetics', label: locale === 'uz' ? '💄 Kosmetika' : locale === 'ru' ? '💄 Косметика' : '💄 Cosmetics' },
              { id: 'electronics', label: locale === 'uz' ? '📱 Elektronika' : locale === 'ru' ? '📱 Электроника' : '📱 Electronics' },
            ].map(btn => (
              <button
                key={btn.id}
                onClick={() => setBusiness(btn.id as BusinessType)}
                style={{
                  padding: '8px 16px', borderRadius: '10px',
                  fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  background: business === btn.id
                    ? 'linear-gradient(135deg, #00c8ff22, #0055aa22)'
                    : 'rgba(0,20,50,0.5)',
                  border: business === btn.id
                    ? '1px solid rgba(0,200,255,0.4)'
                    : '1px solid rgba(0,200,255,0.1)',
                  color: business === btn.id ? '#00e5ff' : 'rgba(150,200,230,0.6)',
                  boxShadow: business === btn.id ? '0 0 20px rgba(0,200,255,0.15)' : 'none',
                  transform: business === btn.id ? 'scale(1.04)' : 'scale(1)',
                }}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Feature checkmarks */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px',
          paddingTop: '16px', borderTop: '1px solid rgba(0,200,255,0.08)',
        }}>
          {[
            locale === 'uz' ? '10+ tillarni qo\'llab-quvvatlaydi' : locale === 'ru' ? 'Поддержка 10+ языков' : 'Supports 10+ languages',
            locale === 'uz' ? "E'tirozlarni boshqarish" : locale === 'ru' ? 'Работа с возражениями' : 'Objection handling',
            locale === 'uz' ? '24/7 avtomatik javob' : locale === 'ru' ? 'Ответы 24/7' : '24/7 auto-response',
            locale === 'uz' ? "Buyurtma qabul qilish" : locale === 'ru' ? 'Приём заказов' : 'Order intake',
          ].map((feat, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'rgba(150,200,230,0.6)' }}>
              <Check size={14} color="#00c8ff" style={{ flexShrink: 0 }} />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Phone simulator side */}
      <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
        {/* Glow behind phone */}
        <div style={{
          position: 'absolute', width: '280px', height: '280px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,200,255,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)', pointerEvents: 'none',
        }} />

        {/* Phone shell */}
        <div
          style={{
            width: '320px',
            borderRadius: '38px',
            background: 'linear-gradient(145deg, #0d1a2a, #060d18)',
            border: '2px solid rgba(0,200,255,0.2)',
            boxShadow: '0 0 0 1px rgba(0,200,255,0.06), 0 30px 80px rgba(0,0,0,0.7), 0 0 40px rgba(0,200,255,0.08)',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {/* Dynamic Island */}
          <div style={{
            margin: '12px auto',
            width: '100px', height: '26px', borderRadius: '13px',
            background: '#000',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          }}>
            <div style={{ width: '7px', height: '7px', background: '#111', borderRadius: '50%' }} />
            <div style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#001a22', border: '1px solid rgba(0,200,255,0.2)' }} />
          </div>

          {/* Status bar */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '0 20px 10px', fontSize: '10px', fontWeight: 600,
            color: 'rgba(255,255,255,0.6)',
          }}>
            <span>9:41</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ color: '#00c8ff', fontSize: '9px', fontWeight: 700 }}>5G</span>
              <div style={{ width: '16px', height: '9px', border: '1px solid rgba(255,255,255,0.4)', borderRadius: '2px', padding: '1px', display: 'flex' }}>
                <div style={{ flex: 1, background: 'rgba(255,255,255,0.7)', borderRadius: '1px' }} />
              </div>
            </div>
          </div>

          {/* Chat header */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '10px 16px',
            background: 'rgba(0,20,45,0.9)', backdropFilter: 'blur(10px)',
            borderTop: '1px solid rgba(0,200,255,0.08)',
            borderBottom: '1px solid rgba(0,200,255,0.08)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '34px', height: '34px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #00c8ff, #0044aa)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 12px rgba(0,200,255,0.35)', flexShrink: 0,
              }}>
                <Bot size={17} color="white" />
              </div>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: 'white', lineHeight: 1.2 }}>Sotuvchi AI</div>
                <div style={{ fontSize: '9px', color: '#00e87a', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#00e87a' }} />
                  {locale === 'uz' ? 'Online' : locale === 'ru' ? 'Онлайн' : 'Online'}
                </div>
              </div>
            </div>
            <div style={{
              padding: '3px 8px', borderRadius: '6px',
              background: 'rgba(0,200,255,0.08)', border: '1px solid rgba(0,200,255,0.18)',
              fontSize: '8px', color: '#00c8ff', fontWeight: 700, textTransform: 'uppercase',
            }}>
              {business}
            </div>
          </div>

          {/* Messages area */}
          <div
            style={{
              height: '280px', overflowY: 'auto', padding: '12px',
              display: 'flex', flexDirection: 'column', gap: '10px',
              background: 'linear-gradient(180deg, rgba(0,8,20,0.6) 0%, rgba(0,5,15,0.9) 100%)',
              scrollbarWidth: 'none',
              position: 'relative',
            }}
          >
            <AnimatePresence initial={false}>
              {messages.map(msg => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  style={{
                    display: 'flex',
                    flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row',
                    gap: '6px', alignItems: 'flex-end',
                    maxWidth: '88%',
                    marginLeft: msg.sender === 'user' ? 'auto' : undefined,
                  }}
                >
                  <div style={{
                    width: '22px', height: '22px', borderRadius: '50%', flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: msg.sender === 'ai'
                      ? 'linear-gradient(135deg, rgba(0,200,255,0.15), rgba(0,60,120,0.5))'
                      : 'rgba(255,255,255,0.08)',
                    border: msg.sender === 'ai' ? '1px solid rgba(0,200,255,0.25)' : '1px solid rgba(255,255,255,0.12)',
                  }}>
                    {msg.sender === 'ai' ? <Bot size={11} color="#00c8ff" /> : <User size={11} color="rgba(255,255,255,0.6)" />}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{
                      padding: '8px 10px',
                      borderRadius: msg.sender === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                      background: msg.sender === 'user'
                        ? 'linear-gradient(135deg, #0088bb, #005588)'
                        : 'rgba(0,25,55,0.9)',
                      border: msg.sender === 'ai' ? '1px solid rgba(0,200,255,0.1)' : 'none',
                      fontSize: '10px', lineHeight: 1.5, color: 'rgba(255,255,255,0.88)',
                      boxShadow: msg.sender === 'user' ? '0 4px 16px rgba(0,100,200,0.2)' : '0 4px 20px rgba(0,0,0,0.4)',
                    }}>
                      <p style={{ margin: 0 }}>{msg.text}</p>
                      {msg.showCheckout && (
                        <div style={{
                          marginTop: '8px', paddingTop: '8px',
                          borderTop: '1px solid rgba(0,200,255,0.15)',
                          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        }}>
                          <span style={{ fontSize: '9px', color: '#00c8ff', fontWeight: 700 }}>
                            {business === 'fashion' ? (locale === 'uz' ? '450,000 UZS' : '$39') :
                             business === 'cosmetics' ? (locale === 'uz' ? '250,000 UZS' : '$22') :
                             (locale === 'uz' ? '2,900,000 UZS' : '$249')}
                          </span>
                          <button style={{
                            padding: '4px 8px', borderRadius: '6px',
                            background: 'linear-gradient(135deg, #00e87a, #00a855)',
                            border: 'none', fontSize: '9px', color: 'white', fontWeight: 700,
                            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '3px',
                          }}>
                            <ShoppingBag size={9} />
                            {locale === 'uz' ? 'Buyurtma' : locale === 'ru' ? 'Купить' : 'Order'}
                          </button>
                        </div>
                      )}
                    </div>
                    <span style={{
                      fontSize: '8px', color: 'rgba(100,150,200,0.5)',
                      textAlign: msg.sender === 'user' ? 'right' : 'left',
                    }}>
                      {msg.time}
                    </span>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  style={{ display: 'flex', gap: '6px', alignItems: 'flex-end' }}
                >
                  <div style={{
                    width: '22px', height: '22px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(0,200,255,0.15), rgba(0,60,120,0.5))',
                    border: '1px solid rgba(0,200,255,0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <Bot size={11} color="#00c8ff" />
                  </div>
                  <div style={{
                    padding: '10px 12px', borderRadius: '12px 12px 12px 2px',
                    background: 'rgba(0,25,55,0.9)', border: '1px solid rgba(0,200,255,0.1)',
                    display: 'flex', gap: '4px', alignItems: 'center',
                  }}>
                    <div className="typing-dot" style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#00c8ff' }} />
                    <div className="typing-dot" style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#00c8ff' }} />
                    <div className="typing-dot" style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#00c8ff' }} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={chatEndRef} />
          </div>

          {/* Quick questions */}
          <div style={{
            padding: '8px 12px',
            background: 'rgba(0,10,25,0.8)', borderTop: '1px solid rgba(0,200,255,0.08)',
          }}>
            <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', scrollbarWidth: 'none' }}>
              {starterQuestions[business][locale]?.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  disabled={isTyping || showSignupGate}
                  style={{
                    padding: '4px 10px', borderRadius: '999px', whiteSpace: 'nowrap',
                    fontSize: '9px', color: '#00c8ff', fontWeight: 600,
                    background: 'rgba(0,200,255,0.05)', border: '1px solid rgba(0,200,255,0.15)',
                    cursor: 'pointer', transition: 'all 0.2s ease', flexShrink: 0,
                    opacity: showSignupGate ? 0.4 : 1,
                  }}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div style={{
            padding: '10px 12px',
            background: 'rgba(0,8,20,0.95)', borderTop: '1px solid rgba(0,200,255,0.08)',
          }}>
            <form
              onSubmit={e => { e.preventDefault(); handleSendMessage(inputText); }}
              style={{ display: 'flex', gap: '6px', alignItems: 'center' }}
            >
              <input
                type="text"
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                disabled={showSignupGate}
                placeholder={showSignupGate ? (locale === 'uz' ? 'Demo tugadi...' : locale === 'ru' ? 'Демо завершено...' : 'Demo ended...') : (locale === 'uz' ? 'Savol yozing...' : locale === 'ru' ? 'Напишите вопрос...' : 'Ask something...')}
                style={{
                  flex: 1, background: 'rgba(0,30,60,0.8)',
                  border: '1px solid rgba(0,200,255,0.12)', borderRadius: '10px',
                  padding: '7px 10px', fontSize: '10px', color: 'white',
                  outline: 'none', fontFamily: 'inherit',
                  opacity: showSignupGate ? 0.5 : 1,
                }}
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isTyping || showSignupGate}
                style={{
                  width: '30px', height: '30px', borderRadius: '9px', flexShrink: 0,
                  background: 'linear-gradient(135deg, #00c8ff, #0055aa)',
                  border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  opacity: !inputText.trim() || isTyping || showSignupGate ? 0.35 : 1,
                  transition: 'opacity 0.2s',
                }}
              >
                <Send size={12} color="white" />
              </button>
            </form>
          </div>

          {/* Signup gate overlay */}
          <AnimatePresence>
            {showSignupGate && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                style={{
                  position: 'absolute', inset: 0,
                  background: 'rgba(0,5,20,0.92)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  padding: '28px 24px', textAlign: 'center', zIndex: 30,
                  borderRadius: '38px',
                }}
              >
                {/* Close/Reset */}
                <button
                  onClick={() => { setBusiness(business); }}
                  style={{
                    position: 'absolute', top: '16px', right: '16px',
                    width: '28px', height: '28px', borderRadius: '50%',
                    background: 'rgba(0,200,255,0.08)', border: '1px solid rgba(0,200,255,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', color: 'rgba(150,200,230,0.7)',
                  }}
                >
                  <X size={14} />
                </button>

                {/* Lock icon */}
                <div style={{
                  width: '56px', height: '56px', borderRadius: '50%', marginBottom: '16px',
                  background: 'linear-gradient(135deg, rgba(0,200,255,0.12), rgba(0,60,150,0.3))',
                  border: '1px solid rgba(0,200,255,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 0 30px rgba(0,200,255,0.2)',
                }}>
                  <Lock size={24} color="#00c8ff" />
                </div>

                <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'white', margin: '0 0 8px', lineHeight: 1.2 }}>
                  {gate.title}
                </h3>
                <p style={{ fontSize: '12px', color: 'rgba(150,200,230,0.65)', margin: '0 0 20px', lineHeight: 1.5 }}>
                  {gate.subtitle}
                </p>

                <button
                  style={{
                    padding: '12px 24px', borderRadius: '12px', width: '100%',
                    background: 'linear-gradient(135deg, #00c8ff, #0055cc)',
                    border: 'none', fontSize: '13px', fontWeight: 700, color: 'white',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                    boxShadow: '0 0 30px rgba(0,200,255,0.3)',
                    transition: 'opacity 0.2s ease',
                  }}
                  onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.opacity = '0.9'}
                  onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.opacity = '1'}
                >
                  <span>{gate.btn}</span>
                  <ArrowRight size={14} />
                </button>

                <p style={{ marginTop: '10px', fontSize: '10px', color: 'rgba(100,150,200,0.5)' }}>
                  {gate.hint}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .demo-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
