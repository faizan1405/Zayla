"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { X, Plus, Minus, Trash2, ShoppingBag, Tag } from "lucide-react";
import { useState } from "react";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    discountAmount,
  } = useCart();
  const [couponInput, setCouponInput] = useState("");
  const [couponMsg, setCouponMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleApply = () => {
    const res = applyCoupon(couponInput);
    setCouponMsg(res.message);
  };

  const finalTotal = Math.max(0, subtotal - discountAmount);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-[#FAF6EE] shadow-2xl border-l border-[#C9A24D]/30">
        <div className="flex items-center justify-between border-b border-[#C9A24D]/20 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#9E7B2F]" />
            <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
              Your Zayla Bag
            </h2>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="rounded-full p-1.5 text-[#6E6254] hover:bg-[#F3EAD8]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-12 w-12 text-[#C9A24D]/50 mb-3" />
              <p className="font-serif text-lg text-[#1C1917]">Your bag is empty</p>
              <p className="mt-1 text-sm text-[#6E6254]">
                Explore our curated luxury collections to add items.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-4 rounded-xl border border-[#C9A24D]/20 bg-white/75 p-3"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-20 rounded-lg object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-medium tracking-wider text-[#9E7B2F] uppercase">
                        {product.brand}
                      </p>
                      <h4 className="font-serif text-sm font-semibold text-[#1C1917]">
                        {product.name}
                      </h4>
                      <p className="mt-0.5 text-sm font-semibold text-[#1C1917]">
                        ₹{product.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-[#C9A24D]/30 bg-[#FAF6EE] px-2 py-0.5">
                        <button
                          onClick={() => updateQuantity(product.id, -1)}
                          className="p-0.5 text-[#1C1917] hover:text-[#9E7B2F]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="text-xs font-semibold">{quantity}</span>
                        <button
                          onClick={() => updateQuantity(product.id, 1)}
                          className="p-0.5 text-[#1C1917] hover:text-[#9E7B2F]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="text-[#6E6254] hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Coupon Box */}
              <div className="rounded-xl border border-[#C9A24D]/25 bg-white/75 p-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#9E7B2F] uppercase">
                  <Tag className="h-3.5 w-3.5" />
                  <span>Promo Coupon (Try ZAYLA10 / ROYAL20)</span>
                </div>
                {appliedCoupon ? (
                  <div className="mt-2 flex items-center justify-between rounded-lg bg-[#063B27]/10 px-3 py-2 text-xs font-semibold text-[#063B27]">
                    <span>
                      {appliedCoupon.code} (-{appliedCoupon.discountPercent}%)
                    </span>
                    <button onClick={removeCoupon} className="text-red-600 hover:underline">
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="mt-2 flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Enter code"
                      className="flex-1 rounded-lg border border-[#C9A24D]/35 bg-[#FAF6EE] px-3 py-1.5 text-xs uppercase focus:outline-none"
                    />
                    <button
                      onClick={handleApply}
                      className="rounded-lg bg-[#1C1917] px-3 py-1.5 text-xs font-semibold text-[#E5C158]"
                    >
                      Apply
                    </button>
                  </div>
                )}
                {couponMsg && <p className="mt-1.5 text-[11px] text-[#6E6254]">{couponMsg}</p>}
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#C9A24D]/20 bg-white/60 px-6 py-5">
            <div className="space-y-1 text-sm text-[#6E6254]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#063B27] font-medium">
                  <span>Coupon Discount</span>
                  <span>-₹{discountAmount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between pt-1 border-t border-[#C9A24D]/15 font-serif text-lg font-bold text-[#1C1917]">
                <span>Total</span>
                <span>₹{finalTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              onClick={() => setIsOpen(false)}
              className="mt-4 block w-full rounded-full gold-shimmer-bg py-3 text-center text-xs font-bold tracking-[0.2em] text-white uppercase shadow-md transition-transform hover:scale-[1.01]"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
