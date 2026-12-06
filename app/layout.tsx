import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL, SITE_NAME, pageMeta, withBase } from "@/lib/meta";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  icons: {
    icon: [
      { url: withBase("/favicon/favicon-32.svg"), type: "image/svg+xml" },
      { url: withBase("/favicon/favicon-32-dark.svg"), type: "image/svg+xml", media: "(prefers-color-scheme: dark)" },
    ],
    apple: [{ url: withBase("/favicon/favicon-192.svg"), type: "image/svg+xml" }],
  },
  ...pageMeta({
    description:
      "Cadence is a twenty-five-question reflective sitting for working adults. No score, no type: your own choices handed back with a quiet observation beside each.",
    path: "/",
  }),
  title: { default: "Cadence — A reflective instrument for working life", template: "%s — Cadence" },
};

export const viewport: Viewport = { themeColor: "#F8F6F1", colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=JetBrains+Mono:wght@400&display=swap"
        />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
