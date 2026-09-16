import type { Metadata } from "next";
import { Heebo } from "next/font/google";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { store } from "@/data/store";
import { CartProvider } from "@/lib/cart";

import "./globals.css";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(store.url),
  title: {
    default: `${store.name} · שעונים לגבר ולאישה`,
    template: `%s · ${store.name}`,
  },
  description:
    "חנות שעונים אונליין: שעונים קלאסיים, מינימליסטיים, צלילה וכרונוגרף. משלוח לכל הארץ, 14 ימי החזרה ואחריות 24 חודשים.",
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: store.name,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body className={`${heebo.variable} antialiased`}>
        <CartProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:right-2 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
          >
            דילוג לתוכן המרכזי
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
