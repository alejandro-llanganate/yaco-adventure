import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_CONTENT } from '../content/defaults';
import {
  CONTENT_KEY,
  clearOverrides,
  deepMerge,
  getByPath,
  loadOverrides,
  saveOverrides,
  setByPath,
  setMany,
} from '../content/storage';
import { loginAdmin as authenticate, logoutAdmin as clearAdminSession, readSession } from '../auth/adminAuth';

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

  const [overrides, setOverrides] = useState(loadOverrides);
  const [adminSession, setAdminSession] = useState(readSession);

  const content = useMemo(() => deepMerge(DEFAULT_CONTENT, overrides), [overrides]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.lang = language;
    localStorage.setItem(STORAGE_THEME, theme);
    localStorage.setItem(STORAGE_LANG, language);
  }, [theme, language]);

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== CONTENT_KEY) return;
      setOverrides(event.newValue ? JSON.parse(event.newValue) : {});
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const persist = (next) => {
    saveOverrides(next);
    return next;
  };

  const updateContent = (path, value) => {
    setOverrides((prev) => persist(setByPath(prev, path, value)));
  };

  const updateContentMany = (entries) => {
    setOverrides((prev) => persist(setMany(prev, entries)));
  };

  const resetContent = () => {
    clearOverrides();
    setOverrides({});
  };

  const loginAdmin = (identity, password) => {
    const result = authenticate(identity, password);
    if (result.ok) setAdminSession(result.session);
    return result;
  };

  const logoutAdmin = () => {
    clearAdminSession();
    setAdminSession(null);
  };

  const t = (key) => getByPath(content.copy[language], key) ?? key;

  const tDetail = (serviceId, key) => content.details?.[language]?.[serviceId]?.[key] ?? key;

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
        content,
        site: content.site,
        updateContent,
        updateContentMany,
        resetContent,
        adminSession,
        loginAdmin,
        logoutAdmin,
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
