import type { Metadata } from "next";
import { Playfair_Display, Jost, Great_Vibes } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import GoldCursor from "@/components/GoldCursor";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "ZAYLA — Luxury Shopping, Delivered",
  description:
    "Curated luxury fashion, timepieces, fragrances, and lifestyle experiences. Shop on Zayla or manage your boutique on the Zayla Seller Portal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jost.variable} ${greatVibes.variable}`}
    >
      <body className="antialiased selection:bg-[#C9A24D]/25 selection:text-[#1C1917]">
        <GoldCursor />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
