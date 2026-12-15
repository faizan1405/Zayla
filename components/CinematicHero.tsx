"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Crown, Store, ChevronLeft, ChevronRight } from "lucide-react";
import WordReveal from "@/components/WordReveal";

export default function CinematicHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [activeBanner, setActiveBanner] = useState<0 | 1>(0);

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Subtle floating golden stardust particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1 + Math.random() * 2.4,
      vy: -(0.2 + Math.random() * 0.5),
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.25 + Math.random() * 0.45,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.y += p.vy;
        p.x += p.vx;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(184, 142, 53, ${p.alpha})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      className={`relative flex min-h-[82vh] items-center justify-center overflow-hidden border-b border-[#C9A24D]/25 transition-all duration-700 ${
        activeBanner === 0
          ? "bg-gradient-to-b from-[#8ECDF5] via-[#BBE3FA] to-[#E6F4FD] text-[#1C1917]"
          : "emerald-marble-bg text-white"
      }`}
    >
      {/* Subtle Golden Stardust */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Soft Radial Gold Aura behind ZAYLA */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-[#D4AF37]/20 via-[#E5C158]/10 to-transparent blur-3xl" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <div
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-semibold tracking-[0.28em] uppercase shadow-xs backdrop-blur-xs ${
            activeBanner === 0
              ? "border-[#C9A24D]/40 bg-white/70 text-[#9E7B2F]"
              : "border-[#D4AF37]/50 bg-[#042A1B]/70 text-[#E5C158]"
          }`}
        >
          <Crown className="h-3.5 w-3.5" />
          {activeBanner === 0 ? "Luxury · Shopping" : "Dream · Shop · Connect"}
        </div>

        {/* Giant Premium Wordmark with Letter-by-Letter Reveal */}
        <h1 className="mt-6 font-serif text-6xl font-bold tracking-[0.22em] drop-shadow-[0_10px_28px_rgba(158,123,47,0.22)] sm:text-8xl lg:text-9xl">
          {(activeBanner === 0 ? "ZAYLA" : "MIRLÉ").split("").map((char, i) => (
            <span
              key={`${activeBanner}-${i}`}
              style={{ transitionDelay: `${i * 110}ms` }}
              className={`inline-block gold-gradient-text transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                revealed
                  ? "opacity-100 translate-y-0 blur-0"
                  : "opacity-0 translate-y-6 blur-[6px]"
              }`}
            >
              {char}
            </span>
          ))}
        </h1>

        <WordReveal
          key={activeBanner}
          text={
            activeBanner === 0
              ? "Luxury shopping, delivered to your door."
              : "More than just shopping, it's a royal lifestyle."
          }
          highlightWord={activeBanner === 0 ? "delivered" : "royal"}
          as="h2"
          className={`mt-4 font-serif text-2xl font-normal sm:text-4xl ${
            activeBanner === 0 ? "text-[#1C1917]" : "text-white"
          }`}
        />

        <p
          className={`mx-auto mt-5 max-w-xl text-sm leading-relaxed sm:text-base ${
            activeBanner === 0 ? "text-[#574E44]" : "text-white/80"
          }`}
        >
          {activeBanner === 0
            ? "Curated couture, Swiss timepieces, rare oud fragrances, and VIP lifestyle privileges — crafted with royal elegance."
            : "Experience curated luxury boutiques, 5-star hotel privileges, private cinema lounges, and concierge travel."}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full gold-shimmer-bg px-8 py-3.5 text-xs font-bold tracking-[0.22em] text-white uppercase shadow-md transition-transform hover:scale-[1.03]"
          >
            Shop Collection
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/seller"
            className="inline-flex items-center gap-2 rounded-full border border-[#063B27]/30 bg-[#063B27] px-8 py-3.5 text-xs font-semibold tracking-[0.22em] text-[#E5C158] uppercase shadow-sm transition-colors hover:bg-[#0A4D33]"
          >
            <Store className="h-4 w-4" />
            Seller Portal
          </Link>
        </div>
        {/* Banner Dots */}
        <div className="mt-10 flex items-center justify-center gap-2.5">
          {[0, 1].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveBanner(idx as 0 | 1)}
              aria-label={`Show banner ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeBanner === idx
                  ? "w-8 bg-[#C9A24D]"
                  : "w-2 bg-[#1C1917]/20 hover:bg-[#1C1917]/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Left / Right Arrows */}
      <button
        type="button"
        onClick={() => setActiveBanner((prev) => (prev === 0 ? 1 : 0))}
        aria-label="Previous banner"
        className="absolute top-1/2 left-4 z-20 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A24D]/45 bg-white/75 text-[#9E7B2F] shadow-md backdrop-blur-xs transition-all hover:scale-105 hover:bg-white sm:left-8"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={() => setActiveBanner((prev) => (prev === 0 ? 1 : 0))}
        aria-label="Next banner"
        className="absolute top-1/2 right-4 z-20 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A24D]/45 bg-white/75 text-[#9E7B2F] shadow-md backdrop-blur-xs transition-all hover:scale-105 hover:bg-white sm:right-8"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </section>
  );
}
