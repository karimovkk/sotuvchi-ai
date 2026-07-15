import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { useLanguage } from '../../../shared/i18n/LanguageContext';

/**
 * PhoneExperienceContext
 * ----------------------
 * Owns ALL state for the single, shared "SotuvchiAI" phone that lives in the
 * Hero and then flies down into the Demo section. Because there is exactly one
 * source of truth, the conversation the visitor starts in the Hero continues
 * seamlessly once the phone lands in the Demo.
 */

export type BusinessType = 'fashion' | 'cosmetics' | 'electronics';
export type Place = 'hero' | 'demo';

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
  showCheckout?: boolean;
}

/**
 * Design footprint of the phone (portrait). The phone is drawn in pure CSS so
 * the chat is a real child of the screen and can never spill outside it.
 * Anchors reserve this so the flight scale rests at 1 on desktop.
 */
export const PHONE_W = 320;
export const PHONE_H = 656;

const DEMO_LIMIT = 3;
const nowTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const rid = () => Math.random().toString(36).slice(2);

const STARTERS: Record<BusinessType, Record<string, string[]>> = {
  fashion: {
    uz: ['Kurtka bormi va narxi qancha?', 'Yetkazib berish shartlari qanday?', 'Qanday ranglari bor?'],
    ru: ['Есть ли куртка и какая цена?', 'Какие условия доставки?', 'Какие цвета в наличии?'],
    en: ['Do you have jackets and the price?', 'What are the shipping terms?', 'What colors are available?'],
  },
  cosmetics: {
    uz: ['Yuz kremi bormi?', 'Mahsulotlar originalmi?', 'Quruq teri uchun nima tavsiya qilasiz?'],
    ru: ['Есть ли крем для лица?', 'Продукция оригинальная?', 'Что посоветуете для сухой кожи?'],
    en: ['Do you have face cream?', 'Are your products authentic?', 'What do you suggest for dry skin?'],
  },
  electronics: {
    uz: ['Smartfon narxi va kafolat bormi?', "Muddatli to'lovga bo'ladimi?", 'Yetkazib berish necha kun?'],
    ru: ['Цена смартфона и есть гарантия?', 'Можно в рассрочку?', 'Сколько дней доставка?'],
    en: ['Smartphone price and warranty?', 'Is installment available?', 'How many days for delivery?'],
  },
};

const PRICE: Record<BusinessType, { uz: string; other: string }> = {
  fashion: { uz: '450,000 UZS', other: '$39' },
  cosmetics: { uz: '250,000 UZS', other: '$22' },
  electronics: { uz: '2,900,000 UZS', other: '$249' },
};

const GATE = {
  uz: { title: 'Demo versiya tugadi', subtitle: "To'liq imkoniyatlar uchun ro'yxatdan o'ting", btn: 'Bepul boshlash', hint: 'Karta talab qilinmaydi' },
  ru: { title: 'Демо завершено', subtitle: 'Зарегистрируйтесь для полного доступа', btn: 'Начать бесплатно', hint: 'Карта не нужна' },
  en: { title: 'Demo ended', subtitle: 'Sign up for full access to every feature', btn: 'Start for free', hint: 'No credit card required' },
};

function welcomeText(business: BusinessType, locale: string): string {
  if (locale === 'uz') {
    if (business === 'fashion') return "Assalomu alaykum! 👗 Moda do'konimizga xush kelibsiz. Men SotuvchiAI yordamchisiman.";
    if (business === 'cosmetics') return "Salom! 💄 Go'zallik brendimizga xush kelibsiz. Teringizga mos kosmetika tanlashda yordam beraman!";
    return "Xush kelibsiz! 📱 Elektronika do'konimizda barcha gadjetlar rasmiy kafolat bilan.";
  }
  if (locale === 'ru') {
    if (business === 'fashion') return 'Здравствуйте! 👗 Добро пожаловать! Я ваш ИИ-продавец одежды.';
    if (business === 'cosmetics') return 'Привет! 💄 Помогу подобрать лучший уход для вашей кожи.';
    return 'Добро пожаловать! 📱 Вся техника с официальной гарантией. Чем помочь?';
  }
  if (business === 'fashion') return "Hello! 👗 Welcome to our fashion store. I'm SotuvchiAI — how can I help?";
  if (business === 'cosmetics') return 'Welcome! 💄 Discover our premium cosmetics. Can I help you pick the right product?';
  return 'Hi there! 📱 Every device ships with an official warranty. What would you like to know?';
}

