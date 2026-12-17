"use client";

import { useEffect, useRef, useState } from "react";
import { Product } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function SignatureCarousel({ products }: { products: Product[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const scrollByCard = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = 320;
    const maxScroll = el.scrollWidth - el.clientWidth;

    if (direction === 1 && el.scrollLeft >= maxScroll - 10) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction === -1 && el.scrollLeft <= 10) {
      el.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      el.scrollBy({ left: direction * step, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      scrollByCard(1);
    }, 2500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div
      className="relative mt-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Left / Right Controls */}
      <button
        type="button"
        onClick={() => scrollByCard(-1)}
        aria-label="Scroll left"
        className="absolute top-1/2 -left-3 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A24D]/40 bg-[#FAF6EE]/95 p-2.5 text-[#1C1917] shadow-lg backdrop-blur-xs transition-all hover:scale-105 hover:border-[#9E7B2F] hover:bg-[#F3EAD8] sm:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={() => scrollByCard(1)}
        aria-label="Scroll right"
        className="absolute top-1/2 -right-3 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A24D]/40 bg-[#FAF6EE]/95 p-2.5 text-[#1C1917] shadow-lg backdrop-blur-xs transition-all hover:scale-105 hover:border-[#9E7B2F] hover:bg-[#F3EAD8] sm:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Horizontal Scroll Track */}
      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product, idx) => (
          <div
            key={product.id}
            className="w-[78vw] max-w-[290px] shrink-0 sm:w-[280px] lg:w-[295px] animate-[fadeUp_0.6s_ease-out_both]"
            style={{ animationDelay: `${Math.min(idx * 80, 400)}ms` }}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
