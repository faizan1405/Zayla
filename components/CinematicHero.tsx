"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Crown,
  Store,
  ChevronLeft,
  ChevronRight,
  Gem,
  ShieldCheck,
  Truck,
  Globe,
} from "lucide-react";
import WordReveal from "@/components/WordReveal";

export default function CinematicHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [activeBanner, setActiveBanner] = useState<0 | 1>(0);

  useEffect(() => {
    setRevealed(false);
    const t = setTimeout(() => setRevealed(true), 60);
    return () => clearTimeout(t);
  }, [activeBanner]);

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
      {/* Rich Royal Palace + Shopping Bags Backdrop */}
      <div
        className={`pointer-events-none absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
          activeBanner === 0 ? "opacity-85" : "opacity-40 mix-blend-luminosity"
        }`}
        style={{
          backgroundImage:
            activeBanner === 0
              ? "url('/images/zayla-royal-hero.jpg')"
              : "url('/images/customer/podium.jpg')",
        }}
      />

      {/* Subtle Golden Stardust */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 mx-auto flex min-h-[82vh] w-full max-w-5xl flex-col items-center justify-between px-4 py-10 text-center sm:px-6 lg:px-8">
        {/* Top Zone: Crown + Wordmark + Subtitle with Soft Readability Glow */}
        <div className="relative pt-2">
          {activeBanner === 0 && (
            <div className="pointer-events-none absolute -inset-x-16 -inset-y-6 rounded-full bg-radial from-white/75 via-white/35 to-transparent blur-2xl" />
          )}
          <div className="relative">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A24D]/60 bg-white/85 shadow-[0_8px_25px_rgba(201,162,77,0.35)] backdrop-blur-xs">
              <Crown className="h-6 w-6 text-[#B88E35]" />
            </div>

            <h1 className="mt-3 font-serif font-bold text-6xl tracking-[0.2em] drop-shadow-[0_14px_35px_rgba(158,123,47,0.35)] sm:text-8xl lg:text-[9rem] leading-none">
              {(activeBanner === 0 ? "ZAYLA" : "MIRLÉ").split("").map((char, i) => (
                <span
                  key={`${activeBanner}-${i}`}
                  style={{ transitionDelay: `${i * 120}ms` }}
                  className={`inline-block gold-gradient-text transition-all duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 ${
                    revealed
                      ? "opacity-100 translate-y-0 scale-100 blur-0"
                      : "opacity-0 translate-y-10 scale-90 blur-[8px]"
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
              className={`mt-3 font-serif text-xl font-normal sm:text-3xl ${
                activeBanner === 0 ? "text-[#1C1917]" : "text-white"
              }`}
            />
          </div>
        </div>

        {/* Middle Clear Zone: Keeps Marble Podium & Shopping Bags 100% Visible */}
        <div className="h-28 sm:h-40" />

        {/* Bottom Zone: 4 Feature Badges + Glossy CTAs + Dots */}
        <div className="w-full">
          <div className="mx-auto grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: Gem, label: "Premium Products" },
              { icon: ShieldCheck, label: "Secure Payments" },
              { icon: Truck, label: "Fast Delivery" },
              { icon: Globe, label: "Global Shopping" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex items-center justify-center gap-2 rounded-full border px-3 py-2 backdrop-blur-xs transition-transform hover:-translate-y-0.5 ${
                    activeBanner === 0
                      ? "border-[#C9A24D]/45 bg-white/80 text-[#1C1917]"
                      : "border-[#D4AF37]/40 bg-[#042A1B]/80 text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 text-[#9E7B2F] shrink-0" />
                  <span className="text-[11px] font-semibold tracking-wide whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2.5 rounded-full gold-shimmer-bg px-9 py-3.5 text-xs font-bold tracking-[0.22em] text-white uppercase shadow-[0_10px_30px_rgba(184,142,53,0.45)] transition-transform hover:scale-[1.03]"
            >
              Shop Collection
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/seller"
              className={`inline-flex items-center gap-2 rounded-full border px-8 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase shadow-sm transition-colors ${
                activeBanner === 0
                  ? "border-[#C9A24D]/60 bg-white/85 text-[#1C1917] hover:bg-white"
                  : "border-[#D4AF37]/60 bg-[#042A1B]/85 text-[#E5C158] hover:bg-[#0A4D33]"
              }`}
            >
              <Store className="h-4 w-4" />
              Seller Portal
            </Link>
          </div>

          {/* Banner Dots */}
          <div className="mt-5 flex items-center justify-center gap-2.5">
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
