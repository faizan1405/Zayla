"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/data";
import { useCart } from "@/context/CartContext";
import { Heart } from "lucide-react";

export default function WishlistPage() {
  const { wishlist } = useCart();
  const saved = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE]">
      <Navbar />
      <CartDrawer />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.25em] text-[#9E7B2F] uppercase">
          Saved Pieces
        </p>
        <h1 className="mt-1 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
          Your Zayla Wishlist ({saved.length})
        </h1>

        {saved.length === 0 ? (
          <div className="mt-16 flex flex-col items-center justify-center text-center py-12 rounded-3xl border border-[#C9A24D]/25 bg-white/60">
            <Heart className="h-12 w-12 text-[#C9A24D]/50 mb-3" />
            <p className="font-serif text-xl text-[#1C1917]">No saved items yet</p>
            <p className="mt-1 text-sm text-[#6E6254]">
              Tap the heart icon on any luxury piece to save it here.
            </p>
            <Link
              href="/shop"
              className="mt-6 rounded-full gold-shimmer-bg px-7 py-3 text-xs font-bold tracking-[0.2em] text-white uppercase"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {saved.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
