import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google"; // Changed fonts
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muntsha | Interior Design Portfolio",
  description: "Experience the art of modern luxury interior design. A portfolio by Muntsha showcasing curated spaces of elegance, comfort, and refined taste.",
  metadataBase: new URL("https://muntsha-portfolio.vercel.app"),
  openGraph: {
    title: "Muntsha | Interior Design Portfolio",
    description: "Experience the art of modern luxury interior design. curated spaces of elegance.",
    url: "https://muntsha-portfolio.vercel.app",
    siteName: "Muntsha Design",
    images: [
      {
        url: "/JVT-VILLA/LIVINGROOM/DSC03703.JPG",
        width: 1200,
        height: 630,
        alt: "Luxury Living Room by Muntsha Design",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muntsha | Interior Design Portfolio",
    description: "Curated spaces of modern elegance and refined taste.",
    images: ["/JVT-VILLA/LIVINGROOM/DSC03703.JPG"],
  },
  keywords: ["Interior Design", "Luxury Homes", "Dubai Interior Design", "Modern Architecture", "Portfolio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased bg-stone-50 text-stone-900 selection:bg-gold-200">
        {children}
      </body>
    </html>
  );
}
