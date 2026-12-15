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
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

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
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        setMouse({ x, y });
      }}
      onMouseLeave={() => setMouse({ x: 0, y: 0 })}
      className={`relative flex min-h-[82vh] items-center justify-center overflow-hidden border-b border-[#C9A24D]/25 transition-all duration-700 [perspective:1200px] ${
        activeBanner === 0
          ? "bg-[#FAF6EE] text-[#1C1917]"
          : "emerald-marble-bg text-white"
      }`}
    >
      {/* Rich Royal Palace + Shopping Bags Backdrop with 3D Mouse Parallax */}
      <div
        className={`pointer-events-none absolute inset-0 bg-cover bg-center transition-all duration-300 ease-out will-change-transform ${
          activeBanner === 0 ? "opacity-100" : "opacity-40 mix-blend-luminosity"
        }`}
        style={{
          backgroundImage:
            activeBanner === 0
              ? "url('/images/layer-palace-bg.jpg')"
              : "url('/images/customer/podium.jpg')",
        }}
      />
      {activeBanner === 0 && (
        <div className="pointer-events-none absolute inset-0" />
      )}

      {/* Subtle Golden Stardust */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {activeBanner === 0 ? (
        <div className="relative z-10 mx-auto flex min-h-[82vh] w-full max-w-5xl flex-col items-center justify-between px-4 py-6 text-center sm:px-6 lg:px-8">
          {/* Layer 3 Top: Independent 3D Crown + ZAYLA Logo (moves with mouse) */}
          <div className="relative pt-1">
            <div
              className="mx-auto flex justify-center transition-transform duration-300 ease-out will-change-transform"
              style={{
                transform: `translate3d(${mouse.x * 16}px, ${mouse.y * 6}px, 0)`,
              }}
            >
              <img
                src="/images/layer-zayla-logo.png"
                alt="ZAYLA Royal Crown"
                className="h-32 w-auto object-contain drop-shadow-[0_10px_25px_rgba(158,123,47,0.35)] sm:h-40"
              />
            </div>

            <WordReveal
              text="Luxury shopping, delivered to your door."
              highlightWord="delivered"
              as="h2"
              className="mt-1 font-serif text-xl font-normal text-[#1C1917] sm:text-2xl"
            />

            <div className="mx-auto mt-3 flex max-w-xl items-center justify-center divide-x divide-[#C9A24D]/45">
              {[
                { icon: Gem, label: "Premium Products" },
                { icon: ShieldCheck, label: "Secure Payments" },
                { icon: Truck, label: "Fast Delivery" },
                { icon: Globe, label: "Global Shopping" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex flex-1 flex-col items-center gap-1 px-2 sm:px-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C9A24D]/60 bg-gradient-to-b from-[#FAF6EE] to-[#EBD8B0] shadow-xs">
                      <Icon className="h-3.5 w-3.5 text-[#1C1917]" />
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-medium text-[#1C1917] leading-tight">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Layer 2 Middle: Independent Photorealistic 3D Bags & Gold Cart (moves left/right with mouse) */}
          <div
            className="my-1 flex items-center justify-center transition-transform duration-300 ease-out will-change-transform"
            style={{
              transform: `translate3d(${mouse.x * 34}px, ${mouse.y * 8}px, 0) rotateY(${mouse.x * 6}deg)`,
            }}
          >
            <img
              src="/images/layer-bags-cart.png"
              alt="ZAYLA Luxury Shopping Bags and Cart"
              className="h-44 w-auto object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.35)] sm:h-56"
            />
          </div>

          {/* Layer 3 Bottom: Glossy CTAs + Dots */}
          <div className="w-full pb-2">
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
                className="inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/70 bg-gradient-to-b from-[#FAF6EE] to-[#EFE0C4] px-8 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#1C1917] uppercase shadow-sm transition-colors hover:brightness-105"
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
        </div>
      ) : (
        <div className="relative z-10 mx-auto flex min-h-[82vh] w-full max-w-5xl flex-col items-center justify-between px-4 py-8 text-center sm:px-6 lg:px-8">
        {/* Top Zone: Crown + Wordmark + Subtitle + 4 Circular Badges */}
        <div className="relative pt-1">
          <div className="relative">
            {/* Regal Gold Crown (no circle box, pure glowing gold) */}
            <div className="mx-auto flex justify-center">
              <Crown className="h-11 w-11 text-[#D4AF37] fill-[#F3D98B] drop-shadow-[0_4px_14px_rgba(184,142,53,0.65)]" />
            </div>

            <h1 className="mt-1 font-serif font-bold text-6xl tracking-[0.18em] drop-shadow-[0_3px_0_#7A5614] sm:text-8xl lg:text-[8.5rem] leading-none">
              {"MIRLÉ".split("").map((char, i) => (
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

            {/* Curved Gold Divider + Diamond */}
            <div className="mx-auto mt-2 flex max-w-md items-center justify-center gap-3">
              <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#C9A24D] to-[#9E7B2F]" />
              <Gem className="h-3.5 w-3.5 text-[#B88E35] fill-[#F3D98B]" />
              <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#C9A24D] to-[#9E7B2F]" />
            </div>

            <WordReveal
              key={activeBanner}
              text="More than just shopping, it's a royal lifestyle."
              highlightWord="royal"
              as="h2"
              className="mt-2 font-serif text-xl font-normal text-white sm:text-3xl"
            />

            {/* 4 Circular Gold Icons with Vertical Dividers (matching exact reference) */}
            <div className="mx-auto mt-5 flex max-w-xl items-center justify-center divide-x divide-[#C9A24D]/45">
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
                    className="flex flex-1 flex-col items-center gap-1.5 px-2 sm:px-4"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A24D]/60 bg-gradient-to-b from-[#FAF6EE] to-[#EBD8B0] shadow-xs">
                      <Icon className="h-4 w-4 text-[#1C1917]" />
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-medium leading-tight text-white/90">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Middle Clear Zone: Keeps Marble Podium & Zayla Bags 100% Visible */}
        <div className="h-32 sm:h-44" />

        {/* Bottom Zone: Glossy Gold Shop Pill + Champagne Seller Pill + Dots */}
        <div className="w-full pb-2">
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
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
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#042A1B]/85 px-8 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#E5C158] uppercase shadow-sm transition-colors hover:bg-[#0A4D33]"
            >
              <Store className="h-4 w-4" />
              Seller Portal
            </Link>
          </div>

          {/* Banner Dots */}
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
        </div>
      )}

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
