import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "AJ — Graphic Designer | Branding & Design",
  description:
    "Premium graphic design portfolio. Specializing in branding, packaging, motion graphics, and visual communication.",
  keywords: [
    "graphic design",
    "branding",
    "packaging design",
    "motion graphics",
    "portfolio",
    "Jennifer Addo",
  ],
  authors: [{ name: "Jennifer Aboagyewaa Addo" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aj-portfolio.com",
    title: "AJ — Graphic Designer",
    description:
      "Premium graphic design portfolio. Specializing in branding, packaging, motion graphics, and visual communication.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "AJ Portfolio",
      },
    ],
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
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} bg-white text-black`}
      >
        {children}
      </body>
    </html>
  );
}
