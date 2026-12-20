"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { useCart } from "@/context/CartContext";
import { Package, RotateCcw, XCircle, Star, CheckCircle2 } from "lucide-react";

const STEPS = ["Confirmed", "Packed", "Shipped", "Delivered"];

export default function OrdersPage() {
  const { orders, cancelOrder, requestReturn, submitOrderReview } = useCart();
  const [reviewOrderId, setReviewOrderId] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewOrderId) return;
    submitOrderReview(reviewOrderId, rating, reviewText);
    setReviewOrderId(null);
    setReviewText("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE]">
      <Navbar />
      <CartDrawer />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.25em] text-[#9E7B2F] uppercase">
          Order Tracking &amp; Returns
        </p>
        <h1 className="mt-1 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
          My Zayla Orders ({orders.length})
        </h1>

        {orders.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-[#C9A24D]/25 bg-white/70 p-12 text-center">
            <Package className="mx-auto h-12 w-12 text-[#C9A24D]/50 mb-3" />
            <p className="font-serif text-xl text-[#1C1917]">No orders yet</p>
            <p className="mt-1 text-sm text-[#6E6254]">
              Place an order from the boutique to track delivery and manage returns here.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-block rounded-full gold-shimmer-bg px-7 py-3 text-xs font-bold tracking-[0.2em] text-white uppercase"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            {orders.map((order) => {
              const activeIdx = Math.max(0, STEPS.indexOf(order.status));
              return (
                <div
                  key={order.id}
                  className="rounded-2xl border border-[#C9A24D]/30 bg-white/85 p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C9A24D]/15 pb-4">
                    <div>
                      <span className="font-serif text-lg font-bold text-[#1C1917]">
                        Order {order.id}
                      </span>
                      <p className="text-xs text-[#6E6254]">
                        Placed on {order.date} · {order.paymentMethod}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="rounded-full bg-[#063B27] px-3 py-1 text-[11px] font-semibold text-[#E5C158]">
                        {order.status}
                      </span>
                      <p className="mt-1 font-serif text-lg font-bold text-[#1C1917]">
                        ₹{order.total.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>

                  {/* Tracking Timeline */}
                  {order.status !== "Cancelled" && order.status !== "Return Requested" && (
                    <div className="my-5 grid grid-cols-4 gap-2">
                      {STEPS.map((s, idx) => (
                        <div key={s} className="text-center">
                          <div
                            className={`mx-auto h-2 w-full rounded-full ${
                              idx <= activeIdx ? "bg-[#C9A24D]" : "bg-[#E7DFD3]"
                            }`}
                          />
                          <span className="mt-1.5 block text-[11px] font-medium text-[#574E44]">
                            {s}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Items */}
                  <div className="space-y-2 text-sm">
                    {order.items.map(({ product, quantity }) => (
                      <div key={product.id} className="flex items-center justify-between">
                        <span className="text-[#1C1917]">
                          {product.name} × {quantity}
                        </span>
                        <span className="font-semibold">
                          ₹{(product.price * quantity).toLocaleString("en-IN")}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#C9A24D]/15 pt-4">
                    {order.status === "Confirmed" && (
                      <button
                        onClick={() => cancelOrder(order.id)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-red-300 px-4 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Cancel Order
                      </button>
                    )}

                    {order.status !== "Cancelled" && order.status !== "Return Requested" && (
                      <button
                        onClick={() => requestReturn(order.id)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24D]/40 px-4 py-1.5 text-xs font-semibold text-[#9E7B2F] hover:bg-[#F3EAD8]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Request Return
                      </button>
                    )}

                    {!order.review ? (
                      <button
                        onClick={() => setReviewOrderId(order.id)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1917] px-4 py-1.5 text-xs font-semibold text-[#E5C158]"
                      >
                        <Star className="h-3.5 w-3.5" />
                        Write Review
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#063B27]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Reviewed ({order.review.rating}★)
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {reviewOrderId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleReview}
            className="w-full max-w-md rounded-2xl border border-[#C9A24D]/40 bg-[#FAF6EE] p-6 shadow-2xl"
          >
            <h3 className="font-serif text-xl font-bold text-[#1C1917]">
              Rate Your Zayla Experience
            </h3>
            <div className="mt-3 flex gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  className={`p-1 ${n <= rating ? "text-[#D4AF37]" : "text-gray-300"}`}
                >
                  <Star className="h-6 w-6 fill-current" />
                </button>
              ))}
            </div>
            <textarea
              required
              rows={3}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Share your thoughts on packaging, quality & delivery..."
              className="mt-4 w-full rounded-xl border border-[#C9A24D]/35 bg-white p-3 text-sm focus:outline-none"
            />
            <div className="mt-4 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setReviewOrderId(null)}
                className="px-4 py-2 text-xs font-semibold text-[#6E6254]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full gold-shimmer-bg px-6 py-2 text-xs font-bold text-white uppercase"
              >
                Submit Review
              </button>
            </div>
          </form>
        </div>
      )}

      <Footer />
    </div>
  );
}
