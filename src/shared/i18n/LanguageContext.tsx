import React, { createContext, useContext, useState, useEffect } from 'react';
import uz from '../../messages/uz.json';
import ru from '../../messages/ru.json';
import en from '../../messages/en.json';

type Locale = 'uz' | 'ru' | 'en';

const translations: Record<Locale, any> = { uz, ru, en };

interface LanguageContextProps {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, variables?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const saved = localStorage.getItem('sotuvchi_locale');
    if (saved === 'uz' || saved === 'ru' || saved === 'en') {
      return saved as Locale;
    }
    return 'uz';
  });

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem('sotuvchi_locale', newLocale);
    document.documentElement.lang = newLocale;
  };

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Deep key resolver (e.g., "landing.hero.title_main")
  const t = (key: string, variables?: Record<string, string | number>): string => {
    const keys = key.split('.');
    let current: any = translations[locale];

    for (const k of keys) {
      if (current && typeof current === 'object' && k in current) {
        current = current[k];
      } else {
        // Fallback to English if not found
        let engFallback: any = translations['en'];
        for (const ek of keys) {
          if (engFallback && typeof engFallback === 'object' && ek in engFallback) {
            engFallback = engFallback[ek];
          } else {
            engFallback = null;
            break;
          }
        }
        if (typeof engFallback === 'string') {
          current = engFallback;
          break;
        }
        return key; // return key if not found at all
      }
    }

    if (typeof current !== 'string') {
      return key;
    }

    let result = current;
    if (variables) {
      Object.entries(variables).forEach(([name, value]) => {
        result = result.replace(new RegExp(`{${name}}`, 'g'), String(value));
      });
    }

    return result;
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
