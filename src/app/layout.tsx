import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { seo, site } from "@/data/site";
import "./globals.css";

const inter = localFont({ src: "./fonts/Inter.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });
const space = localFont({ src: "./fonts/SpaceGrotesk.woff2", weight: "300 700", variable: "--font-space", display: "swap" });
const jet = localFont({ src: "./fonts/JetBrainsMono.woff2", weight: "100 800", variable: "--font-jet", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: seo.title,
  description: seo.description,
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.name} — ${site.role} for Social Apps`,
    description: "Dating, live streaming, fitness & betting apps — from first screen to App Store, with AI in production.",
    images: ["/og.png"],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a0a0a" };

// Runs before first paint: enables JS-only initial states, skips the intro on return visits.
const preload = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('kuna-seen'))d.classList.add('seen')}catch(e){}if(matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('no-motion')})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${space.variable} ${jet.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preload }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
