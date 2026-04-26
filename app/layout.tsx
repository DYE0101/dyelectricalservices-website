import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCallButton from "@/components/ui/StickyCallButton";
import AnalyticsProvider from "@/components/AnalyticsProvider";

const GA_ID = "G-Z1XX99BHMX";

export const metadata: Metadata = {
  metadataBase: new URL("https://dyelectricalservices.com.au"),
  title: {
    default: "DY Electrical Services | Licensed Electrician Brisbane & Gold Coast",
    template: "%s | DY Electrical Services",
  },
  description:
    "Licensed electrician serving Brisbane & Gold Coast. Residential, commercial, industrial & 24/7 emergency electrical services. Call 0477 766 678.",
  keywords:
    "electrician Brisbane, emergency electrician Gold Coast, residential electrician, commercial electrician Queensland, 24/7 electrical services",
  openGraph: {
    title: "DY Electrical Services | Licensed Electrician Brisbane & Gold Coast",
    description:
      "Licensed electrician serving Brisbane & Gold Coast. Residential, commercial, industrial & 24/7 emergency electrical services.",
    type: "website",
    locale: "en_AU",
    url: "https://dyelectricalservices.com.au",
    siteName: "DY Electrical Services",
    images: [
      {
        url: "/images/kitchen-modern.jpg",
        width: 1200,
        height: 630,
        alt: "DY Electrical Services - Premium Electrician Brisbane & Gold Coast",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DY Electrical Services | Licensed Electrician Brisbane & Gold Coast",
    description:
      "Licensed electrician serving Brisbane & Gold Coast. Residential, commercial, industrial & 24/7 emergency electrical services.",
    images: ["/images/kitchen-modern.jpg"],
  },
  alternates: {
    canonical: "https://dyelectricalservices.com.au",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ElectricalContractor",
  name: "DY Electrical Services",
  description:
    "Licensed electrician serving Brisbane & Gold Coast. Residential, commercial, industrial & 24/7 emergency electrical services.",
  url: "https://dyelectricalservices.com.au",
  telephone: "+61477766678",
  email: "admin@dyelectricalservices.com.au",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bahrs Scrub",
    addressRegion: "QLD",
    addressCountry: "AU",
  },
  areaServed: [
    { "@type": "City", name: "Brisbane" },
    { "@type": "City", name: "Gold Coast" },
  ],
  sameAs: ["https://www.facebook.com/dyelectricalservices/"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "17:00",
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+61477766678",
    contactType: "customer service",
    availableLanguage: "English",
    contactOption: "TollFree",
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday", "Tuesday", "Wednesday", "Thursday",
        "Friday", "Saturday", "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU">
      <body className="min-h-screen flex flex-col antialiased bg-off-white text-text-dark">
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <AnalyticsProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <StickyCallButton />
        </AnalyticsProvider>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}', { send_page_view: true });
          `}
        </Script>
      </body>
    </html>
  );
}
