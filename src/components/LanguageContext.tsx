'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { isValidLang, type Lang, type LocalizedText, localePath, type PageKind } from '@/lib/i18n';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'vi',
  setLang: () => {},
  t: (text) => text.vi,
});

function parsePath(pathname: string): { routeLang: Lang; page: PageKind } {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const parts = clean.split('/').filter(Boolean);

  let routeLang: Lang = 'vi';
  let rest = parts;
  if (parts.length > 0 && isValidLang(parts[0]) && parts[0] !== 'vi') {
    routeLang = parts[0];
    rest = parts.slice(1);
  }

  const head = rest[0] || '';
  const page: PageKind =
    head === 'privacy' || head === 'terms' || head === 'support' ? head : 'home';

  return { routeLang, page };
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const { routeLang, page } = parsePath(pathname);
  const [lang, setLangState] = useState<Lang>(routeLang);

  useEffect(() => {
    setLangState(routeLang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = routeLang;
      document.documentElement.setAttribute('data-lang', routeLang);
    }

    // Support legacy ?lang=en|ko|th|tl query links by redirecting cleanly
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('lang') || '').toLowerCase();
      if (isValidLang(q) && q !== routeLang) {
        router.replace(localePath(q, page));
      }
    } catch {
      // ignore
    }
  }, [routeLang, page, router]);

  const setLang = (next: Lang) => {
    setLangState(next);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next;
      document.documentElement.setAttribute('data-lang', next);
    }
    const target = localePath(next, page);
    if (next !== routeLang) {
      router.push(target);
    }
  };

  const t = (text: LocalizedText) => text[lang] || text.en || text.vi;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