function smartReply(userText: string, biz: BusinessType, lang: string): { reply: string; checkout: boolean } {
  const text = userText.toLowerCase();
  if (lang === 'uz') {
    if (biz === 'fashion') {
      if (text.includes('kurtka') || text.includes('narx') || text.includes('qancha'))
        return { reply: "Ha, albatta! Premium qishki kurtkalarimiz 450,000 so'm. O'lchamlari S dan XXL gacha. Qora va jigarrang mavjud. Qaysi o'lchamni tanlaysiz?", checkout: false };
      if (text.includes('yetkaz') || text.includes('dostavka') || text.includes('shart'))
        return { reply: "Yetkazib berish 1 kunda. Toshkent bo'ylab bepul, viloyatlarga 25,000 so'm.", checkout: false };
      if (text.includes('rang') || text.includes('jigarrang') || text.includes('qora'))
        return { reply: "Klassik qora va jigarrang mavjud, ikkalasi ham suv o'tkazmaydi. Buyurtma qilaymizmi?", checkout: true };
    } else if (biz === 'cosmetics') {
      if (text.includes('krem') || text.includes('yuz'))
        return { reply: 'Ha, Koreyaning namlantiruvchi kremimiz bor! Gialuron kislotasiga boy, 24 soat oziqlantiradi. Narxi 180,000 so\'m.', checkout: false };
      if (text.includes('original') || text.includes('kafolat') || text.includes('sifat'))
        return { reply: "Barcha kosmetikamiz 100% original, Koreya va Yevropadan, sertifikatlangan!", checkout: false };
      if (text.includes('namla') || text.includes('tavsiya') || text.includes('quruq'))
        return { reply: "Quruq teri uchun krem + gidrofil moy to'plami. Aksiyada: 250,000 so'm. Buyurtma qilamizmi?", checkout: true };
    } else {
      if (text.includes('smartfon') || text.includes('narx') || text.includes('kafolat'))
        return { reply: "Smartfonlar 12 oy rasmiy kafolat bilan. Ommabop modelimiz 2,900,000 so'm — zaryadlovchi va g'ilof sovg'a!", checkout: false };
      if (text.includes('kredit') || text.includes('muddat') || text.includes("to'lov"))
        return { reply: "Boshlang'ich to'lovsiz 6 yoki 12 oyga muddatli to'lov bor. Pasport kifoya, 5 daqiqada tasdiq!", checkout: true };
      if (text.includes('kun') || text.includes('yetkaz') || text.includes('vaqt'))
        return { reply: 'Toshkent ichida 3 soatda, viloyatlarga 24-48 soatda yetkazamiz.', checkout: false };
    }
    return { reply: 'Savolingiz uchun rahmat! Mahsulot, narx yoki yetkazib berish bo\'yicha yana nima qiziq?', checkout: false };
  }
  if (lang === 'ru') {
    if (biz === 'fashion') {
      if (text.includes('куртк') || text.includes('цен') || text.includes('скольк'))
        return { reply: 'Да! Зимние куртки — 450,000 сум. Размеры S–XXL, чёрный и коричневый. Какой размер?', checkout: false };
      if (text.includes('доставк') || text.includes('услови'))
        return { reply: 'Доставка за 1 день. По Ташкенту бесплатно, в регионы — 25,000 сум.', checkout: false };
      if (text.includes('цвет') || text.includes('черн') || text.includes('корич'))
        return { reply: 'В наличии чёрный и коричневый, оба водоотталкивающие. Оформляем заказ?', checkout: true };
    } else if (biz === 'cosmetics') {
      if (text.includes('крем') || text.includes('лиц'))
        return { reply: 'Да, корейский увлажняющий крем в наличии! Гиалуроновая кислота, 24ч. Цена 180,000 сум.', checkout: false };
      if (text.includes('оригинал') || text.includes('гарант') || text.includes('качеств'))
        return { reply: 'Вся косметика 100% оригинал, напрямую из Кореи и Европы. Гарантия качества!', checkout: false };
      if (text.includes('увлажн') || text.includes('совет') || text.includes('сух'))
        return { reply: 'Для сухой кожи набор крем + гидрофильное масло. Акция 250,000 сум. Оформляем?', checkout: true };
    } else {
      if (text.includes('смартфон') || text.includes('цен') || text.includes('гарант'))
        return { reply: 'Смартфоны с гарантией 12 мес. Хит — 2,900,000 сум + зарядка и чехол в подарок!', checkout: false };
      if (text.includes('рассрочк') || text.includes('кредит') || text.includes('оплат'))
        return { reply: 'Рассрочка 6 или 12 месяцев без взноса. Нужен только паспорт, одобрение за 5 минут!', checkout: true };
      if (text.includes('доставк') || text.includes('дней') || text.includes('дн'))
        return { reply: 'По Ташкенту — за 3 часа, в регионы — 24-48 часов.', checkout: false };
    }
    return { reply: 'Спасибо за вопрос! Что ещё интересует о товарах, ценах или доставке?', checkout: false };
  }
  if (biz === 'fashion') {
    if (text.includes('jacket') || text.includes('price') || text.includes('how much'))
      return { reply: 'Yes! Our premium winter jackets are $39. Sizes S–XXL in black and brown. Which size?', checkout: false };
    if (text.includes('ship') || text.includes('deliver') || text.includes('terms'))
      return { reply: 'We deliver within 1 day. Capital city is FREE, regions just $3.', checkout: false };
    if (text.includes('color') || text.includes('black') || text.includes('brown'))
      return { reply: 'Classic black and noble brown, both waterproof. Would you like to order?', checkout: true };
  } else if (biz === 'cosmetics') {
    if (text.includes('cream') || text.includes('face'))
      return { reply: 'Yes! Korean moisturizing cream in stock — hyaluronic acid, 24h nourishment. $15.', checkout: false };
    if (text.includes('authentic') || text.includes('original') || text.includes('guarantee'))
      return { reply: '100% original cosmetics from Korea and Europe, fully certified!', checkout: false };
    if (text.includes('moistur') || text.includes('suggest') || text.includes('dry'))
      return { reply: 'For dry skin: moisturizer + hydrating cleanser bundle, $22. Shall we order?', checkout: true };
  } else {
    if (text.includes('phone') || text.includes('price') || text.includes('warranty'))
      return { reply: 'Smartphones with 12-month warranty. Best-seller $249 — free case and charger!', checkout: false };
    if (text.includes('installment') || text.includes('credit') || text.includes('pay'))
      return { reply: '6 or 12-month interest-free installment, no down payment. Approval in 5 minutes!', checkout: true };
    if (text.includes('days') || text.includes('delivery') || text.includes('time'))
      return { reply: '3-hour delivery in the capital, 24-48 hours to other regions.', checkout: false };
  }
  return { reply: 'Happy to help! Any more questions about products, pricing, or shipping?', checkout: false };
}

