import Link from "next/link";
import { Crown, Store } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#C9A24D]/25 bg-[#1C1917] text-[#FAF6EE]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <Crown className="h-6 w-6 text-[#D4AF37]" />
              <span className="font-serif text-2xl font-bold tracking-[0.2em] text-[#D4AF37]">
                ZAYLA
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#CFC6B8]">
              Luxury shopping, delivered. Curated couture, Swiss horology, rare
              fragrances, and concierge lifestyle experiences — crafted for those
              who expect the extraordinary.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
              Boutique
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CFC6B8]">
              <li>
                <Link href="/shop" className="hover:text-white">
                  All Collections
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Watches" className="hover:text-white">
                  Timepieces
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Fragrances" className="hover:text-white">
                  Parfums
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Lifestyle" className="hover:text-white">
                  VIP Lifestyle
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
              Partner With Us
            </h4>
            <p className="mt-4 text-sm text-[#CFC6B8]">
              Manage your luxury storefront, inventory, and orders on the Zayla
              Seller Portal.
            </p>
            <Link
              href="/seller"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#063B27] px-4 py-2 text-xs font-semibold tracking-wider text-[#E5C158] uppercase hover:bg-[#0A4D33]"
            >
              <Store className="h-3.5 w-3.5" />
              Seller Portal
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-[#9A9082]">
          © 2026 ZAYLA Luxury Shopping. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
