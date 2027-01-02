import type { ReactNode } from "react";
import { Inter, Noto_Sans_Ethiopic, Syne } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { ThemeBootstrapScript } from "@/components/theme-bootstrap-script";
import { routing } from "@/i18n/routing";
import { isLocale } from "@/i18n/locales";
import "../globals.css";

// Keep the responsive workspace breakpoints tied to the actual device width.
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const syne = Syne({
  weight: "variable",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-syne",
});
const inter = Inter({
  weight: "variable",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});
const notoSansEthiopic = Noto_Sans_Ethiopic({
  weight: "variable",
  subsets: ["ethiopic"],
  display: "swap",
  variable: "--font-noto-sans-ethiopic",
});

export function generateStaticParams() {
  return routing.locales.map((lang) => ({ lang }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      className={`${syne.variable} ${inter.variable} ${notoSansEthiopic.variable}`}
      suppressHydrationWarning
    >
      <head />
      <body>
        <ThemeBootstrapScript />
        <NextIntlClientProvider>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
