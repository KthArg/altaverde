import type { SupportedLocale } from "@/lib/i18n";
import { I18nProvider } from "@/lib/i18n";
import { headers } from "next/headers";
import { dmSans, playfair } from "@/config/fonts";
import { generateSiteMetadata } from "@/config/metadata";
import { translations, defaultLocale } from "@/locales";
import { SiteIntro } from "@/components/SiteIntro";
import "./globals.css";

export const generateMetadata = generateSiteMetadata;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  const locale = (headersList.get("x-locale") ?? defaultLocale) as SupportedLocale;
  const content = translations[locale] ?? translations[defaultLocale];

  return (
    <html lang={locale} className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-screen antialiased">
        <div className="grain-overlay" aria-hidden="true" />
        <SiteIntro />
        <I18nProvider defaultLocale={locale} translations={{ [locale]: content }}>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
