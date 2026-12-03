'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { BiText, Lang } from '@/lib/gameData';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (text: BiText) => string;
}

const STORAGE_KEY = 'qn_landing_lang';

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'vi',
  setLang: () => {},
  t: (text) => text.vi,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('vi');

  useEffect(() => {
    let resolved: Lang = 'vi';
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('lang') || '').toLowerCase();
      if (q === 'vi' || q === 'en') {
        resolved = q;
      } else {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'vi' || saved === 'en') {
          resolved = saved;
        } else if (typeof navigator !== 'undefined' && navigator.language) {
          resolved = navigator.language.toLowerCase().startsWith('vi') ? 'vi' : 'en';
        }
      }
    } catch {
      resolved = 'vi';
    }
    setLangState(resolved);
    document.documentElement.lang = resolved;
    document.documentElement.setAttribute('data-lang', resolved);
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next;
      document.documentElement.setAttribute('data-lang', next);
    }
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore private browsing storage error
    }
  };

  const t = (text: BiText) => (lang === 'en' ? text.en : text.vi);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
