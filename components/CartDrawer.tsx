"use client";

import { useCart } from "@/context/CartContext";
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeFromCart, clearCart, subtotal } =
    useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      clearCart();
      setCheckedOut(false);
      setIsOpen(false);
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-[#FAF6EE] shadow-2xl border-l border-[#C9A24D]/30">
        {/* Header */}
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

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {checkedOut ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-14 w-14 text-[#063B27] mb-3" />
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                Order Confirmed
              </h3>
              <p className="mt-2 text-sm text-[#6E6254]">
                Thank you for shopping with Zayla. Your luxury concierge is preparing your order.
              </p>
            </div>
          ) : items.length === 0 ? (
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
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOut && (
          <div className="border-t border-[#C9A24D]/20 bg-white/60 px-6 py-5">
            <div className="flex items-center justify-between text-sm text-[#6E6254]">
              <span>Subtotal</span>
              <span className="font-serif text-lg font-bold text-[#1C1917]">
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#6E6254]">
              Complimentary white-glove delivery included.
            </p>
            <button
              onClick={handleCheckout}
              className="mt-4 w-full rounded-full gold-shimmer-bg py-3 text-xs font-bold tracking-[0.2em] text-white uppercase shadow-md transition-transform hover:scale-[1.01]"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
