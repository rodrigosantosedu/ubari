import type { Metadata } from "next";
import localFont from "next/font/local";
import { Newsreader } from "next/font/google";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { site } from "@/content/site";
import { buildLocalBusinessSchema } from "@/lib/schema";
import "./globals.css";

/** Serifa de títulos — peso regular, no máximo 500 */
const serif = Newsreader({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  variable: "--font-serif",
  display: "swap",
});

/** Sans de corpo — Switzer (Fontshare, licença gratuita para uso comercial) */
const sans = localFont({
  src: [
    {
      path: "../fonts/Switzer-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/Switzer-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
  fallback: ["Inter", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: `${site.name} | Taquaral, Campinas`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.siteUrl,
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [
      {
        url: "/images/ubari/hero-fachada.jpg",
        width: 1054,
        height: 1400,
        alt: "Fachada do casarão da Ubari no Taquaral, Campinas",
      },
    ],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: site.siteUrl },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schema = buildLocalBusinessSchema();

  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
