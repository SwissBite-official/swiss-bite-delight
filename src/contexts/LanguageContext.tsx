import React, { createContext, useContext, useState } from 'react';
import { translations } from '../i18n/translations';

type Language = 'cs' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>('cs');

  const t = (path: string) => {
    const keys = path.split('.');
    let current: unknown = translations[language];

    for (const key of keys) {
      if (typeof current !== 'object' || current === null || !(key in current)) {
        console.warn(`Translation missing for key: ${path}`);
        return path;
      }
      current = (current as Record<string, unknown>)[key];
    }

    if (typeof current !== 'string') {
      console.warn(`Translation key is not a string: ${path}`);
      return path;
    }
    return current;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};