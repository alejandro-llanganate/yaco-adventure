import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../i18n/translations';
import { serviceDetails } from '../i18n/serviceDetails';

const AppContext = createContext(null);

const STORAGE_LANG = 'yaco-lang';
const STORAGE_THEME = 'yaco-theme';

export function AppProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem(STORAGE_LANG);
    if (saved === 'es' || saved === 'en') return saved;
    const browser = navigator.language?.toLowerCase() || 'es';
    return browser.startsWith('es') ? 'es' : 'en';
  });

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.lang = language;
    localStorage.setItem(STORAGE_THEME, theme);
    localStorage.setItem(STORAGE_LANG, language);
  }, [theme, language]);

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[language];
    for (const k of keys) {
      value = value?.[k];
    }
    return value ?? key;
  };

  const tDetail = (serviceId, key) =>
    serviceDetails[language]?.[serviceId]?.[key] ?? key;

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const toggleLanguage = () => setLanguage((prev) => (prev === 'es' ? 'en' : 'es'));

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        setTheme,
        toggleTheme,
        toggleLanguage,
        t,
        tDetail,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
