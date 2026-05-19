import type { SupportedLocale } from "@/lib/i18n";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { translations, defaultLocale } from "@/locales";

export async function generateSiteMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const locale = (headersList.get("x-locale") ?? defaultLocale) as SupportedLocale;
  const content = translations[locale] ?? translations[defaultLocale];
  const layout = content.COMMON.LAYOUT;

  return {
    title: layout.META_TITLE,
    description: layout.META_DESCRIPTION,
    openGraph: {
      title: layout.HOTEL_NAME,
      description: layout.META_OG_DESCRIPTION,
      type: "website",
    },
  };
}
