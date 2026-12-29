import React, { createContext, useContext, useEffect, useState } from 'react';
import { CONTINENT_LABELS, getLocalizedCountryName, Lang, UI_TEXT } from './translations';

const LANG_STORAGE_KEY = 'geoatlas_lang_v1';

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  continentName: (deName: string) => string;
  countryName: (isoId: string, fallbackDe: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'de' || saved === 'ru' || saved === 'en') return saved;
    } catch {
      // ignore
    }
    return 'de';
  });

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key: string, vars?: Record<string, string | number>) => {
    let text = UI_TEXT[lang][key] ?? UI_TEXT.de[key] ?? key;
    if (vars) {
      Object.entries(vars).forEach(([k, v]) => {
        text = text.replace(`{${k}}`, String(v));
      });
    }
    return text;
  };

  const continentName = (deName: string) => CONTINENT_LABELS[lang][deName] ?? deName;
  const countryName = (isoId: string, fallbackDe: string) => getLocalizedCountryName(isoId, fallbackDe, lang);

  return (
    <LanguageContext.Provider value={{ lang, setLang: setLangState, t, continentName, countryName }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}
