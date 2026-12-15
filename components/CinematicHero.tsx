"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Store, ChevronLeft, ChevronRight } from "lucide-react";

export default function CinematicHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeBanner, setActiveBanner] = useState<0 | 1>(0);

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
          ? "bg-[#FAF6EE] text-[#1C1917]"
          : "emerald-marble-bg text-white"
      }`}
    >
      {/* Banner 1 (ZAYLA HD) & Banner 2 (MIRLÉ TURKEY HD) */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center transition-opacity duration-700 opacity-100"
        style={{
          backgroundImage:
            activeBanner === 0
              ? "url('/images/zayla-exact-banner-hd.jpg')"
              : "url('/images/mirle-exact-banner-hd.jpg')",
        }}
      />

      {/* Subtle Golden Stardust */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Real Clickable CTAs & Banner Dots */}
      <div className="relative z-10 mx-auto flex min-h-[82vh] w-full max-w-5xl flex-col items-center justify-end px-4 pb-8 text-center sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/shop"
            className="inline-flex items-center gap-3 rounded-full border border-[#F3D98B] bg-gradient-to-b from-[#F3D98B] via-[#D4AF37] to-[#B88E35] px-8 py-3 text-xs font-bold tracking-[0.2em] text-[#1C1917] uppercase shadow-[0_10px_30px_rgba(184,142,53,0.5)] transition-transform hover:scale-[1.03]"
          >
            <span>Shop Collection</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2D1F0D] text-white">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            href="/seller"
            className={`inline-flex items-center gap-2 rounded-full border px-8 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase shadow-sm transition-colors ${
              activeBanner === 0
                ? "border-[#C9A24D]/70 bg-gradient-to-b from-[#FAF6EE] to-[#EFE0C4] text-[#1C1917] hover:brightness-105"
                : "border-[#D4AF37]/60 bg-[#042A1B]/85 text-[#E5C158] hover:bg-[#0A4D33]"
            }`}
          >
            <Store className="h-4 w-4" />
            Seller Portal
          </Link>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2.5">
          {[0, 1].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveBanner(idx as 0 | 1)}
              aria-label={`Show banner ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeBanner === idx
                  ? "w-8 bg-[#C9A24D]"
                  : "w-2 bg-[#1C1917]/25 hover:bg-[#1C1917]/45"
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
