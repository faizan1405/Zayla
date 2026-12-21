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
  metadataBase: new URL("https://zayla-web.vercel.app"),
  title: {
    default: "ZAYLA — Luxury Shopping, Delivered | Couture, Watches & Parfums",
    template: "%s | ZAYLA Luxury",
  },
  description:
    "Discover ZAYLA — curated luxury couture, Swiss timepieces, rare oud fragrances, Mirlé Turkey hair rituals, and VIP lifestyle privileges delivered to your door.",
  keywords: [
    "ZAYLA",
    "Zayla Luxury Shopping",
    "Mirlé Turkey",
    "Luxury Watches",
    "Oud Fragrances",
    "Designer Couture",
    "Zayla Seller Portal",
    "Online Luxury Boutique",
  ],
  authors: [{ name: "ZAYLA Maison" }],
  creator: "ZAYLA",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zayla-web.vercel.app",
    siteName: "ZAYLA",
    title: "ZAYLA — Luxury Shopping, Delivered",
    description:
      "Curated couture, Swiss timepieces, rare oud fragrances, and VIP lifestyle privileges delivered worldwide.",
    images: [
      {
        url: "/images/zayla-exact-banner-hd.jpg",
        width: 1200,
        height: 675,
        alt: "ZAYLA Luxury Shopping Boutique",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZAYLA — Luxury Shopping, Delivered",
    description:
      "Curated couture, Swiss timepieces, rare oud fragrances, and VIP lifestyle privileges.",
    images: ["/images/zayla-exact-banner-hd.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "ZAYLA",
        url: "https://zayla-web.vercel.app",
        logo: "https://zayla-web.vercel.app/images/zayla-exact-banner-hd.jpg",
        description: "Luxury shopping, delivered — curated couture, horology, and rare fragrances.",
      },
      {
        "@type": "WebSite",
        name: "ZAYLA",
        url: "https://zayla-web.vercel.app",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://zayla-web.vercel.app/shop?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jost.variable} ${greatVibes.variable}`}
    >
      <body className="antialiased selection:bg-[#C9A24D]/25 selection:text-[#1C1917]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <GoldCursor />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
