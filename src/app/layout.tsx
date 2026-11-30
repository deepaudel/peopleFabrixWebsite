import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { siteUrl } from "@/lib/seo";

// Fonts are bundled in ./fonts rather than loaded via next/font/google, so the
// production build never depends on reaching Google Fonts (a failed fetch there
// breaks the whole Railway build).
const manrope = localFont({
  src: "./fonts/manrope-latin-wght-normal.woff2",
  variable: "--font-heading",
  weight: "200 800",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "100 900",
  display: "swap",
});

const defaultTitle = "People Fabrix — Agentic AI for HR";
const defaultDescription =
  "People Fabrix is agentic AI for HR — AI HR agents that answer policy questions, update records with human confirmation, and turn data into instant answers.";
const defaultOgImage = {
  url: "/screenshots/og-image-2026-11.png",
  width: 1280,
  height: 720,
  alt: "People Fabrix preparing a manager for a 1:1 with a summary of the team member's PTO, training, and last performance review",
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "People Fabrix",
    url: siteUrl,
    logo: `${siteUrl}/icon-512.png`,
    description:
      "Agentic AI for HR — AI HR agents that answer policy questions, update records with human confirmation, and turn workforce data into instant answers.",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "People Fabrix",
    url: siteUrl,
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: defaultTitle,
  description: defaultDescription,
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "People Fabrix",
    title: defaultTitle,
    description: defaultDescription,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [defaultOgImage.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <GoogleAnalytics />
        <Nav />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
