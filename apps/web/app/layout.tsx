import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { businessConfig } from "@/config/business";
import { Providers } from "./providers";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(businessConfig.siteUrl),
  title: {
    default: `${businessConfig.name} | Premium Travel & Corporate Transportation`,
    template: `%s | ${businessConfig.name}`,
  },
  description:
    "Comfortable, reliable and professionally coordinated local travel, outstation journeys, airport transfers, group travel and corporate transportation.",
  openGraph: {
    type: "website",
    siteName: businessConfig.name,
    title: `${businessConfig.name} | Every Journey. An Extraordinary Experience.`,
    description:
      "Tailored passenger and corporate transportation solutions designed around comfort, reliability and effortless enquiries.",
  },
  robots:
    process.env.NODE_ENV === "production" && !businessConfig.demoMode
      ? { index: true, follow: true }
      : { index: false, follow: false },
  other: {
    "color-scheme": "light only",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: businessConfig.name,
    telephone: businessConfig.phone,
    email: businessConfig.email,
    address: businessConfig.address,
    taxID: businessConfig.gstin,
    founder: businessConfig.leadership.map(({name})=>({"@type":"Person", name})),
    url: businessConfig.siteUrl,
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${manrope.variable}`}
      style={{ colorScheme: "light" }}
    >
      {/* Extensions such as Grammarly add attributes to body before hydration. */}
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#F8F7F4] text-[#172B36] antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
