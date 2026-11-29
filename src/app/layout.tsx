import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider, noFlashThemeScript } from "@/components/theme/ThemeProvider";
import { headers } from "next/headers";
import { defaultLocale, isLocale } from "@/i18n/config";
import { I18nProvider } from "@/i18n/I18nProvider";
import ScrollMotion from "@/components/ui/ScrollMotion";

// NOTE: fonts are loaded via a <link> tag rather than next/font/google.
// next/font/google fetches font files at BUILD time, which fails in
// network-restricted environments (like this sandbox). A <link> tag fetches
// at runtime in the browser instead, so the build always succeeds and the
// fonts still load correctly once deployed (falls back to the system stack
// in globals.css if the request is ever blocked).

export const metadata: Metadata = {
  title: "PetSquare — Discover Better Deals. Find Trusted Pet Care.",
  description:
    "Compare offers from participating retailers and discover local pet care in Austria.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const requestedLocale = (await headers()).get("x-petsquare-locale") ?? defaultLocale;
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  return (
    <html lang={locale} className="h-full antialiased" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        {/* Sets data-theme before first paint if the user previously chose
            Midnight, so there's no flash of the default Daylight
            theme on load. Daylight needs no attribute. */}
        <script dangerouslySetInnerHTML={{ __html: noFlashThemeScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-paper">
        <ThemeProvider><I18nProvider locale={locale}>{children}</I18nProvider></ThemeProvider>
        <ScrollMotion />
      </body>
    </html>
  );
}
