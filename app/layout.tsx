import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { THEME_SCRIPT } from "./theme";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL("https://www.hansrodtechnologies.com"),

  // Homepage canonical. Pages that set their own (South Africa, United Kingdom) override this.
  alternates: { canonical: "/" },

  verification: {
    google: "gr0gPAB2UuJ9YMdWXa7aBYQPDBv0LsPe_XmhOTTgy1A",
  },

  title: {
    default: "Hansrod Technologies | Web & Software Development South Africa & United Kingdom",
    template: "%s | Hansrod Technologies",
  },

  description:
    "Professional website development, e-commerce solutions, custom software and AI automation for businesses in South Africa, the United Kingdom and worldwide. Beyond Ideas.",

  keywords: [
    "Hansrod Technologies",
    "web development South Africa",
    "web development United Kingdom",
    "website design South Africa",
    "website design United Kingdom",
    "software development company",
    "e-commerce development",
    "Shopify development",
    "AI automation",
    "custom software development",
  ],

  openGraph: {
    title: "Hansrod Technologies | Beyond Ideas.",
    description:
      "Websites, e-commerce, custom software and AI solutions for businesses in South Africa, the United Kingdom and worldwide.",
    url: "https://www.hansrodtechnologies.com",
    siteName: "Hansrod Technologies",
    locale: "en_ZA",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Hansrod Technologies",
  url: "https://www.hansrodtechnologies.com",
  logo: "https://www.hansrodtechnologies.com/logo-new.png",
  description:
    "Hansrod Technologies is a South African software agency serving clients worldwide, specialising in websites, e-commerce, custom software and AI solutions.",
  email: "info@hansrodtechnologies.com",
  sameAs: [
  "https://www.instagram.com/hansrodtechnologies/",
],
  areaServed: "Worldwide",
  address: {
    "@type": "PostalAddress",
    addressCountry: "ZA",
  },
  knowsAbout: [
    "Web Development",
    "E-commerce Development",
    "Custom Software",
    "Artificial Intelligence",
    "Business Automation",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      // The inline theme script changes data-theme before React hydrates.
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-pt-28 scroll-smooth antialiased motion-reduce:scroll-auto`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(structuredData),
    }}
  />
  {children}
</body>
    </html>
  );
}
