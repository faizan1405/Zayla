"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Crown,
  Store,
  ArrowLeft,
  Package,
  TrendingUp,
  Plus,
  LogOut,
  CheckCircle2,
} from "lucide-react";
import { PRODUCTS, SELLER_ORDERS, SELLER_STATS } from "@/lib/data";

export default function SellerPortalPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("atelier@zayla.luxury");
  const [password, setPassword] = useState("••••••••");
  const [showAddModal, setShowAddModal] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setShowAddModal(false);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  if (!isLoggedIn) {
    return (
      <div className="emerald-marble-bg min-h-screen flex flex-col justify-between p-4 sm:p-8 text-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#E5C158] uppercase hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Zayla Store
          </Link>
          <span className="text-xs tracking-[0.25em] text-white/70 uppercase">
            Zayla Seller Ecosystem
          </span>
        </div>

        <div className="mx-auto my-8 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-[#042A1B]/85 shadow-2xl backdrop-blur-md lg:grid-cols-12">
          {/* Left Visual from Seller APK */}
          <div className="relative hidden lg:col-span-6 lg:block">
            <img
              src="/images/seller/splash_image.jpeg"
              alt="Zayla Seller"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#032216] via-[#032216]/25 to-transparent p-8 flex flex-col justify-end">
              <p className="font-script text-3xl text-[#E5C158]">
                More Than Just Shopping
              </p>
              <p className="text-xs tracking-[0.25em] text-white/85 uppercase">
                Dream · Shop · Connect
              </p>
            </div>
          </div>

          {/* Right Login Form */}
          <div className="p-8 sm:p-12 lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#0A4D33]">
                <Crown className="h-5 w-5 text-[#E5C158]" />
              </div>
              <div>
                <h1 className="font-serif text-2xl font-bold tracking-[0.18em] text-[#E5C158]">
                  ZAYLA SELLER
                </h1>
                <p className="text-[10px] tracking-[0.25em] text-white/70 uppercase">
                  Boutique Partner Portal
                </p>
              </div>
            </div>

            <h2 className="mt-8 font-serif text-2xl font-semibold text-white">
              Sign in to your Maison
            </h2>
            <p className="mt-1 text-sm text-white/70">
              Manage your luxury catalog, track concierge orders, and view
              payouts.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold tracking-wider text-[#E5C158] uppercase">
                  Partner Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#063B27]/80 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#E5C158] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold tracking-wider text-[#E5C158] uppercase">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#063B27]/80 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#E5C158] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-[#D4AF37] py-3.5 text-xs font-bold tracking-[0.2em] text-[#063B27] uppercase shadow-lg transition-transform hover:scale-[1.01] hover:bg-[#E5C158]"
              >
                Enter Seller Dashboard
              </button>
            </form>
          </div>
        </div>

        <p className="text-center text-xs text-white/50">
          Zayla Seller Portal · Emerald Edition
        </p>
      </div>
    );
  }

  return (
    <div className="emerald-marble-bg min-h-screen text-white">
      {/* Top Bar */}
      <header className="border-b border-[#D4AF37]/25 bg-[#032216]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#0A4D33]">
              <Store className="h-4.5 w-4.5 text-[#E5C158]" />
            </div>
            <div>
              <span className="font-serif text-xl font-bold tracking-[0.15em] text-[#E5C158]">
                ZAYLA SELLER
              </span>
              <p className="text-[10px] tracking-[0.2em] text-white/65 uppercase">
                Zayla Atelier Dubai
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-full border border-[#D4AF37]/30 px-4 py-2 text-xs font-semibold tracking-wider text-[#E5C158] uppercase hover:bg-white/10"
            >
              View Storefront
            </Link>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {addedToast && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-[#0A4D33] px-4 py-3 text-sm text-[#E5C158]">
            <CheckCircle2 className="h-4 w-4" />
            New luxury piece submitted to Zayla catalog (mock preview).
          </div>
        )}

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-serif text-3xl font-bold text-white">
              Maison Overview
            </h1>
            <p className="mt-1 text-sm text-white/70">
              Real-time performance for your Zayla boutique.
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-bold tracking-[0.18em] text-[#063B27] uppercase shadow-lg hover:bg-[#E5C158]"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </button>
        </div>

        {/* Stats */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SELLER_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#D4AF37]/25 bg-[#042A1B]/75 p-5 shadow-md"
            >
              <div className="flex items-center justify-between text-xs text-white/65 uppercase tracking-wider">
                <span>{stat.label}</span>
                <TrendingUp className="h-4 w-4 text-[#E5C158]" />
              </div>
              <p className="mt-3 font-serif text-2xl font-bold text-white">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[#E5C158]">
                {stat.change}
              </p>
            </div>
          ))}
        </div>

        {/* Orders + Catalog */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-2xl border border-[#D4AF37]/25 bg-[#042A1B]/75 p-6">
            <h2 className="font-serif text-xl font-semibold text-[#E5C158]">
              Recent Orders
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs text-white/60 uppercase">
                    <th className="pb-3">Order</th>
                    <th className="pb-3">Customer</th>
                    <th className="pb-3">Amount</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {SELLER_ORDERS.map((order) => (
                    <tr key={order.id}>
                      <td className="py-3.5 font-medium text-[#E5C158]">
                        {order.id}
                      </td>
                      <td className="py-3.5">
                        <p className="font-medium text-white">{order.customer}</p>
                        <p className="text-xs text-white/60">{order.item}</p>
                      </td>
                      <td className="py-3.5 font-semibold">{order.amount}</td>
                      <td className="py-3.5">
                        <span className="rounded-full bg-[#0A4D33] border border-[#D4AF37]/30 px-2.5 py-1 text-[11px] font-semibold text-[#E5C158]">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#D4AF37]/25 bg-[#042A1B]/75 p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-[#E5C158]">
                Active Listings
              </h2>
              <Package className="h-5 w-5 text-[#E5C158]" />
            </div>
            <div className="mt-4 space-y-3">
              {PRODUCTS.slice(0, 4).map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#063B27]/60 p-3"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-12 w-12 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="truncate font-serif text-sm font-semibold text-white">
                      {p.name}
                    </p>
                    <p className="text-xs text-white/60">{p.category}</p>
                  </div>
                  <span className="text-sm font-bold text-[#E5C158]">
                    ₹{p.price.toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-[#D4AF37]/40 bg-[#042A1B] p-6 text-white shadow-2xl">
            <h3 className="font-serif text-xl font-bold text-[#E5C158]">
              List New Luxury Piece
            </h3>
            <form onSubmit={handleAddProduct} className="mt-4 space-y-4">
              <input
                type="text"
                required
                placeholder="Product Name"
                className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none"
              />
              <input
                type="number"
                required
                placeholder="Price (INR)"
                className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none"
              />
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-full px-4 py-2 text-xs font-semibold text-white/70 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#D4AF37] px-5 py-2 text-xs font-bold text-[#063B27] uppercase"
                >
                  Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
