"use client";

import Link from "next/link";
import { Crown, ShoppingBag, Store, Menu, X, MapPin, Heart, Camera, Package, User } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";
import { PRODUCTS } from "@/lib/data";

export default function Navbar() {
  const { totalItems, setIsOpen, wishlist } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [city, setCity] = useState("Dubai");
  const [locating, setLocating] = useState(false);
  const [imageSearchOpen, setImageSearchOpen] = useState(false);
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);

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
            href="/reels"
            className="text-sm font-medium tracking-wide text-[#1C1917] transition-colors hover:text-[#9E7B2F]"
          >
            Reels
          </Link>
          <Link
            href="/orders"
            className="text-sm font-medium tracking-wide text-[#1C1917] transition-colors hover:text-[#9E7B2F]"
          >
            Orders
          </Link>
          <Link
            href="/account"
            className="text-sm font-medium tracking-wide text-[#1C1917] transition-colors hover:text-[#9E7B2F]"
          >
            Account
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setImageSearchOpen(true)}
            title="Visual Image Search"
            aria-label="Visual Image Search"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A24D]/40 bg-white/80 text-[#9E7B2F] transition-colors hover:border-[#9E7B2F] hover:bg-[#F3EAD8]"
          >
            <Camera className="h-4 w-4" />
          </button>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A24D]/40 bg-white/80 text-[#1C1917] transition-colors hover:border-[#9E7B2F] hover:bg-[#F3EAD8]"
          >
            <Heart className="h-4 w-4" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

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
            <Link href="/reels" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-1">
              Shoppable Reels
            </Link>
            <Link href="/wishlist" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-1">
              Wishlist ({wishlist.length})
            </Link>
            <Link href="/orders" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-1 inline-flex items-center gap-2">
              <Package className="h-4 w-4 text-[#9E7B2F]" />
              My Orders
            </Link>
            <Link href="/account" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-1 inline-flex items-center gap-2">
              <User className="h-4 w-4 text-[#9E7B2F]" />
              Account &amp; OTP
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

      {/* Visual Image Search Modal */}
      {imageSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-[#C9A24D]/40 bg-[#FAF6EE] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#C9A24D]/20 pb-3">
              <div className="flex items-center gap-2">
                <Camera className="h-5 w-5 text-[#9E7B2F]" />
                <h3 className="font-serif text-xl font-bold text-[#1C1917]">
                  Visual Image Search
                </h3>
              </div>
              <button
                onClick={() => {
                  setImageSearchOpen(false);
                  setUploadedPreview(null);
                }}
                className="rounded-full p-1 text-[#6E6254] hover:bg-[#F3EAD8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <label className="mt-4 flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#C9A24D]/50 bg-white/70 p-6 text-center cursor-pointer hover:border-[#9E7B2F]">
              {uploadedPreview ? (
                <img
                  src={uploadedPreview}
                  alt="Search preview"
                  className="h-28 w-28 rounded-xl object-cover shadow"
                />
              ) : (
                <Camera className="h-10 w-10 text-[#C9A24D]" />
              )}
              <span className="text-xs font-semibold text-[#9E7B2F]">
                {uploadedPreview ? "Change Photo" : "Upload a photo to find matching luxury pieces"}
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setUploadedPreview(URL.createObjectURL(f));
                }}
              />
            </label>

            {uploadedPreview && (
              <div className="mt-5">
                <p className="text-xs font-semibold tracking-wider text-[#9E7B2F] uppercase">
                  Closest Zayla Matches
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {PRODUCTS.slice(0, 2).map((p) => (
                    <Link
                      key={p.id}
                      href={`/shop/${p.id}`}
                      onClick={() => setImageSearchOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl border border-[#C9A24D]/25 bg-white p-2 hover:border-[#9E7B2F]"
                    >
                      <img src={p.image} alt={p.name} className="h-12 w-12 rounded-lg object-cover" />
                      <div className="min-w-0">
                        <p className="truncate font-serif text-xs font-semibold text-[#1C1917]">{p.name}</p>
                        <p className="text-xs font-bold text-[#9E7B2F]">₹{p.price.toLocaleString("en-IN")}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
