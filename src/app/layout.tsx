import type { Metadata } from "next";
import localFont from "next/font/local";
import { Suspense, type ReactNode } from "react";
import { UtmCapture } from "@/components/UtmCapture";
import { EnquiryProvider } from "@/components/forms/EnquiryProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SITE_META } from "@/data/site";
import "./globals.css";

const manrope = localFont({
  src: [
    {
      path: "../fonts/manrope-400.woff",
      weight: "400 600",
      style: "normal",
    },
    {
      path: "../fonts/manrope-700.woff",
      weight: "700 900",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: SITE_META.defaultTitle,
    template: "%s | HEAL 4D",
  },
  description: SITE_META.defaultDescription,
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: "/brand/favicon.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE_META.brandName,
    title: SITE_META.defaultTitle,
    description: SITE_META.defaultDescription,
  },
  twitter: {
    card: "summary",
    title: SITE_META.defaultTitle,
    description: SITE_META.defaultDescription,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>
        <noscript>
          <style>{`.video-control{display:none}`}</style>
        </noscript>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <EnquiryProvider>
          <Suspense fallback={null}>
            <UtmCapture />
          </Suspense>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </EnquiryProvider>
      </body>
    </html>
  );
}
