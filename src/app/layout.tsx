import type { Metadata, Viewport } from "next";
import { Manrope, Libre_Baskerville } from "next/font/google";
import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/motion/PageTransition";
import VRComingSoonModal from "@/components/ui/VRComingSoonModal";
import { company, siteUrl, description } from "@/lib/site";
import "./globals.css";
const display = Libre_Baskerville({
  weight: "700",
  style: ["normal", "italic"],
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});
const body = Manrope({
  variable: "--font-body-face",
  subsets: ["latin"],
  display: "swap",
});
export const viewport: Viewport = { themeColor: "#ffffff" };
export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: company.name, template: "%s | N&M Engineering" },
  description,
  applicationName: company.shortName,
  robots: siteUrl
    ? { index: true, follow: true }
    : { index: false, follow: false },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.name,
    description,
    telephone: company.phone,
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "696/2 Kegalle Road",
      postalCode: "71100",
      addressLocality: "Rambukkana",
      addressRegion: "Kegalle",
      addressCountry: "LK",
    },
    areaServed: [{ "@type": "Place", name: "Kegalle and nearby areas" }],
    sameAs: [company.facebook, company.instagram],
    ...(siteUrl
      ? {
          url: siteUrl,
          logo: siteUrl + "/Image/Logo/nm-logo-web.png",
          image: siteUrl + "/Image/Concepts/social-villa.jpg",
        }
      : {}),
  };
  return (
    <html lang="en" className={body.variable + " " + display.variable}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <PageTransition />
        {children}
        <Footer />
        <VRComingSoonModal />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
