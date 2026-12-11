import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/data";
import { ArrowRight, Crown, Sparkles, ShieldCheck, Truck, Store } from "lucide-react";

export default function Home() {
  const featured = PRODUCTS.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE]">
      <Navbar />
      <CartDrawer />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#C9A24D]/25">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/40 bg-[#F3EAD8]/80 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#9E7B2F] uppercase">
                <Crown className="h-3.5 w-3.5" />
                Luxury · Shopping
              </div>

              <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.12] text-[#1C1917] sm:text-5xl lg:text-6xl">
                Luxury shopping,{" "}
                <span className="gold-gradient-text italic font-normal">
                  delivered
                </span>{" "}
                to your door.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#574E44] sm:text-lg">
                Experience the Zayla boutique online — curated couture, Swiss
                timepieces, rare oud fragrances, and VIP lifestyle privileges
                crafted with royal elegance.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-full gold-shimmer-bg px-7 py-3.5 text-xs font-bold tracking-[0.2em] text-white uppercase shadow-md transition-transform hover:scale-[1.02]"
                >
                  Explore Collection
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/seller"
                  className="inline-flex items-center gap-2 rounded-full border border-[#063B27]/30 bg-[#063B27] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#E5C158] uppercase shadow-sm transition-colors hover:bg-[#0A4D33]"
                >
                  <Store className="h-4 w-4" />
                  Seller Portal
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#C9A24D]/20 pt-6 max-w-lg">
                <div>
                  <p className="font-serif text-2xl font-bold text-[#1C1917]">200+</p>
                  <p className="text-xs text-[#6E6254]">Luxury Maisons</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#1C1917]">24h</p>
                  <p className="text-xs text-[#6E6254]">Concierge Delivery</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#1C1917]">100%</p>
                  <p className="text-xs text-[#6E6254]">Authenticated</p>
                </div>
              </div>
            </div>

            {/* Hero Visual from Customer APK */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border-2 border-[#C9A24D]/40 bg-[#F3EAD8] shadow-2xl">
                <img
                  src="/images/customer/splash_image.png"
                  alt="Zayla Luxury Shopping"
                  className="h-[480px] w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1917]/85 via-[#1C1917]/30 to-transparent p-6 text-white">
                  <p className="font-script text-2xl text-[#E5C158]">
                    The Zayla Lifestyle
                  </p>
                  <p className="text-xs tracking-wider text-white/85 uppercase">
                    Shopping · Hotels · Cinema · Travel
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Strip */}
        <section className="border-b border-[#C9A24D]/20 bg-[#F3EAD8]/60">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:grid-cols-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-[#9E7B2F]" />
              <div>
                <p className="text-sm font-semibold text-[#1C1917]">Certified Authenticity</p>
                <p className="text-xs text-[#6E6254]">Every piece verified by Zayla experts</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Truck className="h-6 w-6 text-[#9E7B2F]" />
              <div>
                <p className="text-sm font-semibold text-[#1C1917]">White-Glove Delivery</p>
                <p className="text-xs text-[#6E6254]">Insured express courier worldwide</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Sparkles className="h-6 w-6 text-[#9E7B2F]" />
              <div>
                <p className="text-sm font-semibold text-[#1C1917]">VIP Concierge</p>
                <p className="text-xs text-[#6E6254]">Personal styling & private bookings</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Collection */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] text-[#9E7B2F] uppercase">
                Curated Selection
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
                Signature Pieces
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-[#9E7B2F] uppercase hover:text-[#1C1917]"
            >
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Seller Portal Banner (Emerald Green Theme Preview) */}
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="emerald-marble-bg relative overflow-hidden rounded-3xl border border-[#D4AF37]/40 p-8 text-white shadow-2xl sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#E5C158] uppercase">
                  <Store className="h-3.5 w-3.5" />
                  Zayla Seller Ecosystem
                </span>
                <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
                  Dream · Shop · Connect —{" "}
                  <span className="text-[#E5C158]">Sell on Zayla</span>
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                  Are you a luxury boutique or designer maison? Access the
                  dedicated emerald-themed Zayla Seller Portal to manage
                  inventory, track orders, and reach high-net-worth shoppers.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Link
                  href="/seller"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3.5 text-xs font-bold tracking-[0.2em] text-[#063B27] uppercase shadow-lg transition-transform hover:scale-[1.02] hover:bg-[#E5C158]"
                >
                  Open Seller Portal
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
