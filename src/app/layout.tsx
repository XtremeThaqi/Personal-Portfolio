import type { Metadata } from "next";
import { Inter } from "next/font/google";
import MotionProvider from "./components/MotionProvider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// Used to build absolute URLs for og:image etc. Order: an explicit override,
// then Netlify's build-time URL (the site's main address), then the production
// domain. There is deliberately no localhost fallback.
const PRODUCTION_URL = "https://erblinthaqi.netlify.app";
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || PRODUCTION_URL;

const title = "Erblin Thaqi";
const socialTitle = "Erblin Thaqi — Full-Stack Developer";
const description =
  "Erblin Thaqi is a full-stack developer from Kosovo building fast, modern web applications with React, Next.js and Laravel — from pixel-perfect interfaces to solid backends.";

const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Erblin Thaqi — Full-Stack Developer. Web apps for restaurants and small businesses.",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: title,
    title: socialTitle,
    description,
    locale: "en_US",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description,
    images: [ogImage],
  },
};

// Without JavaScript, scroll-reveal animations never run and their elements would stay
// hidden (framer-motion server-renders them with opacity:0). This makes them visible.
const noScriptStyles =
  '[style*="opacity:0"]{opacity:1!important;transform:none!important}';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <noscript>
          <style>{noScriptStyles}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
