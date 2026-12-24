import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./showcase.css";
import "./identity.css";
import localFont from "next/font/local";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { personSchema, websiteSchema } from "@/lib/seo/schema";
import {
  author,
  siteDescription,
  ogImage,
  siteKeywords,
  siteLocale,
  siteName,
  siteTitle,
  siteUrl,
} from "@/lib/seo/site";
const inter = localFont({
  src: "./inter.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--inter",
});
const themeScript =
  "try{if(localStorage.getItem('theme')==='light'){document.documentElement.classList.remove('dark');document.querySelector('meta[name=theme-color]')?.setAttribute('content','#fafaf8')}}catch{}";
export const metadata: Metadata = {
  // makes every relative url below (og images, canonicals) resolve absolutely
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    // child pages set only their own name; the suffix is added here
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: siteKeywords,
  applicationName: siteName,
  authors: [{ name: author.name, url: siteUrl }],
  creator: author.name,
  publisher: author.name,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      {
        url: "/favicon.ico?v=stacked",
        sizes: "16x16 32x32 48x48",
        type: "image/x-icon",
      },
      ...[16, 32, 48].map((n) => ({
        url: "/favicon-" + n + "x" + n + ".png?v=stacked",
        sizes: n + "x" + n,
        type: "image/png",
      })),
      { url: "/favicon.svg?v=stacked", sizes: "any", type: "image/svg+xml" },
    ],
    apple: {
      url: "/apple-touch-icon.png?v=stacked",
      sizes: "180x180",
      type: "image/png",
    },
  },
  category: "technology",
  openGraph: {
    type: "website",
    siteName: siteName + ".",
    title: siteTitle,
    description: siteDescription,
    url: "/",
    locale: siteLocale,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [ogImage],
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
  // phone numbers and addresses should not be auto-linked by safari
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "light dark",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable + " dark"}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body id="top">
        <JsonLd data={personSchema} />
        <JsonLd data={websiteSchema} />
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Navbar />
        <div id="content" tabIndex={-1}>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
