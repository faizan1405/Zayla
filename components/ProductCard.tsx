"use client";

import Link from "next/link";
import { Product } from "@/lib/data";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Star, Heart } from "lucide-react";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-[#C9A24D]/25 bg-white/80 shadow-xs transition-all duration-500 ease-out hover:-translate-y-2 hover:border-[#C9A24D] hover:shadow-[0_20px_45px_-12px_rgba(201,162,77,0.38)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F3EAD8]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
        />
        {product.hoverImage && (
          <img
            src={product.hoverImage}
            alt={`${product.name} alternate view`}
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
          />
        )}
        {/* Hologram iridescent sweep */}
        <div
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-tr from-transparent via-[#E5C158]/30 to-cyan-200/20 opacity-0 mix-blend-screen transition-all duration-700 ease-out group-hover:translate-x-full group-hover:opacity-100"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1917]/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {product.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-[#1C1917]/85 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#E5C158] uppercase backdrop-blur-xs">
            {product.badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 shadow-sm backdrop-blur-xs transition-transform hover:scale-110"
        >
          <Heart
            className={`h-4 w-4 ${
              isWishlisted ? "fill-red-500 text-red-500" : "text-[#1C1917]"
            }`}
          />
        </button>
        <button
          onClick={() => addToCart(product)}
          className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-[#1C1917]/90 px-4 py-2 text-xs font-semibold tracking-wider text-[#E5C158] uppercase opacity-0 shadow-lg backdrop-blur-xs transition-all duration-300 group-hover:opacity-100 hover:bg-[#9E7B2F] hover:text-white"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Add
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium tracking-[0.15em] text-[#9E7B2F] uppercase">
              {product.brand}
            </span>
            <span className="flex items-center gap-1 text-xs font-medium text-[#6E6254]">
              <Star className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
              {product.rating}
            </span>
          </div>
          <h3 className="mt-1 font-serif text-base font-semibold text-[#1C1917] line-clamp-1">
            <Link href={`/shop/${product.id}`} className="hover:text-[#9E7B2F]">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-xs text-[#6E6254] line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#C9A24D]/15 pt-3">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-lg font-bold text-[#1C1917]">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#9A9082] line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <Link
              href={`/shop/${product.id}`}
              className="text-[11px] font-semibold tracking-wider text-[#6E6254] uppercase hover:text-[#1C1917]"
            >
              View
            </Link>
            <button
              onClick={() => addToCart(product)}
              className="text-xs font-semibold tracking-wider text-[#9E7B2F] uppercase hover:text-[#1C1917] md:hidden"
            >
              + Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
