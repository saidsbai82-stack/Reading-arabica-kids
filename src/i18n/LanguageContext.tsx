/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AppTranslations, LANGUAGE_OPTIONS, TRANSLATIONS, UiLanguage } from './translations';

const STORAGE_KEY = 'baraem_ui_lang_v1';

interface LanguageContextValue {
  lang: UiLanguage;
  setLang: (lang: UiLanguage) => void;
  dir: 'rtl' | 'ltr';
  isRtl: boolean;
  t: AppTranslations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function loadInitialLanguage(): UiLanguage {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en' || saved === 'es' || saved === 'fr') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'ar';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<UiLanguage>(() => loadInitialLanguage());

  const setLang = (next: UiLanguage) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  };

  const option = useMemo(
    () => LANGUAGE_OPTIONS.find((item) => item.code === lang) || LANGUAGE_OPTIONS[0],
    [lang]
  );

  const t = useMemo(() => TRANSLATIONS[lang], [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = option.dir;
    document.title = t.appTitle;
  }, [lang, option.dir, t.appTitle]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      dir: option.dir,
      isRtl: option.dir === 'rtl',
      t,
    }),
    [lang, option.dir, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
