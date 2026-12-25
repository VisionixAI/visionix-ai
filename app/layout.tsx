import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Visionix — Zone occupancy from a camera",
    template: "%s · Visionix",
  },
  description:
    "Visionix splits a camera frame into a grid of zones and marks each zone occupied or empty. College project. The prototype stops at the occupancy signal.",
  applicationName: SITE_NAME,
  authors: [{ name: "SreeCharan Desu", url: "https://sreecharandesu.in" }],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Visionix — Zone occupancy from a camera",
    description:
      "A camera frame, split into zones. Each zone is marked occupied or empty from pose landmarks.",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: "/visionixai.webp",
        width: 1200,
        height: 630,
        alt: "Visionix zone grid over a camera frame",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Visionix — Zone occupancy from a camera",
    description:
      "A camera frame, split into zones. Each zone is marked occupied or empty from pose landmarks.",
    images: ["/visionixai.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-3 focus:py-2 focus:text-black"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
