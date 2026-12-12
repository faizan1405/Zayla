import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import SignatureCarousel from "@/components/SignatureCarousel";
import Reveal from "@/components/Reveal";
import WordReveal from "@/components/WordReveal";
import CinematicHero from "@/components/CinematicHero";
import { PRODUCTS } from "@/lib/data";
import { ArrowRight, Crown, Sparkles, ShieldCheck, Truck, Store } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE]">
      <Navbar />
      <CartDrawer />

      <main className="flex-1">
        {/* Scroll-Driven Cinematic Hero */}
        <CinematicHero />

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
          <Reveal variant="text">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.25em] text-[#9E7B2F] uppercase">
                  Curated Selection
                </p>
                <WordReveal
                  text="Signature Pieces"
                  as="h2"
                  className="mt-1 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl"
                />
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-[#9E7B2F] uppercase hover:text-[#1C1917]"
              >
                View All Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal variant="section" delay={120}>
            <SignatureCarousel products={PRODUCTS} />
          </Reveal>
        </section>

        {/* Shop by Category */}
        <section className="border-t border-[#C9A24D]/20 bg-[#F3EAD8]/45 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal variant="text">
              <p className="text-xs font-semibold tracking-[0.25em] text-[#9E7B2F] uppercase">
                Explore Worlds
              </p>
              <WordReveal
                text="Curated Maisons"
                as="h2"
                className="mt-1 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl"
              />
            </Reveal>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { name: "Fashion", title: "Couture & Fashion", img: "/images/products/item-1.jpeg" },
                { name: "Watches", title: "Swiss Horology", img: "/images/products/item-3.jpeg" },
                { name: "Fragrances", title: "Rare Parfums", img: "/images/products/item-5.jpeg" },
                { name: "Lifestyle", title: "VIP Lifestyle", img: "/images/products/item-8.jpeg" },
              ].map((cat, i) => (
                <Reveal key={cat.name} variant="photo" delay={i * 90}>
                  <Link
                    href={`/shop?category=${cat.name}`}
                    className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-[#C9A24D]/30 shadow-md"
                  >
                    <img
                      src={cat.img}
                      alt={cat.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/85 via-[#1C1917]/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <p className="text-[10px] tracking-[0.25em] text-[#E5C158] uppercase">
                        Explore
                      </p>
                      <h3 className="mt-0.5 font-serif text-xl font-semibold">
                        {cat.title}
                      </h3>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Zayla Lifestyle Pillars */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal variant="text">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-semibold tracking-[0.25em] text-[#9E7B2F] uppercase">
                The Zayla Ecosystem
              </p>
              <WordReveal
                text="More Than Just Shopping"
                as="h2"
                className="mt-1 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl"
              />
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Luxury Shopping", desc: "Authenticated couture, watches & fine fragrances delivered in 24h." },
              { title: "5-Star Hotels", desc: "Priority suite upgrades and private partner resort privileges." },
              { title: "Private Cinema", desc: "VIP lounge screenings and bespoke red-carpet experiences." },
              { title: "Concierge Travel", desc: "Chauffeur transfers and curated global itineraries." },
            ].map((pillar, i) => (
              <Reveal key={pillar.title} variant="section" delay={i * 90}>
                <div className="h-full rounded-2xl border border-[#C9A24D]/30 bg-white/75 p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-[#C9A24D]">
                  <span className="text-xs font-bold tracking-[0.2em] text-[#9E7B2F]">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#1C1917]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6E6254]">
                    {pillar.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Seller Portal Banner (Emerald Green Theme Preview) */}
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <Reveal variant="section">
            <div className="emerald-marble-bg relative overflow-hidden rounded-3xl border border-[#D4AF37]/40 p-8 text-white shadow-2xl sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#E5C158] uppercase">
                  <Store className="h-3.5 w-3.5" />
                  Zayla Seller Ecosystem
                </span>
                <WordReveal
                  text="Dream · Shop · Connect — Sell on Zayla"
                  as="h2"
                  className="mt-4 font-serif text-3xl font-bold sm:text-4xl"
                />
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
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
