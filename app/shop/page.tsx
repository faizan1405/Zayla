"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import ProductCard from "@/components/ProductCard";
import WordReveal from "@/components/WordReveal";
import { CATEGORIES, PRODUCTS } from "@/lib/data";
import { Search } from "lucide-react";

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") || "All";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "low" | "high">("featured");

  const filtered = PRODUCTS.filter((p) => {
    const matchesCat =
      selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === "low") return a.price - b.price;
    if (sortBy === "high") return b.price - a.price;
    return 0;
  });

  return (
    <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-[#C9A24D]/25 pb-8">
        <p className="text-xs font-semibold tracking-[0.25em] text-[#9E7B2F] uppercase">
          Zayla Boutique
        </p>
        <WordReveal
          text="All Luxury Collections"
          as="h1"
          className="mt-1 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl"
        />
        <p className="mt-2 text-sm text-[#6E6254]">
          Discover authenticated couture, timepieces, fragrances, and VIP
          lifestyle passes.
        </p>

        {/* Controls */}
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition-all ${
                  selectedCategory === cat.name
                    ? "gold-shimmer-bg text-white shadow-sm"
                    : "border border-[#C9A24D]/30 bg-white/70 text-[#1C1917] hover:border-[#9E7B2F]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-60">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#9E7B2F]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search pieces or brands..."
                className="w-full rounded-full border border-[#C9A24D]/35 bg-white/80 py-2 pr-4 pl-9 text-xs text-[#1C1917] placeholder:text-[#9A9082] focus:border-[#9E7B2F] focus:outline-none"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "featured" | "low" | "high")}
              className="rounded-full border border-[#C9A24D]/35 bg-white/80 px-3.5 py-2 text-xs font-medium text-[#1C1917] focus:border-[#9E7B2F] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-serif text-xl text-[#1C1917]">No pieces found</p>
          <p className="mt-1 text-sm text-[#6E6254]">
            Try clearing your search or selecting another category.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

export default function ShopPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE]">
      <Navbar />
      <CartDrawer />
      <Suspense fallback={<div className="flex-1 p-12 text-center text-sm">Loading boutique...</div>}>
        <ShopContent />
      </Suspense>
      <Footer />
    </div>
  );
}
