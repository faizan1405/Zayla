"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { User, Bell, ShieldCheck, KeyRound, CheckCircle2, LogOut } from "lucide-react";

type AuthMode = "login" | "register" | "otp" | "forgot";

export default function AccountPage() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("Faizan Khan");
  const [email, setEmail] = useState("faizan@zayla.luxury");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [password, setPassword] = useState("••••••••");
  const [otp, setOtp] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "register") {
      setMode("otp");
      notify("OTP sent to your email & phone (enter any 4-6 digits).");
      return;
    }
    if (mode === "forgot") {
      notify("Password reset link sent to your email.");
      setMode("login");
      return;
    }
    setIsSignedIn(true);
    notify("Welcome back to Zayla!");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE]">
      <Navbar />
      <CartDrawer />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        {toast && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-[#C9A24D]/40 bg-[#063B27] px-4 py-3 text-sm text-[#E5C158]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {toast}
          </div>
        )}

        {!isSignedIn ? (
          <div className="mx-auto max-w-md rounded-3xl border border-[#C9A24D]/35 bg-white/85 p-8 shadow-xl">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A24D]/50 bg-[#F3EAD8]">
                <User className="h-6 w-6 text-[#9E7B2F]" />
              </div>
              <h1 className="mt-4 font-serif text-2xl font-bold text-[#1C1917]">
                {mode === "login"
                  ? "Welcome Back"
                  : mode === "register"
                  ? "Create Zayla Account"
                  : mode === "otp"
                  ? "Verify OTP"
                  : "Reset Password"}
              </h1>
              <p className="mt-1 text-xs text-[#6E6254]">
                {mode === "otp"
                  ? `Enter the verification code sent to ${phone}`
                  : "Access your orders, wishlist, addresses & VIP concierge"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {mode === "register" && (
                <>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-[#C9A24D]/35 bg-[#FAF6EE] px-4 py-2.5 text-sm focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="w-full rounded-xl border border-[#C9A24D]/35 bg-[#FAF6EE] px-4 py-2.5 text-sm focus:outline-none"
                  />
                </>
              )}

              {mode !== "otp" && (
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-[#C9A24D]/35 bg-[#FAF6EE] px-4 py-2.5 text-sm focus:outline-none"
                />
              )}

              {(mode === "login" || mode === "register") && (
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full rounded-xl border border-[#C9A24D]/35 bg-[#FAF6EE] px-4 py-2.5 text-sm focus:outline-none"
                />
              )}

              {mode === "otp" && (
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP (e.g. 123456)"
                  className="w-full rounded-xl border border-[#C9A24D]/35 bg-[#FAF6EE] px-4 py-3 text-center text-lg font-bold tracking-[0.4em] focus:outline-none"
                />
              )}

              {mode === "login" && (
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => setMode("forgot")}
                    className="text-xs font-semibold text-[#9E7B2F] hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-full gold-shimmer-bg py-3.5 text-xs font-bold tracking-[0.2em] text-white uppercase shadow-md"
              >
                {mode === "login"
                  ? "Login"
                  : mode === "register"
                  ? "Continue with OTP"
                  : mode === "otp"
                  ? "Verify & Sign In"
                  : "Send Reset Link"}
              </button>
            </form>

            <div className="mt-6 text-center text-xs text-[#6E6254]">
              {mode === "login" ? (
                <>
                  Don&apos;t have an account?{" "}
                  <button
                    onClick={() => setMode("register")}
                    className="font-semibold text-[#9E7B2F] hover:underline"
                  >
                    Sign Up
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setMode("login")}
                  className="font-semibold text-[#9E7B2F] hover:underline"
                >
                  Back to Login
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Profile Editor */}
            <div className="lg:col-span-7 rounded-2xl border border-[#C9A24D]/30 bg-white/85 p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#C9A24D]/15 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#063B27] text-[#E5C158]">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <h1 className="font-serif text-xl font-bold text-[#1C1917]">{name}</h1>
                    <p className="text-xs text-[#6E6254]">Zayla VIP Member</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsSignedIn(false)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24D]/35 px-3.5 py-1.5 text-xs font-semibold text-[#1C1917]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-[#9E7B2F] uppercase">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#C9A24D]/30 bg-[#FAF6EE] px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#9E7B2F] uppercase">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#C9A24D]/30 bg-[#FAF6EE] px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#9E7B2F] uppercase">Phone</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#C9A24D]/30 bg-[#FAF6EE] px-4 py-2.5 text-sm"
                  />
                </div>
                <button
                  onClick={() => notify("Profile updated.")}
                  className="rounded-full gold-shimmer-bg px-6 py-2.5 text-xs font-bold tracking-wider text-white uppercase"
                >
                  Save Profile
                </button>
              </div>
            </div>

            {/* Notifications */}
            <div className="lg:col-span-5 rounded-2xl border border-[#C9A24D]/30 bg-white/85 p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-[#9E7B2F]" />
                <h2 className="font-serif text-xl font-bold text-[#1C1917]">
                  Notifications
                </h2>
              </div>
              <div className="mt-4 space-y-3 text-sm">
                {[
                  { title: "VIP Offer: ROYAL20", desc: "Enjoy 20% off on luxury orders above ₹50,000.", time: "Just now" },
                  { title: "White-Glove Delivery", desc: "Express 24h courier is active in your city.", time: "2h ago" },
                  { title: "Account Secured", desc: "Two-step OTP verification is enabled.", time: "1d ago" },
                ].map((n) => (
                  <div key={n.title} className="rounded-xl border border-[#C9A24D]/20 bg-[#FAF6EE] p-3">
                    <div className="flex justify-between">
                      <span className="font-semibold text-[#1C1917]">{n.title}</span>
                      <span className="text-[11px] text-[#9E7B2F]">{n.time}</span>
                    </div>
                    <p className="mt-1 text-xs text-[#6E6254]">{n.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-2 text-xs text-[#6E6254]">
                <ShieldCheck className="h-4 w-4 text-[#063B27]" />
                <span>Protected by Zayla Concierge Security</span>
                <KeyRound className="h-3.5 w-3.5 ml-auto text-[#9E7B2F]" />
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
