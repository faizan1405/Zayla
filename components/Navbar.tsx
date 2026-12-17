"use client";

import Link from "next/link";
import { Crown, ShoppingBag, Store, Menu, X, MapPin } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { totalItems, setIsOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [city, setCity] = useState("Dubai");
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("zayla_delivery_city");
    if (saved) setCity(saved);
  }, []);

  const detectLocation = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      () => {
        setCity("Current Location");
        localStorage.setItem("zayla_delivery_city", "Current Location");
        setLocating(false);
      },
      () => setLocating(false),
      { timeout: 5000 }
    );
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#C9A24D]/25 bg-[#FAF6EE]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24D]/50 bg-gradient-to-br from-[#F3EAD8] to-[#E5D3A7] shadow-sm transition-transform group-hover:scale-105">
            <Crown className="h-5 w-5 text-[#9E7B2F]" />
          </div>
          <div className="leading-none">
            <span className="font-serif text-2xl font-bold tracking-[0.18em] gold-gradient-text">
              ZAYLA
            </span>
            <p className="text-[9px] font-medium tracking-[0.3em] text-[#6E6254] uppercase">
              Luxury · Shopping
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium tracking-wide text-[#1C1917] transition-colors hover:text-[#9E7B2F]"
          >
            Home
          </Link>
          <Link
            href="/shop"
            className="text-sm font-medium tracking-wide text-[#1C1917] transition-colors hover:text-[#9E7B2F]"
          >
            Collections
          </Link>
          <Link
            href="/shop?category=Watches"
            className="text-sm font-medium tracking-wide text-[#1C1917] transition-colors hover:text-[#9E7B2F]"
          >
            Watches
          </Link>
          <Link
            href="/shop?category=Fragrances"
            className="text-sm font-medium tracking-wide text-[#1C1917] transition-colors hover:text-[#9E7B2F]"
          >
            Fragrances
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={detectLocation}
            title="Detect delivery location"
            className="hidden items-center gap-1.5 rounded-full border border-[#C9A24D]/35 bg-white/75 px-3 py-1.5 text-[11px] font-medium text-[#1C1917] transition-colors hover:border-[#9E7B2F] lg:inline-flex"
          >
            <MapPin className="h-3.5 w-3.5 text-[#9E7B2F]" />
            <span>{locating ? "Locating..." : city}</span>
          </button>
          <Link
            href="/seller"
            className="hidden items-center gap-2 rounded-full border border-[#063B27]/30 bg-[#063B27] px-4 py-2 text-xs font-semibold tracking-wider text-[#E5C158] uppercase shadow-sm transition-all hover:bg-[#0A4D33] sm:inline-flex"
          >
            <Store className="h-3.5 w-3.5" />
            Seller Login
          </Link>

          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open shopping bag"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24D]/40 bg-white/80 text-[#1C1917] transition-colors hover:border-[#9E7B2F] hover:bg-[#F3EAD8]"
          >
            <ShoppingBag className="h-4.5 w-4.5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#C9A24D] text-[11px] font-bold text-white shadow">
                {totalItems}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24D]/30 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[#C9A24D]/20 bg-[#FAF6EE] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link href="/" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-1">
              Home
            </Link>
            <Link href="/shop" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-1">
              Collections
            </Link>
            <button
              type="button"
              onClick={detectLocation}
              className="inline-flex items-center gap-2 text-left text-sm font-medium text-[#9E7B2F] py-1"
            >
              <MapPin className="h-4 w-4" />
              <span>{locating ? "Locating..." : `Deliver to: ${city}`}</span>
            </button>
            <Link
              href="/seller"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#063B27] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#E5C158] uppercase"
            >
              <Store className="h-3.5 w-3.5" />
              Seller Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
