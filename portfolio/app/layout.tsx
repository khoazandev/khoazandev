"use client";

import { useMemo, useCallback, useSyncExternalStore } from "react";
import { LocaleContext, getTranslator, type Locale } from "./i18n";
import ThemeProvider from "./components/ThemeProvider";
import "./globals.css";

const SITE_URL = "https://khoazandev.github.io/khoazandev/";
const OG_TITLE = "Lê Văn Khoa — Frontend Developer (React.js / Next.js) & Full-Stack Engineer";
const OG_DESC =
  "Software Engineering graduate (HUTECH) · 2 Internships · 10+ Production Websites · Lighthouse 88+ · Top 16 National Olympiad in Informatics.";
const OG_IMAGE = "https://khoazandev.github.io/khoazandev/og-image.png";

const subscribeLocale = (callback: () => void) => {
  window.addEventListener("storage", callback);
  window.addEventListener("localechange", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("localechange", callback);
  };
};

const getLocaleSnapshot = (): Locale => {
  const saved = localStorage.getItem("portfolio-locale");
  return saved === "vi" || saved === "en" ? saved : "en";
};

const getLocaleServerSnapshot = (): Locale => "en";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getLocaleServerSnapshot,
  );

  const setLocale = useCallback((next: Locale) => {
    localStorage.setItem("portfolio-locale", next);
    window.dispatchEvent(new Event("localechange"));
  }, []);

  const t = useMemo(() => getTranslator(locale), [locale]);

  const ctx = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t],
  );

  return (
    <html lang={locale} data-theme="dark" suppressHydrationWarning>
      <head>
        <title>Lê Văn Khoa — Frontend Developer (React.js / Next.js)</title>
        <meta name="description" content={OG_DESC} />
        <meta name="theme-color" content="#090a0f" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:title" content={OG_TITLE} />
        <meta property="og:description" content={OG_DESC} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={OG_TITLE} />
        <meta name="twitter:description" content={OG_DESC} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <link rel="icon" type="image/svg+xml" href="/khoazandev/favicon.svg" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.addEventListener("error",function(e){if(e&&((e.filename&&e.filename.indexOf("chrome-extension://")===0)||(e.error&&e.error.stack&&String(e.error.stack).indexOf("chrome-extension://")!==-1))&&String(e.message||"").indexOf("Cannot redefine property: ethereum")!==-1){e.preventDefault();e.stopImmediatePropagation();}},true);`,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <LocaleContext.Provider value={ctx}>
            {children}
          </LocaleContext.Provider>
        </ThemeProvider>
      </body>
    </html>
  );
}
