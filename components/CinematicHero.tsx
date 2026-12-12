"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Store, ChevronLeft, ChevronRight } from "lucide-react";
import WordReveal from "@/components/WordReveal";

export default function CinematicHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeBanner, setActiveBanner] = useState<0 | 1>(0);
  const [spinCount, setSpinCount] = useState(0);

  const switchBanner = (next?: 0 | 1) => {
    setActiveBanner((prev) => (next !== undefined ? next : prev === 0 ? 1 : 0));
    setSpinCount((c) => c + 1);
  };

  // Scroll progress tracker
  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = el.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return;
        const raw = -rect.top / scrollable;
        setProgress(Math.max(0, Math.min(1, raw)));
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Floating golden dust particles canvas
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

    const particles = Array.from({ length: 125 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.9 + Math.random() * 2.6,
      vy: -(0.22 + Math.random() * 0.65),
      vx: (Math.random() - 0.5) * 0.3,
      alpha: 0.35 + Math.random() * 0.6,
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
        ctx.fillStyle = `rgba(229, 193, 88, ${p.alpha})`;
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

  // Scroll-scrubbed centerpiece transforms
  const imgScale = 1.0 + progress * 0.26;
  const imgY = progress * -28;
  const imgRotateY = (progress - 0.5) * 8;
  const glowOpacity = 0.25 + progress * 0.45;

  // Beat 1 fades out between 0.22 and 0.50
  const beat1Opacity = Math.max(0, Math.min(1, 1 - (progress - 0.2) / 0.28));
  const beat1Y = progress * -55;

  // Beat 2 fades in between 0.48 and 0.76
  const beat2Opacity = Math.max(0, Math.min(1, (progress - 0.48) / 0.28));
  const beat2Y = (1 - beat2Opacity) * 30;

  return (
    <section
      ref={sectionRef}
      className="relative h-[240vh] bg-[#070605] text-white border-b border-[#C9A24D]/30"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center [perspective:1200px]">
        {/* Banner 1: Obsidian Centerpiece Visual */}
        <div
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-1000 will-change-transform ${
            activeBanner === 0 ? "opacity-100" : "opacity-0"
          }`}
          style={{
            transform: `scale(${imgScale}) translateY(${imgY}px) rotateY(${imgRotateY}deg)`,
          }}
        >
          <img
            src="/images/hero-centerpiece.jpg"
            alt="Zayla Luxury Centerpiece"
            className="h-full w-full object-cover object-center opacity-90"
          />
        </div>

        {/* Banner 2: 24k Gold Tourbillon Visual */}
        <div
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-1000 will-change-transform ${
            activeBanner === 1 ? "opacity-100" : "opacity-0"
          }`}
          style={{
            transform: `scale(${imgScale}) translateY(${imgY}px) rotateY(${imgRotateY}deg)`,
          }}
        >
          <img
            src="/images/hero-banner-2.jpg"
            alt="Zayla Luxury Horology"
            className="h-full w-full object-cover object-center opacity-90"
          />
        </div>

        {/* Floating Golden Stardust Canvas */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Subtle Dark Vignette + Dynamic Gold Glow */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070605]/70 via-[#070605]/25 to-[#070605]/85" />
        <div
          className="pointer-events-none absolute inset-0 bg-radial from-[#D4AF37]/25 via-transparent to-transparent"
          style={{ opacity: glowOpacity }}
        />

        {/* Beat 1: 3-Zone Editorial Layout (Left Text · Center Object · Right Zayla Card) */}
        <div
          className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 will-change-transform"
          style={{
            opacity: beat1Opacity,
            transform: `translateY(${beat1Y}px)`,
            pointerEvents: beat1Opacity > 0.2 ? "auto" : "none",
          }}
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left: Editorial Text */}
            <div className="lg:col-span-5 text-center lg:text-left">
              <p className="text-[11px] font-semibold tracking-[0.35em] text-[#E5C158] uppercase">
                ZAYLA MAISON · EST. 2026
              </p>

              <WordReveal
                text="Luxury shopping, delivered to your door."
                highlightWord="delivered"
                className="mt-4 font-serif text-4xl font-normal leading-[1.08] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)] sm:text-5xl lg:text-6xl"
              />

              <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#E7DFD3]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] lg:mx-0 sm:text-base">
                Curated couture, Swiss timepieces, rare oud fragrances, and VIP
                lifestyle privileges — hand-selected for the extraordinary.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 gold-shimmer-bg px-7 py-3 text-xs font-bold tracking-[0.2em] text-[#1C1917] uppercase shadow-[0_10px_35px_rgba(212,175,55,0.4)] transition-transform hover:scale-[1.03]"
                >
                  Shop Collection
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/seller"
                  className="inline-flex items-center gap-2 border border-[#D4AF37]/60 bg-[#070605]/70 px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#E5C158] uppercase backdrop-blur-xs transition-colors hover:bg-[#063B27]/85"
                >
                  <Store className="h-4 w-4" />
                  Seller Portal
                </Link>
              </div>
            </div>

            {/* Center: Clear Space for Centerpiece Perfume / Watch */}
            <div className="hidden lg:block lg:col-span-3" />

            {/* Right: Zayla Card View (matched to active banner, 360 spin on hover & arrow click) */}
            <div className="hidden lg:flex lg:col-span-4 justify-end [perspective:1200px]">
              <div
                className="relative w-72 overflow-hidden rounded-3xl border border-[#D4AF37]/60 bg-[#070605]/80 shadow-[0_25px_70px_-15px_rgba(212,175,55,0.45)] backdrop-blur-md transition-all duration-700 ease-in-out hover:[transform:rotateY(360deg)]"
                style={{ transform: `rotateY(${spinCount * 360}deg)` }}
              >
                <span className="absolute top-3 right-3 z-10 rounded-full border border-[#D4AF37]/50 bg-[#070605]/80 px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.2em] text-[#E5C158] uppercase backdrop-blur-xs">
                  0{activeBanner + 1} / 02
                </span>
                <img
                  src={
                    activeBanner === 0
                      ? "/images/customer/splash_image.png"
                      : "/images/seller/splash_image.jpeg"
                  }
                  alt="Zayla Showcase Card"
                  className="h-80 w-full object-cover object-top transition-all duration-700"
                />
                <div className="border-t border-[#D4AF37]/35 bg-gradient-to-b from-[#070605]/90 to-[#0D0B09] p-4 text-left">
                  <p className="font-script text-xl text-[#E5C158]">
                    {activeBanner === 0 ? "The Zayla Lifestyle" : "Zayla Horology"}
                  </p>
                  <p className="text-[10px] tracking-[0.22em] text-white/80 uppercase">
                    {activeBanner === 0
                      ? "Shopping · Hotels · Cinema · Travel"
                      : "Swiss Tourbillon · Limited Edition"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Beat 2: Scroll-Revealed Lifestyle Statement */}
        <div
          className="pointer-events-none absolute inset-x-0 z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 will-change-transform"
          style={{
            opacity: beat2Opacity,
            transform: `translateY(${beat2Y}px)`,
          }}
        >
          <p className="font-script text-3xl text-[#E5C158] drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] sm:text-4xl">
            More Than Just Shopping
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)] sm:text-5xl lg:text-6xl">
            It&apos;s a <span className="gold-gradient-text italic">Royal</span> Lifestyle.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-[#E7DFD3]/90 sm:text-base">
            Shopping · Luxury Hotels · Private Cinema · Concierge Travel
          </p>

          <div className="mx-auto mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-[#D4AF37]/35 pt-6 backdrop-blur-[2px]">
            <div>
              <p className="font-serif text-2xl font-bold text-[#E5C158]">200+</p>
              <p className="text-[11px] tracking-wider text-white/80 uppercase">Maisons</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-bold text-[#E5C158]">24h</p>
              <p className="text-[11px] tracking-wider text-white/80 uppercase">Concierge</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-bold text-[#E5C158]">100%</p>
              <p className="text-[11px] tracking-wider text-white/80 uppercase">Authentic</p>
            </div>
          </div>
        </div>

        {/* Left / Right Manual Banner Arrows */}
        <button
          type="button"
          onClick={() => switchBanner()}
          aria-label="Previous banner"
          className="absolute top-1/2 left-4 z-20 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#070605]/60 text-[#E5C158] backdrop-blur-xs transition-all hover:scale-105 hover:border-[#E5C158] hover:bg-[#063B27]/80 sm:left-8"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => switchBanner()}
          aria-label="Next banner"
          className="absolute top-1/2 right-4 z-20 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#070605]/60 text-[#E5C158] backdrop-blur-xs transition-all hover:scale-105 hover:border-[#E5C158] hover:bg-[#063B27]/80 sm:right-8"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Banner Switcher Dots */}
        <div className="absolute bottom-20 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5">
          {[0, 1].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => switchBanner(idx as 0 | 1)}
              aria-label={`Show banner ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeBanner === idx
                  ? "w-8 bg-[#E5C158] shadow-[0_0_10px_rgba(229,193,88,0.8)]"
                  : "w-2 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        {/* Scroll Progress Indicator */}
        <div className="pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] tracking-[0.32em] text-[#E5C158]/85 uppercase">
          <div className="h-9 w-px bg-white/20 overflow-hidden">
            <div
              className="w-full bg-[#E5C158] transition-all duration-75"
              style={{ height: `${Math.max(20, progress * 100)}%` }}
            />
          </div>
          <span>{progress < 0.78 ? "Scroll" : "Explore"}</span>
        </div>
      </div>
    </section>
  );
}
