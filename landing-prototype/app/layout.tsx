import type { ReactNode } from "react";
import localFont from "next/font/local";
import { SiteChrome } from "../components/site-chrome/SiteChrome";
import "./globals.css";

const suisse = localFont({
  src: [
    { path: "./fonts/SuisseIntl-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/SuisseIntl-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/SuisseIntl-SemiBold.otf", weight: "600", style: "normal" },
  ],
  display: "swap",
  variable: "--font-suisse",
});

export const metadata = {
  title: "Конструктор карт 2ГИС для сайтов",
  description: "Карта с метками, линиями и областями для встраивания на сайт. Бесплатно и без программирования.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className={suisse.variable}>
      <body>
        <SiteChrome position="header" />
        {children}
        <SiteChrome position="footer" />
      </body>
    </html>
  );
}
