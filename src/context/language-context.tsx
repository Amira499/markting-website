
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'ar' | 'en';

interface TranslationMap {
  [key: string]: string;
}

const translations: Record<Language, TranslationMap> = {
  en: {
    title: 'MarketMuse',
    dashboard: 'Dashboard',
    expertise: 'Expertise Domains',
    welcome: "Welcome to MarketMuse! I'm your specialized marketing expert assistant. I can help you with digital strategy, SEO, social media, content, and more to drive real results.\n\nHow can I help you market better today?",
    inputPlaceholder: "Ask about SEO, social media, ads, strategy...",
    seoTitle: "SEO Strategy",
    seoDesc: "Optimize organic reach",
    launchTitle: "Product Launch",
    launchDesc: "Multi-channel campaigns",
    poweredBy: "AI-Powered Marketing Specialist • Multilingual Support",
    offTopic: "أنا متخصص في التسويق فقط ✦ يسعدني مساعدتك في أي سؤال تسويقي!",
    error: "I apologize, but I encountered an error processing your marketing query. Please try again or rephrase your question."
  },
  ar: {
    title: 'MarketMuse',
    dashboard: 'لوحة التحكم',
    expertise: 'مجالات الخبرة',
    welcome: "مرحباً بك في MarketMuse! أنا مساعدك الخبير المتخصص في التسويق. يمكنني مساعدتك في الاستراتيجية الرقمية، وتحسين محركات البحث، ووسائل التواصل الاجتماعي، والمحتوى، وأكثر لتحقيق نتائج حقيقية.\n\nكيف يمكنني مساعدتك في التسويق بشكل أفضل اليوم؟",
    inputPlaceholder: "اسأل عن تحسين محركات البحث، وسائل التواصل، الإعلانات، الاستراتيجية...",
    seoTitle: "استراتيجية SEO",
    seoDesc: "تحسين الوصول العضوي",
    launchTitle: "إطلاق منتج",
    launchDesc: "حملات متعددة القنوات",
    poweredBy: "متخصص تسويق مدعوم بالذكاء الاصطناعي • دعم لغات متعددة",
    offTopic: "أنا متخصص في التسويق فقط ✦ يسعدني مساعدتك في أي سؤال تسويقي!",
    error: "أعتذر، واجهت خطأ أثناء معالجة طلبك التسويقي. يرجى المحاولة مرة أخرى."
  }
};

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang) {
      setLanguage(savedLang);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('language', language);
      document.documentElement.lang = language;
      document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    }
  }, [language, isLoaded]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
