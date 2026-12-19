import type { Metadata } from "next";
import { Archivo, Archivo_Black, Google_Sans_Flex, JetBrains_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import GoogleAnalytics from "./components/GoogleAnalytics";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin"],
  weight: ["400"],
});

const googleSansFlex = Google_Sans_Flex({
  variable: "--font-google-sans-flex",
  subsets: ["latin"],
  weight: ["600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  // Every route sets its own title; the template appends the site name.
  title: {
    default: "Made By Zaye · Zaye Flowers, product design leader",
    template: "%s · Made By Zaye",
  },
  description: "Product designer and builder making technology that connects people to information, institutions and each other",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png' },
    ],
    other: [
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://madebyzaye.com',
    title: 'Made By Zaye',
    description: 'Product designer and builder making technology that connects people to information, institutions and each other',
    siteName: 'Made By Zaye',
    images: [
      {
        url: 'https://madebyzaye.com/og-image-v2.png',
        width: 1200,
        height: 630,
        alt: 'Made By Zaye',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Made By Zaye',
    description: 'Product designer and builder making technology that connects people to information, institutions and each other',
    images: ['https://madebyzaye.com/og-image-v2.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${archivo.variable} ${archivoBlack.variable} ${googleSansFlex.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <Suspense fallback={null}>
          <GoogleAnalytics />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
