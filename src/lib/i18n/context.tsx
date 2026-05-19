"use client";

import { createContext, useContext } from "react";
import type { SupportedLocale } from "./types";

const I18nContext = createContext<{ t: unknown; locale: SupportedLocale }>({
  t: {},
  locale: "es",
});

export function I18nProvider({
  children,
  defaultLocale,
  translations,
}: {
  children: React.ReactNode;
  defaultLocale: SupportedLocale;
  translations: Record<string, unknown>;
}) {
  const t = translations[defaultLocale] ?? {};
  return (
    <I18nContext.Provider value={{ t, locale: defaultLocale }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n<T>(): { t: T; locale: SupportedLocale } {
  const ctx = useContext(I18nContext);
  return ctx as { t: T; locale: SupportedLocale };
}
