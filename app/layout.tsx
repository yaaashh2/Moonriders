import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://moonriders-jecrc.vercel.app"),
  title: "Moonriders Motorsports Club | JECRC Foundation, Jaipur",
  description:
    "Moonriders Motorsports Club — The premier motorsports team of Jaipur Engineering College and Research Centre (JECRC Foundation). FSAE Italy champions, BAJA SAE India competitors, and builders of championship-winning ATVs.",
  keywords: [
    "Moonriders",
    "JECRC",
    "Motorsports",
    "BAJA SAE",
    "FSAE Italy",
    "ATV",
    "College Motorsports",
    "Jaipur",
    "Engineering",
    "Racing",
  ],
  openGraph: {
    title: "Moonriders Motorsports Club | JECRC Foundation",
    description:
      "The most elite college motorsports team in Rajasthan. Built to dominate every track.",
    type: "website",
    locale: "en_IN",
    url: "https://moonriders-jecrc.vercel.app",
    siteName: "Moonriders Motorsports",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Moonriders Motorsports Club",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Moonriders Motorsports Club | JECRC Foundation",
    description: "Built to dominate every track.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#050505" />
      </head>
      <body className="bg-mr-black text-mr-light font-inter antialiased" suppressHydrationWarning>
        {/* Scanline overlay for cinematic feel */}
        <div className="scanline-overlay" />
        {/* Film grain noise */}
        <div className="noise" />
        {children}
      </body>
    </html>
  );
}
