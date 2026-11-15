
import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";

import { CustomCursor } from "@/components/ui/custom-cursor";
import { Footer } from "@/components/layout/footer";
// import { Navbar } from "@/components/layout/navbar"

import "./globals.css";

const siteUrl = "https://zeiyn.vercel.app/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Zain S",
    template: "%s — Zain",
  },

  description:
    "From Engineer to Founder.",

  applicationName: "Zain",
  authors: [{ name: "Zain", url: siteUrl }],
  creator: "Zain",
  publisher: "Zain",

  alternates: {
    canonical: "/",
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

  openGraph: {
    type: "website",
    url: "/",
    siteName: "Zain",
    title: "Zain S",
    description:
      "From Engineer to Founder.",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Zain S",
    description:
      "From Engineer to Founder.",
  },

  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<LayoutProps<"/">>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased dark`}
    >
      <body className="flex min-h-full flex-col">
        <CustomCursor>
          {/* <Navbar /> */}
          {children}
          <Footer />
        </CustomCursor>
      </body>
    </html>
  );
}