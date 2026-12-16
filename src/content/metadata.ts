import type { Metadata } from "next";
import { portfolioPaths, site } from "@/config/site";

export function portfolioMetadata(locale: "en" | "fa", work?: { label: string; intro: string }): Metadata {
  const paths = work ? portfolioPaths.work : portfolioPaths.home;
  const title = work ? `${work.label} | ${locale === "fa" ? "نسیم اکبری" : site.name}` : `${site.name} | ${site.professionalTitle}`;
  const homeDescription = locale === "fa"
    ? "نمونه‌کارهای نسیم اکبری در طراحی محصول، رابط و تجربه کاربری و ساخت وب‌سایت با کمک هوش مصنوعی، برای مشتریان ایرانی و بین‌المللی."
    : "Nasim Akbari — Product Designer & AI-Powered Web Creator. Explore collaborative UX/UI case studies, product design, and AI-assisted websites for Iranian and international clients.";
  const description = work?.intro ?? homeDescription;
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    applicationName: "Nasim Akbari Portfolio",
    authors: [{ name: site.name }],
    alternates: { canonical: paths[locale], languages: { en: paths.en, fa: paths.fa, "x-default": paths.en } },
    openGraph: { title, description, type: "website", locale: locale === "fa" ? "fa_IR" : "en_US", alternateLocale: locale === "fa" ? "en_US" : "fa_IR" },
    twitter: { card: "summary", title, description },
  };
}
