import type { ReactNode } from "react";
import { Inter, Noto_Sans_Ethiopic, Syne } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { themeBootstrapScript } from "@/lib/theme";
import { routing } from "@/i18n/routing";
import "../globals.css";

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

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <html
      lang={locale}
      className={`${syne.variable} ${inter.variable} ${notoSansEthiopic.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
      </head>
      <body>
        <NextIntlClientProvider>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
