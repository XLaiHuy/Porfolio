import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { UI_STRINGS } from '../data/portfolioData';

const PreferencesContext = createContext(null);

export function PreferencesProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem('pch-lang');
      return saved === 'vi' || saved === 'en' ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem('pch-theme');
      return saved === 'dark' || saved === 'light' ? saved : 'light';
    } catch {
      return 'light';
    }
  });

  const setLang = useCallback((next) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem('pch-lang', next);
    } catch {
      // Ignore storage failures in private browsing
    }
  }, []);

  const setTheme = useCallback((next) => {
    setThemeState(next);
    document.documentElement.setAttribute('data-theme', next);
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = next;
    try {
      localStorage.setItem('pch-theme', next);
    } catch {
      // Ignore storage failures
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.lang = lang;
  }, [theme, lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      theme,
      setTheme,
      toggleTheme,
      t: UI_STRINGS[lang],
    }),
    [lang, setLang, theme, setTheme, toggleTheme]
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences must be used inside PreferencesProvider');
  return ctx;
}
