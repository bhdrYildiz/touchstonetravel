import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Manrope, Urbanist } from "next/font/google";
import { brandUrl } from "@/data/brand";
import { isLocale, supportedLocales } from "@/i18n/locales";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(brandUrl),
};

const urbanist = Urbanist({
  variable: "--font-site",
  subsets: ["latin", "latin-ext"],
});

const manrope = Manrope({
  variable: "--font-site",
  subsets: ["cyrillic", "latin"],
  preload: false,
});


export function generateStaticParams() {
  return supportedLocales.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const font = lang === "ru" ? manrope : urbanist;

  return (
    <html lang={lang} data-scroll-behavior="smooth" className={`${font.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
