import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { Manrope } from "next/font/google";
import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/motion/PageTransition";
import VRComingSoonModal from "@/components/ui/VRComingSoonModal";
import { company, siteUrl, description } from "@/lib/site";
import "./globals.css";
import "./motion.css";
const body = Manrope({
  variable: "--font-body-face",
  subsets: ["latin"],
  display: "swap",
});
export const viewport: Viewport = { themeColor: "#faf9f6" };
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
    ...(siteUrl ? { "@id": siteUrl + "/#business", hasMap: company.map } : {}),
    name: company.name,
    description,
    telephone: company.phone,
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "696/2 Kegalle Road",
      postalCode: "71100",
      addressLocality: "Rambukkana",
      addressRegion: "Sabaragamuwa Province",
      addressCountry: "LK",
    },
    areaServed: ["Rambukkana", "Kegalle"],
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
    <html lang="en" className={body.variable}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="brand-intro" aria-hidden="true">
          <div>
            <Image
              src="/Image/Logo/nm-logo-web.png"
              width={420}
              height={269}
              alt=""
              loading="eager"
              unoptimized
            />
          </div>
        </div>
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
