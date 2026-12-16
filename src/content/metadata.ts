import type { Metadata } from "next";
import { site } from "@/config/site";
import { en } from "./en";
import { fa } from "./fa";

export function portfolioMetadata(locale: "en" | "fa"): Metadata {
  const copy = locale === "fa" ? fa : en;
  const title = `${copy.name} | ${copy.hero.professionalTitle}`;
  const description = locale === "fa"
    ? "نمونه‌کارهای نسیم اکبری در طراحی محصول، بازطراحی رابط و تجربهٔ کاربری و ساخت وب‌سایت و وب‌اپلیکیشن."
    : "Nasim Akbari’s portfolio of product design, UI/UX redesign, and website and web app development.";
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    applicationName: "Nasim Akbari Portfolio",
    authors: [{ name: site.name }],
    alternates: { canonical: locale === "fa" ? "/fa" : "/", languages: { en: "/", fa: "/fa", "x-default": "/" } },
    openGraph: { title, description, type: "website", locale: locale === "fa" ? "fa_IR" : "en_US", alternateLocale: locale === "fa" ? "en_US" : "fa_IR" },
    twitter: { card: "summary", title, description },
  };
}
