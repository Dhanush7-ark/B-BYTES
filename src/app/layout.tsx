import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { ThemeProvider } from "@/hooks/useTheme";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

const bodoni72 = localFont({
  src: [
    {
      path: "../../public/fonts/ITC-Bodoni-72-OS-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-bodoni-72",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Bounty Bytes AI Studios — Next-Gen 3D Interactive Experiences",
  description: siteConfig.description,
  icons: {
    icon: "/favicon.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Bounty Bytes AI Studios — Next-Gen 3D Interactive Experiences",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: "/logo.png",
        width: 1011,
        height: 497,
        alt: "Bounty Bytes AI Studios",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bodoni72.variable} dark scroll-smooth`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#050505] font-sans text-neutral-100 antialiased selection:bg-[#B2D234] selection:text-black transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