interface PhoneCtx {
  locale: string;
  desktop: boolean;
  business: BusinessType;
  setBusiness: (b: BusinessType) => void;
  messages: ChatMessage[];
  isTyping: boolean;
  inputText: string;
  setInputText: (s: string) => void;
  sendMessage: (text: string) => void;
  showSignupGate: boolean;
  closeGate: () => void;
  starters: string[];
  gate: { title: string; subtitle: string; btn: string; hint: string };
  priceLabel: string;
  registerAnchor: (place: Place, el: HTMLElement | null) => void;
  getAnchor: (place: Place) => HTMLElement | null;
}

const Ctx = createContext<PhoneCtx | null>(null);

export const usePhone = (): PhoneCtx => {
  const c = useContext(Ctx);
  if (!c) throw new Error('usePhone must be used within <PhoneExperienceProvider>');
  return c;
};

export const PhoneExperienceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { locale } = useLanguage();
  const desktop = typeof window !== 'undefined' && window.innerWidth >= 768;

  const [business, setBusinessState] = useState<BusinessType>('fashion');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputText, setInputText] = useState('');
  const [userCount, setUserCount] = useState(0);
  const [showSignupGate, setShowSignupGate] = useState(false);

  const anchors = useRef<{ hero: HTMLElement | null; demo: HTMLElement | null }>({ hero: null, demo: null });

  // (Re)seed the welcome message whenever business or language changes.
  useEffect(() => {
    setMessages([{ id: 'welcome', sender: 'ai', text: welcomeText(business, locale), time: nowTime() }]);
    setUserCount(0);
    setShowSignupGate(false);
  }, [business, locale]);

  const registerAnchor = useCallback((place: Place, el: HTMLElement | null) => {
    anchors.current[place] = el;
  }, []);
  const getAnchor = useCallback((place: Place) => anchors.current[place], []);

  const setBusiness = useCallback((b: BusinessType) => setBusinessState(b), []);
  const closeGate = useCallback(() => {
    setShowSignupGate(false);
    setUserCount(0);
    setMessages([{ id: 'welcome', sender: 'ai', text: welcomeText(business, locale), time: nowTime() }]);
  }, [business, locale]);

  const sendMessage = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;
    if (userCount >= DEMO_LIMIT) { setShowSignupGate(true); return; }

    // If we're still up in the Hero, glide the page (and the phone) down to the
    // Demo so the reply lands there. PhoneStage tracks scroll and follows.
    if (desktop) {
      const demo = document.getElementById('demo');
      if (demo && demo.getBoundingClientRect().top > window.innerHeight * 0.4) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        requestAnimationFrame(() => demo.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }));
      }
    }

    const userMsg: ChatMessage = { id: rid(), sender: 'user', text: trimmed, time: nowTime() };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);
    const nextCount = userCount + 1;
    setUserCount(nextCount);

    window.setTimeout(() => {
      const { reply, checkout } = smartReply(trimmed, business, locale);
      setIsTyping(false);
      setMessages((prev) => [...prev, { id: rid(), sender: 'ai', text: reply, time: nowTime(), showCheckout: checkout }]);
      if (nextCount >= DEMO_LIMIT) window.setTimeout(() => setShowSignupGate(true), 1600);
    }, 1300);
  }, [isTyping, userCount, business, locale, desktop]);

  const starters = STARTERS[business][locale] || STARTERS[business].en;
  const gate = GATE[locale as keyof typeof GATE] || GATE.en;
  const priceLabel = locale === 'uz' ? PRICE[business].uz : PRICE[business].other;

  const value: PhoneCtx = {
    locale, desktop, business, setBusiness,
    messages, isTyping, inputText, setInputText, sendMessage,
    showSignupGate, closeGate, starters, gate, priceLabel,
    registerAnchor, getAnchor,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};
