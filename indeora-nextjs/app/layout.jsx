
import Script from "next/script";
import "../styles/globals.css";
import { siteUrl } from "../content/metadata.js";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Destinations en Inde — Rajasthan, Kerala, Ladakh et Gange | Indeora Voyages",
  description:
    "Explorez les régions de l’Inde avec Indeora : Rajasthan, Kerala, Tamil Nadu, Ladakh et Gange. Voyages privés sur mesure pour voyageurs francophones.",
  icons: {
    icon: "/indeora-logo-lossless.webp",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />

        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>

      <body
        id="page-top"
        className="general-page min-h-screen bg-indeora-white text-indeora-body"
        suppressHydrationWarning
      >
        {children}

        <Script
          src="/india-map.js"
          strategy="afterInteractive"
        />

        <Script
          src="/pages.js"
          strategy="afterInteractive"
        />

        <Script
          src="/indeora-chat.js"
          strategy="afterInteractive"
        />

        <Script
          src="/cookie-preferences.js"
          strategy="afterInteractive"
        />

        <Script
          src="/page-transition.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
