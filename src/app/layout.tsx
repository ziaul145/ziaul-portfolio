import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import { Atmosphere } from "@/components/layout/Atmosphere";
import { BackToTop } from "@/components/layout/BackToTop";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { skillGroups, siteConfig, socialLinks } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap",
});

const pageTitle = "DevZiaul — Frontend Developer | MD Ziaul Ansari";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: pageTitle,
    template: "%s | DevZiaul",
  },
  description: siteConfig.description,
  applicationName: "DevZiaul Portfolio",
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "DevZiaul",
    "MD Ziaul Ansari",
    "Md Ziaul Haque Ansari",
    "Frontend Developer",
    "React Developer",
    "Vue.js Developer",
    "Web Developer Nepal",
    "Portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: siteConfig.brand,
    title: pageTitle,
    description: siteConfig.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "DevZiaul — Frontend Developer. Hi, I'm Ziaul. I build interfaces that feel effortless.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: siteConfig.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef0f8" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0918" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  alternateName: ["DevZiaul", "MD Ziaul Ansari"],
  url: siteConfig.url,
  image: `${siteConfig.url}/images/ziaul-portrait.webp`,
  jobTitle: siteConfig.role,
  description: siteConfig.description,
  knowsAbout: [
    ...skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)),
    "Frontend Development",
    "Responsive Web Design",
    "Web Accessibility",
    "Web Performance",
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "NP",
  },
  sameAs: socialLinks.map((social) => social.href),
};

const jsonLdString = JSON.stringify(personJsonLd).replace(/</g, "\\u003c");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <ThemeProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Atmosphere />
          <Navbar />
          {children}
          <Footer />
          <BackToTop />
        </ThemeProvider>
        <script
          type="application/ld+json"
          // Structured data is static and local — safe to inline.
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />
      </body>
    </html>
  );
}
