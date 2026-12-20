"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { useCart } from "@/context/CartContext";
import { MapPin, Plus, Trash2, CreditCard, CheckCircle2, ShieldCheck } from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    subtotal,
    discountAmount,
    appliedCoupon,
    addresses,
    addAddress,
    deleteAddress,
    setDefaultAddress,
    placeOrder,
  } = useCart();

  const [selectedAddrId, setSelectedAddrId] = useState(
    addresses.find((a) => a.isDefault)?.id || addresses[0]?.id || ""
  );
  const [paymentMethod, setPaymentMethod] = useState("UPI / Card (Razorpay)");
  const [showNewAddr, setShowNewAddr] = useState(false);
  const [label, setLabel] = useState("Office");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [placedId, setPlacedId] = useState<string | null>(null);

  const selectedAddress = addresses.find((a) => a.id === selectedAddrId) || addresses[0];
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handleAddAddr = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress({ label, name, phone, street, city, pincode, isDefault: true });
    setShowNewAddr(false);
    setName("");
    setPhone("");
    setStreet("");
    setCity("");
    setPincode("");
  };

  const handlePlaceOrder = () => {
    if (!selectedAddress || items.length === 0) return;
    const order = placeOrder(selectedAddress, paymentMethod);
    setPlacedId(order.id);
    setTimeout(() => router.push("/orders"), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE]">
      <Navbar />
      <CartDrawer />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {placedId ? (
          <div className="mx-auto max-w-md rounded-3xl border border-[#C9A24D]/40 bg-white p-10 text-center shadow-xl">
            <CheckCircle2 className="mx-auto h-16 w-16 text-[#063B27]" />
            <h1 className="mt-4 font-serif text-3xl font-bold text-[#1C1917]">
              Order Placed!
            </h1>
            <p className="mt-2 text-sm text-[#6E6254]">
              Order <span className="font-bold text-[#9E7B2F]">{placedId}</span> confirmed. Redirecting to your orders...
            </p>
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-3xl border border-[#C9A24D]/25 bg-white/70 p-12 text-center">
            <p className="font-serif text-2xl text-[#1C1917]">Your bag is empty</p>
            <Link
              href="/shop"
              className="mt-4 inline-block rounded-full gold-shimmer-bg px-7 py-3 text-xs font-bold tracking-widest text-white uppercase"
            >
              Return to Shop
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Addresses + Payment */}
            <div className="lg:col-span-7 space-y-8">
              <div className="rounded-2xl border border-[#C9A24D]/30 bg-white/80 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-[#9E7B2F]" />
                    <h2 className="font-serif text-xl font-bold text-[#1C1917]">
                      Shipping Address
                    </h2>
                  </div>
                  <button
                    onClick={() => setShowNewAddr(!showNewAddr)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#9E7B2F] uppercase hover:underline"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Address
                  </button>
                </div>

                {showNewAddr && (
                  <form onSubmit={handleAddAddr} className="mt-4 grid gap-3 rounded-xl border border-[#C9A24D]/25 bg-[#FAF6EE] p-4 sm:grid-cols-2">
                    <input required value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Label (Home/Office)" className="rounded-lg border border-[#C9A24D]/30 bg-white px-3 py-2 text-xs" />
                    <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="rounded-lg border border-[#C9A24D]/30 bg-white px-3 py-2 text-xs" />
                    <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" className="rounded-lg border border-[#C9A24D]/30 bg-white px-3 py-2 text-xs" />
                    <input required value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" className="rounded-lg border border-[#C9A24D]/30 bg-white px-3 py-2 text-xs" />
                    <input required value={street} onChange={(e) => setStreet(e.target.value)} placeholder="Street / Suite" className="sm:col-span-2 rounded-lg border border-[#C9A24D]/30 bg-white px-3 py-2 text-xs" />
                    <input required value={pincode} onChange={(e) => setPincode(e.target.value)} placeholder="PIN / Postal Code" className="rounded-lg border border-[#C9A24D]/30 bg-white px-3 py-2 text-xs" />
                    <button type="submit" className="rounded-lg bg-[#063B27] py-2 text-xs font-semibold text-[#E5C158] uppercase">
                      Save Address
                    </button>
                  </form>
                )}

                <div className="mt-4 space-y-3">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      onClick={() => {
                        setSelectedAddrId(addr.id);
                        setDefaultAddress(addr.id);
                      }}
                      className={`flex items-start justify-between rounded-xl border p-4 cursor-pointer transition-all ${
                        selectedAddress?.id === addr.id
                          ? "border-[#C9A24D] bg-[#F3EAD8]/60"
                          : "border-[#C9A24D]/20 bg-white"
                      }`}
                    >
                      <div>
                        <span className="rounded-full bg-[#1C1917] px-2.5 py-0.5 text-[10px] font-semibold text-[#E5C158] uppercase">
                          {addr.label}
                        </span>
                        <p className="mt-1.5 text-sm font-semibold text-[#1C1917]">
                          {addr.name} · {addr.phone}
                        </p>
                        <p className="text-xs text-[#6E6254]">
                          {addr.street}, {addr.city} - {addr.pincode}
                        </p>
                      </div>
                      {addresses.length > 1 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteAddress(addr.id);
                          }}
                          className="text-[#9A9082] hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#C9A24D]/30 bg-white/80 p-6">
                <div className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-[#9E7B2F]" />
                  <h2 className="font-serif text-xl font-bold text-[#1C1917]">
                    Payment Method
                  </h2>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {["UPI / Card (Razorpay)", "Apple Pay / Wallet", "Cash on Delivery"].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPaymentMethod(m)}
                      className={`rounded-xl border px-4 py-3 text-xs font-semibold transition-all ${
                        paymentMethod === m
                          ? "border-[#C9A24D] bg-[#1C1917] text-[#E5C158]"
                          : "border-[#C9A24D]/25 bg-white text-[#1C1917]"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Summary */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#C9A24D]/35 bg-white/90 p-6 shadow-lg">
                <h2 className="font-serif text-xl font-bold text-[#1C1917]">
                  Order Summary ({items.length})
                </h2>
                <div className="mt-4 space-y-3 border-b border-[#C9A24D]/20 pb-4">
                  {items.map(({ product, quantity }) => (
                    <div key={product.id} className="flex justify-between text-sm">
                      <span className="text-[#574E44]">
                        {product.name} × {quantity}
                      </span>
                      <span className="font-semibold">
                        ₹{(product.price * quantity).toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-[#6E6254]">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-[#063B27] font-medium">
                      <span>Coupon ({appliedCoupon.code})</span>
                      <span>-₹{discountAmount.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#6E6254]">
                    <span>White-Glove Delivery</span>
                    <span className="text-[#063B27] font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between border-t border-[#C9A24D]/20 pt-3 font-serif text-xl font-bold text-[#1C1917]">
                    <span>Total Payable</span>
                    <span>₹{finalTotal.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  className="mt-6 w-full rounded-full gold-shimmer-bg py-4 text-xs font-bold tracking-[0.22em] text-white uppercase shadow-lg transition-transform hover:scale-[1.01]"
                >
                  Place Luxury Order
                </button>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#6E6254]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#9E7B2F]" />
                  Encrypted &amp; Buyer Protected
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
