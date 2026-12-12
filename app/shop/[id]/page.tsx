"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/data";
import { useCart } from "@/context/CartContext";
import { ArrowLeft, ShoppingBag, Star, ShieldCheck, Truck, Store } from "lucide-react";

function ProductDetailContent() {
  const params = useParams<{ id: string }>();
  const product = PRODUCTS.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  const { addToCart } = useCart();
  const gallery = [product.image, ...(product.hoverImage ? [product.hoverImage] : [])];
  const [activeImg, setActiveImg] = useState(gallery[0]);

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE]">
      <Navbar />
      <CartDrawer />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#9E7B2F] uppercase hover:text-[#1C1917]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Collections
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-[#C9A24D]/30 bg-[#F3EAD8] shadow-xl">
              <img
                src={activeImg}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 rounded-full bg-[#1C1917]/85 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#E5C158] uppercase">
                  {product.badge}
                </span>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(img)}
                    className={`h-20 w-20 overflow-hidden rounded-xl border-2 transition-all ${
                      activeImg === img
                        ? "border-[#C9A24D] shadow-md"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#9E7B2F] uppercase">
              {product.brand} · {product.category}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-3 flex items-center gap-3 text-sm text-[#6E6254]">
              <span className="flex items-center gap-1 font-semibold text-[#1C1917]">
                <Star className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]" />
                {product.rating}
              </span>
              <span>({product.reviews} verified reviews)</span>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-serif text-3xl font-bold text-[#1C1917]">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice && (
                <span className="text-base text-[#9A9082] line-through">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            <p className="mt-5 text-base leading-relaxed text-[#574E44]">
              {product.description}
            </p>

            <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-[#C9A24D]/25 bg-white/70 px-4 py-3 text-sm">
              <Store className="h-4.5 w-4.5 text-[#063B27]" />
              <span className="text-[#6E6254]">Sold by:</span>
              <span className="font-semibold text-[#1C1917]">{product.seller}</span>
            </div>

            <button
              onClick={() => addToCart(product)}
              className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full gold-shimmer-bg py-4 text-xs font-bold tracking-[0.22em] text-white uppercase shadow-lg transition-transform hover:scale-[1.01]"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              Add to Zayla Bag
            </button>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#C9A24D]/20 pt-6 text-xs text-[#6E6254]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4.5 w-4.5 text-[#9E7B2F]" />
                <span>100% Authenticated Piece</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="h-4.5 w-4.5 text-[#9E7B2F]" />
                <span>Complimentary Express Delivery</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        <section className="mt-20 border-t border-[#C9A24D]/20 pt-12">
          <h2 className="font-serif text-2xl font-bold text-[#1C1917]">
            You May Also Like
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF6EE] p-12 text-center text-sm">Loading piece...</div>}>
      <ProductDetailContent />
    </Suspense>
  );
}
