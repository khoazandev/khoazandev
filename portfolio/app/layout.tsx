"use client";

import { useState, useMemo } from "react";
import { LocaleContext, getTranslator, type Locale } from "./i18n";
import ThemeProvider from "./components/ThemeProvider";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [locale, setLocale] = useState<Locale>("en");
  const t = useMemo(() => getTranslator(locale), [locale]);

  const ctx = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, t],
  );

  return (
    <html lang={locale} data-theme="dark" suppressHydrationWarning>
      <head>
        <title>Lê Văn Khoa — Frontend Developer (React.js / Next.js)</title>
        <meta
          name="description"
          content="Portfolio of Lê Văn Khoa — Software Engineer specializing in Frontend Development (React.js, Next.js, TypeScript)."
        />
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
