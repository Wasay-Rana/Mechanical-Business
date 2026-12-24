import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Analytics } from "@vercel/analytics/next";
import { company } from "@/content/site";

const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: { default: `${company.name} | Mechanical engineering, design & fabrication`, template: `%s | ${company.name}` },
  description: "Axion Professional Solutions - mechanical & engineering company in Karachi: piping, fire-fighting, insulation, fabrication, plant repair and steel structures for Karachi, Korangi and Port Qasim.",
  openGraph: { type: "website", siteName: company.name },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = { "@context": "https://schema.org", "@type": "Organization", name: company.name, logo: company.siteUrl + "/images/logo-bridge.jpg", telephone: company.phone, address: { "@type": "PostalAddress", streetAddress: "H-54, Sector 6D, Korangi Industrial Area", addressLocality: "Karachi", addressCountry: "PK" }, url: company.siteUrl, areaServed: ["Karachi", "Korangi Industrial Area", "Port Qasim Industrial Area"], sameAs: [company.facebook, company.youtube], founder: { "@type": "Person", name: company.ceo.name } };
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable}`} suppressHydrationWarning>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-accent focus:p-3 focus:text-ink">Skip to content</a>
        <SmoothScroll />
        <ScrollProgress />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFab />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
