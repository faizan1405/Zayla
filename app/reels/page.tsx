"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { PRODUCTS, REELS } from "@/lib/data";
import { useCart } from "@/context/CartContext";
import { Heart, MessageCircle, ShoppingBag, Play, Send, X } from "lucide-react";

export default function ReelsPage() {
  const { addToCart } = useCart();
  const [likedReels, setLikedReels] = useState<string[]>([]);
  const [openCommentsId, setOpenCommentsId] = useState<string | null>(null);
  const [commentsMap, setCommentsMap] = useState<Record<string, { user: string; text: string }[]>>(
    Object.fromEntries(REELS.map((r) => [r.id, r.comments]))
  );
  const [newComment, setNewComment] = useState("");

  const toggleLike = (id: string) => {
    setLikedReels((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAddComment = (reelId: string) => {
    if (!newComment.trim()) return;
    setCommentsMap((prev) => ({
      ...prev,
      [reelId]: [...(prev[reelId] || []), { user: "You", text: newComment.trim() }],
    }));
    setNewComment("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0D0B09] text-white">
      <Navbar />
      <CartDrawer />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.28em] text-[#E5C158] uppercase">
            Zayla Shoppable Reels
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">
            Watch, Style &amp; Shop Instantly
          </h1>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {REELS.map((reel) => {
            const product = PRODUCTS.find((p) => p.id === reel.productId) || PRODUCTS[0];
            const isLiked = likedReels.includes(reel.id);
            const comments = commentsMap[reel.id] || [];

            return (
              <div
                key={reel.id}
                className="relative flex h-[540px] flex-col justify-between overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-[#1C1917] shadow-2xl"
              >
                <img
                  src={reel.poster}
                  alt={reel.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/45" />

                {/* Top Badge */}
                <div className="relative z-10 flex items-center justify-between p-4">
                  <span className="rounded-full bg-[#063B27]/85 border border-[#D4AF37]/40 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#E5C158] uppercase">
                    {reel.tag}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-xs">
                    <Play className="h-3.5 w-3.5 fill-white text-white" />
                  </div>
                </div>

                {/* Right Action Column */}
                <div className="relative z-10 flex items-end justify-between p-4 gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#E5C158]">{reel.creator}</p>
                    <p className="mt-0.5 text-sm font-medium text-white line-clamp-2">
                      {reel.title}
                    </p>

                    {/* Tagged Product Card */}
                    <div className="mt-3 flex items-center gap-2.5 rounded-2xl border border-[#D4AF37]/40 bg-black/65 p-2.5 backdrop-blur-md">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-11 w-11 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/shop/${product.id}`}
                          className="block truncate font-serif text-xs font-semibold text-white hover:text-[#E5C158]"
                        >
                          {product.name}
                        </Link>
                        <p className="text-xs font-bold text-[#E5C158]">
                          ₹{product.price.toLocaleString("en-IN")}
                        </p>
                      </div>
                      <button
                        onClick={() => addToCart(product)}
                        className="rounded-full gold-shimmer-bg px-3 py-1.5 text-[10px] font-bold tracking-wider text-white uppercase"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-4 pb-2">
                    <button
                      onClick={() => toggleLike(reel.id)}
                      className="flex flex-col items-center gap-1"
                    >
                      <Heart
                        className={`h-6 w-6 ${
                          isLiked ? "fill-red-500 text-red-500" : "text-white"
                        }`}
                      />
                      <span className="text-[11px]">
                        {reel.likes + (isLiked ? 1 : 0)}
                      </span>
                    </button>

                    <button
                      onClick={() => setOpenCommentsId(reel.id)}
                      className="flex flex-col items-center gap-1"
                    >
                      <MessageCircle className="h-6 w-6 text-white" />
                      <span className="text-[11px]">{comments.length}</span>
                    </button>

                    <button
                      onClick={() => addToCart(product)}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D4AF37] text-[#1C1917]"
                    >
                      <ShoppingBag className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Comments Sheet */}
                {openCommentsId === reel.id && (
                  <div className="absolute inset-x-0 bottom-0 z-20 rounded-t-2xl border-t border-[#D4AF37]/40 bg-[#141210]/95 p-4 backdrop-blur-md">
                    <div className="flex items-center justify-between pb-2 border-b border-white/10">
                      <span className="text-xs font-semibold text-[#E5C158] uppercase">
                        Comments ({comments.length})
                      </span>
                      <button onClick={() => setOpenCommentsId(null)}>
                        <X className="h-4 w-4 text-white/70" />
                      </button>
                    </div>
                    <div className="my-3 max-h-36 space-y-2 overflow-y-auto text-xs">
                      {comments.map((c, idx) => (
                        <p key={idx}>
                          <span className="font-semibold text-[#E5C158]">{c.user}: </span>
                          <span className="text-white/85">{c.text}</span>
                        </p>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Add a comment..."
                        className="flex-1 rounded-full border border-[#D4AF37]/35 bg-black/50 px-3 py-1.5 text-xs text-white focus:outline-none"
                      />
                      <button
                        onClick={() => handleAddComment(reel.id)}
                        className="rounded-full bg-[#D4AF37] p-2 text-[#1C1917]"
                      >
                        <Send className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
