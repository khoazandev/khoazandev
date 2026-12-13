"use client";

import { useMemo, useCallback, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { LocaleContext, getTranslator, type Locale } from "../i18n";

const LOCALE_STORAGE_KEY = "portfolio-locale";

const subscribeLocale = (callback: () => void) => {
  window.addEventListener("storage", callback);
  window.addEventListener("localechange", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("localechange", callback);
  };
};

let memoryLocale: Locale = "en";

const getLocaleSnapshot = (): Locale => {
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === "vi" || saved === "en") {
      memoryLocale = saved;
      return saved;
    }
  } catch {
    // Storage may be blocked in private browsing or sandboxed webviews.
  }
  return memoryLocale;
};

const getLocaleServerSnapshot = (): Locale => "en";

export default function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getLocaleServerSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    memoryLocale = next;
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Fall back to in-memory locale when storage is unavailable.
    }
    window.dispatchEvent(new Event("localechange"));
  }, []);

  const t = useMemo(() => getTranslator(locale), [locale]);

  const ctx = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t],
  );

  return <LocaleContext.Provider value={ctx}>{children}</LocaleContext.Provider>;
}
