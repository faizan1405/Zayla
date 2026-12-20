"use client";

import { useEffect, useState } from "react";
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
  Eye,
  EyeOff,
  LayoutDashboard,
  ShoppingCart,
  Settings,
  Trash2,
  Pencil,
  Search,
  Wallet,
  X,
  BarChart3,
  Tag,
  FileCheck,
  MessageSquare,
  Boxes,
  Users,
} from "lucide-react";
import { PRODUCTS, SELLER_ORDERS, SELLER_STATS, COUPONS, Product } from "@/lib/data";

type Tab =
  | "overview"
  | "products"
  | "inventory"
  | "orders"
  | "customers"
  | "discounts"
  | "analytics"
  | "payouts"
  | "kyc"
  | "reviews"
  | "settings";

interface SellerProduct extends Product {
  sku?: string;
  stock?: number;
  status?: "Active" | "Draft";
  seoTitle?: string;
  seoKeywords?: string;
}

const INITIAL_PAYOUTS = [
  { id: "PAY-2041", date: "10 Dec 2026", amount: "₹3,45,000", method: "HDFC •••• 4821", status: "Settled" },
  { id: "PAY-2038", date: "03 Dec 2026", amount: "₹2,18,500", method: "HDFC •••• 4821", status: "Settled" },
  { id: "PAY-2031", date: "26 Nov 2026", amount: "₹4,12,000", method: "HDFC •••• 4821", status: "Settled" },
];

export default function SellerPortalPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [showForgotMsg, setShowForgotMsg] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("atelier@zayla.luxury");
  const [password, setPassword] = useState("zayla1234");
  const [maisonName, setMaisonName] = useState("Zayla Atelier Dubai");
  const [phone, setPhone] = useState("+971 50 842 1900");
  const [taxId, setTaxId] = useState("TRN-100492817300003");

  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [sellerProducts, setSellerProducts] = useState<SellerProduct[]>(
    PRODUCTS.map((p, i) => ({
      ...p,
      sku: `ZYL-10${i + 1}`,
      stock: 12 - i,
      status: "Active",
      seoTitle: `${p.name} | ${p.brand}`,
      seoKeywords: `${p.category.toLowerCase()}, luxury, ${p.brand.toLowerCase()}`,
    }))
  );
  const [orders, setOrders] = useState(SELLER_ORDERS);
  const [payouts, setPayouts] = useState(INITIAL_PAYOUTS);
  const [discounts, setDiscounts] = useState(COUPONS);
  const [newCouponCode, setNewCouponCode] = useState("");
  const [newCouponPct, setNewCouponPct] = useState("15");
  const [kycStatus, setKycStatus] = useState<"Pending" | "Submitted" | "Verified">("Verified");
  const [kycDocName, setKycDocName] = useState("Trade_License_Zayla_Dubai.pdf");
  const [sellerReviews, setSellerReviews] = useState([
    { id: "rev-1", customer: "Aarav Mehta", product: "Aurelia Silk Trench Coat", rating: 5, text: "Exquisite silk finish and fast 24h delivery!", reply: "Thank you Aarav! Honored to serve you." },
    { id: "rev-2", customer: "Sana Khan", product: "Oud Imperial Extrait 100ml", rating: 5, text: "Long-lasting royal fragrance.", reply: "" },
  ]);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  // Filters
  const [productSearch, setProductSearch] = useState("");
  const [orderSearch, setOrderSearch] = useState("");
  const [orderFilter, setOrderFilter] = useState("All");

  // Modal state (Add / Edit)
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [fName, setFName] = useState("");
  const [fSku, setFSku] = useState("");
  const [fPrice, setFPrice] = useState("");
  const [fOriginalPrice, setFOriginalPrice] = useState("");
  const [fStock, setFStock] = useState("10");
  const [fCategory, setFCategory] = useState<Product["category"]>("Watches");
  const [fStatus, setFStatus] = useState<"Active" | "Draft">("Active");
  const [fDesc, setFDesc] = useState("");
  const [fSeoTitle, setFSeoTitle] = useState("");
  const [fSeoKeywords, setFSeoKeywords] = useState("");
  const [fImage, setFImage] = useState("/images/products/item-1.jpeg");
  const [fHoverImage, setFHoverImage] = useState("/images/products/item-2.jpeg");

  const [toast, setToast] = useState<string | null>(null);

  // Persist to localStorage
  useEffect(() => {
    const saved = localStorage.getItem("zayla_seller_products");
    if (saved) {
      try {
        setSellerProducts(JSON.parse(saved));
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("zayla_seller_products", JSON.stringify(sellerProducts));
  }, [sellerProducts]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const openAddModal = () => {
    setEditingId(null);
    setFName("");
    setFSku(`ZYL-${Math.floor(100 + Math.random() * 900)}`);
    setFPrice("");
    setFOriginalPrice("");
    setFStock("10");
    setFCategory("Watches");
    setFStatus("Active");
    setFDesc("");
    setFSeoTitle("");
    setFSeoKeywords("");
    setFImage("/images/products/item-1.jpeg");
    setFHoverImage("/images/products/item-2.jpeg");
    setShowProductModal(true);
  };

  const openEditModal = (p: SellerProduct) => {
    setEditingId(p.id);
    setFName(p.name);
    setFSku(p.sku || "ZYL-100");
    setFPrice(String(p.price));
    setFOriginalPrice(p.originalPrice ? String(p.originalPrice) : "");
    setFStock(String(p.stock ?? 10));
    setFCategory(p.category);
    setFStatus(p.status || "Active");
    setFDesc(p.description);
    setFSeoTitle(p.seoTitle || "");
    setFSeoKeywords(p.seoKeywords || "");
    setFImage(p.image);
    setFHoverImage(p.hoverImage || p.image);
    setShowProductModal(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: SellerProduct = {
      id: editingId || `zayla-${Date.now()}`,
      name: fName,
      sku: fSku,
      brand: maisonName,
      category: fCategory,
      price: Number(fPrice) || 45000,
      originalPrice: fOriginalPrice ? Number(fOriginalPrice) : undefined,
      stock: Number(fStock) || 0,
      status: fStatus,
      rating: 5.0,
      reviews: 1,
      badge: fStatus === "Active" ? "New" : "Draft",
      image: fImage,
      hoverImage: fHoverImage,
      description: fDesc || "Handcrafted luxury piece from Zayla partner maison.",
      seoTitle: fSeoTitle || `${fName} | ${maisonName}`,
      seoKeywords: fSeoKeywords,
      seller: maisonName,
    };

    if (editingId) {
      setSellerProducts((prev) => prev.map((p) => (p.id === editingId ? payload : p)));
      notify(`Updated "${payload.name}".`);
    } else {
      setSellerProducts((prev) => [payload, ...prev]);
      notify(`Published "${payload.name}" to Zayla catalog.`);
    }
    setShowProductModal(false);
  };

  const handleDeleteProduct = (id: string) => {
    setSellerProducts((prev) => prev.filter((p) => p.id !== id));
    notify("Product removed from catalog.");
  };

  const handleOrderStatus = (orderId: string, status: string) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    notify(`Order ${orderId} updated to ${status}.`);
  };

  const handleRequestPayout = () => {
    const next = {
      id: `PAY-${Math.floor(2050 + Math.random() * 50)}`,
      date: "Today",
      amount: "₹1,45,000",
      method: "HDFC •••• 4821",
      status: "Processing",
    };
    setPayouts((prev) => [next, ...prev]);
    notify("Payout request of ₹1,45,000 submitted.");
  };

  const filteredProducts = sellerProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      (p.sku || "").toLowerCase().includes(productSearch.toLowerCase())
  );

  const filteredOrders = orders.filter((o) => {
    const matchStatus = orderFilter === "All" || o.status === orderFilter;
    const matchQuery =
      o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customer.toLowerCase().includes(orderSearch.toLowerCase());
    return matchStatus && matchQuery;
  });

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

            <div className="mt-6 flex gap-2 rounded-full border border-[#D4AF37]/25 bg-[#063B27]/70 p-1">
              <button
                type="button"
                onClick={() => setAuthMode("login")}
                className={`flex-1 rounded-full py-2 text-xs font-semibold tracking-wider uppercase transition-all ${
                  authMode === "login"
                    ? "bg-[#D4AF37] text-[#063B27]"
                    : "text-white/75 hover:text-white"
                }`}
              >
                Partner Sign In
              </button>
              <button
                type="button"
                onClick={() => setAuthMode("register")}
                className={`flex-1 rounded-full py-2 text-xs font-semibold tracking-wider uppercase transition-all ${
                  authMode === "register"
                    ? "bg-[#D4AF37] text-[#063B27]"
                    : "text-white/75 hover:text-white"
                }`}
              >
                Become a Seller
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setIsLoggedIn(true);
              }}
              className="mt-6 space-y-4"
            >
              {authMode === "register" && (
                <div>
                  <label className="block text-xs font-semibold tracking-wider text-[#E5C158] uppercase">
                    Boutique / Maison Name
                  </label>
                  <input
                    type="text"
                    required
                    value={maisonName}
                    onChange={(e) => setMaisonName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#063B27]/80 px-4 py-3 text-sm text-white focus:border-[#E5C158] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold tracking-wider text-[#E5C158] uppercase">
                  Partner Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#063B27]/80 px-4 py-3 text-sm text-white focus:border-[#E5C158] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wider text-[#E5C158] uppercase">
                  Password
                </label>
                <div className="relative mt-1.5">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#063B27]/80 px-4 py-3 pr-11 text-sm text-white focus:border-[#E5C158] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-white/60 hover:text-[#E5C158]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {authMode === "login" && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowForgotMsg(true)}
                    className="text-xs font-semibold text-[#E5C158] hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              {showForgotMsg && (
                <p className="rounded-xl bg-[#0A4D33] px-3 py-2 text-xs text-[#E5C158]">
                  Password reset instructions sent to {email}.
                </p>
              )}

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-[#D4AF37] py-3.5 text-xs font-bold tracking-[0.2em] text-[#063B27] uppercase shadow-lg transition-transform hover:scale-[1.01] hover:bg-[#E5C158]"
              >
                {authMode === "login" ? "Enter Seller Dashboard" : "Create Partner Account"}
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
    <div className="emerald-marble-bg min-h-screen text-white flex flex-col">
      <header className="border-b border-[#D4AF37]/25 bg-[#032216]/85 backdrop-blur-md">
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
                {maisonName}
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

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6 lg:flex-row lg:px-8">
        <aside className="w-full shrink-0 lg:w-56">
          <nav className="flex gap-2 overflow-x-auto lg:flex-col">
            {[
              { id: "overview", label: "Overview", icon: LayoutDashboard },
              { id: "products", label: `Products (${sellerProducts.length})`, icon: Package },
              { id: "inventory", label: "Inventory", icon: Boxes },
              { id: "orders", label: `Orders (${orders.length})`, icon: ShoppingCart },
              { id: "customers", label: "Customers", icon: Users },
              { id: "discounts", label: "Discounts", icon: Tag },
              { id: "analytics", label: "Analytics", icon: BarChart3 },
              { id: "payouts", label: "Payouts", icon: Wallet },
              { id: "kyc", label: "KYC Docs", icon: FileCheck },
              { id: "reviews", label: "Reviews", icon: MessageSquare },
              { id: "settings", label: "Store Settings", icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as Tab)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-all ${
                    active
                      ? "bg-[#D4AF37] text-[#063B27] shadow-md"
                      : "bg-[#042A1B]/70 text-white/80 hover:bg-[#0A4D33] hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 min-w-0">
          {toast && (
            <div className="mb-6 flex items-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-[#0A4D33] px-4 py-3 text-sm text-[#E5C158]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {toast}
            </div>
          )}

          {activeTab === "overview" && (
            <div>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h1 className="font-serif text-3xl font-bold text-white">
                    Maison Overview
                  </h1>
                  <p className="mt-1 text-sm text-white/70">
                    Real-time performance for {maisonName}.
                  </p>
                </div>
                <button
                  onClick={openAddModal}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-bold tracking-[0.18em] text-[#063B27] uppercase shadow-lg hover:bg-[#E5C158]"
                >
                  <Plus className="h-4 w-4" />
                  Add Product
                </button>
              </div>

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
            </div>
          )}

          {activeTab === "products" && (
            <div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h1 className="font-serif text-2xl font-bold text-white">
                  Product Catalog
                </h1>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#E5C158]" />
                    <input
                      type="text"
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      placeholder="Search name or SKU..."
                      className="rounded-full border border-[#D4AF37]/30 bg-[#042A1B] py-2 pr-4 pl-9 text-xs text-white placeholder:text-white/45 focus:outline-none"
                    />
                  </div>
                  <button
                    onClick={openAddModal}
                    className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#063B27] uppercase"
                  >
                    <Plus className="h-4 w-4" />
                    Add Product
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-4 rounded-2xl border border-[#D4AF37]/25 bg-[#042A1B]/75 p-4"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-16 w-16 rounded-xl object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="truncate font-serif text-base font-semibold text-white">
                          {p.name}
                        </p>
                        <span className="rounded-full bg-[#0A4D33] px-2 py-0.5 text-[10px] font-semibold text-[#E5C158]">
                          {p.status || "Active"}
                        </span>
                      </div>
                      <p className="text-xs text-white/60">
                        {p.category} · SKU: {p.sku || "ZYL"} · Stock: {p.stock ?? 10}
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#E5C158]">
                        ₹{p.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <button
                        onClick={() => openEditModal(p)}
                        aria-label="Edit product"
                        className="rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-[#E5C158]"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(p.id)}
                        aria-label="Delete product"
                        className="rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "inventory" && (
            <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#042A1B]/75 p-6">
              <h1 className="font-serif text-2xl font-bold text-[#E5C158]">
                Inventory &amp; Stock Control
              </h1>
              <p className="mt-1 text-xs text-white/65">
                Update live unit counts across your Zayla listings.
              </p>
              <div className="mt-5 space-y-3">
                {sellerProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#063B27]/65 p-3.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={p.image} alt={p.name} className="h-12 w-12 rounded-lg object-cover" />
                      <div className="min-w-0">
                        <p className="truncate font-serif text-sm font-semibold text-white">{p.name}</p>
                        <p className="text-xs text-white/60">SKU: {p.sku || "ZYL"}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setSellerProducts((prev) =>
                            prev.map((item) =>
                              item.id === p.id ? { ...item, stock: Math.max(0, (item.stock ?? 10) - 1) } : item
                            )
                          );
                        }}
                        className="h-8 w-8 rounded-lg border border-[#D4AF37]/40 bg-[#042A1B] text-sm font-bold text-[#E5C158]"
                      >
                        -
                      </button>
                      <span className="w-10 text-center text-sm font-bold text-white">
                        {p.stock ?? 10}
                      </span>
                      <button
                        onClick={() => {
                          setSellerProducts((prev) =>
                            prev.map((item) =>
                              item.id === p.id ? { ...item, stock: (item.stock ?? 10) + 1 } : item
                            )
                          );
                        }}
                        className="h-8 w-8 rounded-lg border border-[#D4AF37]/40 bg-[#042A1B] text-sm font-bold text-[#E5C158]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "discounts" && (
            <div className="space-y-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newCouponCode.trim()) return;
                  setDiscounts((prev) => [
                    {
                      code: newCouponCode.trim().toUpperCase(),
                      discountPercent: Number(newCouponPct) || 10,
                      minOrder: 5000,
                      description: "Seller promotional coupon",
                      active: true,
                    },
                    ...prev,
                  ]);
                  notify(`Coupon ${newCouponCode.toUpperCase()} created.`);
                  setNewCouponCode("");
                }}
                className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#D4AF37]/25 bg-[#042A1B]/75 p-5"
              >
                <input
                  type="text"
                  required
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value)}
                  placeholder="Coupon Code (e.g. EID25)"
                  className="flex-1 min-w-[180px] rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-4 py-2.5 text-sm text-white uppercase focus:outline-none"
                />
                <input
                  type="number"
                  required
                  value={newCouponPct}
                  onChange={(e) => setNewCouponPct(e.target.value)}
                  placeholder="Discount %"
                  className="w-28 rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-4 py-2.5 text-sm text-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-xs font-bold text-[#063B27] uppercase"
                >
                  Create Coupon
                </button>
              </form>

              <div className="grid gap-4 sm:grid-cols-2">
                {discounts.map((d) => (
                  <div
                    key={d.code}
                    className="flex items-center justify-between rounded-2xl border border-[#D4AF37]/30 bg-[#042A1B]/75 p-5"
                  >
                    <div>
                      <p className="font-serif text-xl font-bold text-[#E5C158]">{d.code}</p>
                      <p className="text-xs text-white/70">{d.discountPercent}% OFF · {d.description}</p>
                    </div>
                    <button
                      onClick={() =>
                        setDiscounts((prev) =>
                          prev.map((x) => (x.code === d.code ? { ...x, active: !x.active } : x))
                        )
                      }
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                        d.active ? "bg-[#0A4D33] text-[#E5C158]" : "bg-white/10 text-white/50"
                      }`}
                    >
                      {d.active ? "Active" : "Paused"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#042A1B]/75 p-6">
              <h1 className="font-serif text-2xl font-bold text-[#E5C158]">
                Sales Analytics (Last 7 Days)
              </h1>
              <div className="mt-8 flex h-52 items-end gap-3 border-b border-white/10 pb-2">
                {[
                  { day: "Mon", val: 45, amt: "₹1.2L" },
                  { day: "Tue", val: 68, amt: "₹1.9L" },
                  { day: "Wed", val: 52, amt: "₹1.5L" },
                  { day: "Thu", val: 84, amt: "₹2.4L" },
                  { day: "Fri", val: 92, amt: "₹2.8L" },
                  { day: "Sat", val: 100, amt: "₹3.1L" },
                  { day: "Sun", val: 76, amt: "₹2.1L" },
                ].map((bar) => (
                  <div key={bar.day} className="flex flex-1 flex-col items-center gap-2">
                    <span className="text-[10px] font-semibold text-[#E5C158]">{bar.amt}</span>
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-[#9E7B2F] to-[#E5C158]"
                      style={{ height: `${bar.val}%` }}
                    />
                    <span className="text-xs text-white/70">{bar.day}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "kyc" && (
            <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#042A1B]/75 p-6 max-w-xl">
              <div className="flex items-center justify-between">
                <h1 className="font-serif text-2xl font-bold text-[#E5C158]">
                  Seller KYC &amp; Verification
                </h1>
                <span className="rounded-full bg-[#0A4D33] border border-[#D4AF37]/40 px-3 py-1 text-xs font-semibold text-[#E5C158]">
                  {kycStatus}
                </span>
              </div>
              <p className="mt-2 text-sm text-white/70">
                Current Document: <span className="font-semibold text-white">{kycDocName}</span>
              </p>
              <label className="mt-5 flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#D4AF37]/45 bg-[#063B27]/60 p-6 cursor-pointer hover:border-[#E5C158]">
                <FileCheck className="h-8 w-8 text-[#E5C158]" />
                <span className="text-xs font-semibold text-[#E5C158]">
                  Upload Updated Trade License / GST / Passport
                </span>
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      setKycDocName(f.name);
                      setKycStatus("Submitted");
                      notify("KYC document submitted for verification.");
                    }
                  }}
                />
              </label>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-4">
              {sellerReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-[#D4AF37]/25 bg-[#042A1B]/75 p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-white">
                      {rev.customer} · <span className="text-[#E5C158]">{rev.product}</span>
                    </p>
                    <span className="text-xs font-bold text-[#E5C158]">{rev.rating} ★</span>
                  </div>
                  <p className="mt-2 text-sm text-white/80">{rev.text}</p>
                  {rev.reply ? (
                    <p className="mt-3 rounded-xl bg-[#063B27] px-3.5 py-2 text-xs text-[#E5C158]">
                      Your Reply: {rev.reply}
                    </p>
                  ) : (
                    <div className="mt-3 flex gap-2">
                      <input
                        type="text"
                        value={replyDrafts[rev.id] || ""}
                        onChange={(e) =>
                          setReplyDrafts((prev) => ({ ...prev, [rev.id]: e.target.value }))
                        }
                        placeholder="Write a reply to customer..."
                        className="flex-1 rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-3 py-2 text-xs text-white focus:outline-none"
                      />
                      <button
                        onClick={() => {
                          const txt = replyDrafts[rev.id]?.trim();
                          if (!txt) return;
                          setSellerReviews((prev) =>
                            prev.map((r) => (r.id === rev.id ? { ...r, reply: txt } : r))
                          );
                          notify("Reply posted.");
                        }}
                        className="rounded-xl bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#063B27]"
                      >
                        Reply
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === "orders" && (
            <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#042A1B]/75 p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h1 className="font-serif text-2xl font-bold text-[#E5C158]">
                  Manage Orders
                </h1>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search order or customer..."
                    className="rounded-full border border-[#D4AF37]/30 bg-[#063B27] px-4 py-1.5 text-xs text-white placeholder:text-white/45 focus:outline-none"
                  />
                  <select
                    value={orderFilter}
                    onChange={(e) => setOrderFilter(e.target.value)}
                    className="rounded-full border border-[#D4AF37]/30 bg-[#063B27] px-3 py-1.5 text-xs text-[#E5C158] focus:outline-none"
                  >
                    <option value="All">All Status</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </div>
              </div>

              <div className="mt-5 overflow-x-auto">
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
                    {filteredOrders.map((order) => (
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
                          <select
                            value={order.status}
                            onChange={(e) => handleOrderStatus(order.id, e.target.value)}
                            className="rounded-full border border-[#D4AF37]/40 bg-[#063B27] px-3 py-1 text-xs font-semibold text-[#E5C158] focus:outline-none"
                          >
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "customers" && (
            <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#042A1B]/75 p-6">
              <h1 className="font-serif text-2xl font-bold text-[#E5C158]">
                Boutique Customers
              </h1>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs text-white/60 uppercase">
                      <th className="pb-3">Customer</th>
                      <th className="pb-3">Orders</th>
                      <th className="pb-3">Total Spend</th>
                      <th className="pb-3">Tier</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {[
                      { name: "Aarav Mehta", orders: 4, spend: "₹1,42,500", tier: "VIP Gold" },
                      { name: "Sana Khan", orders: 3, spend: "₹84,900", tier: "VIP Gold" },
                      { name: "Rohan Kapoor", orders: 2, spend: "₹1,25,000", tier: "Royal" },
                      { name: "Zoya Siddiqui", orders: 5, spend: "₹2,18,000", tier: "Royal" },
                    ].map((c) => (
                      <tr key={c.name}>
                        <td className="py-3 font-medium text-white">{c.name}</td>
                        <td className="py-3 text-white/80">{c.orders}</td>
                        <td className="py-3 font-semibold text-[#E5C158]">{c.spend}</td>
                        <td className="py-3">
                          <span className="rounded-full bg-[#0A4D33] px-2.5 py-0.5 text-xs text-[#E5C158]">
                            {c.tier}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "payouts" && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#042A1B]/75 p-5">
                  <p className="text-xs text-white/65 uppercase">Gross Sales</p>
                  <p className="mt-2 font-serif text-2xl font-bold text-white">₹1,61,111</p>
                </div>
                <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#042A1B]/75 p-5">
                  <p className="text-xs text-white/65 uppercase">Zayla Commission (10%)</p>
                  <p className="mt-2 font-serif text-2xl font-bold text-red-300">-₹16,111</p>
                </div>
                <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#042A1B]/75 p-5">
                  <p className="text-xs text-white/65 uppercase">Net Seller Payable</p>
                  <p className="mt-2 font-serif text-2xl font-bold text-[#E5C158]">₹1,45,000</p>
                </div>
              </div>
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#D4AF37]/30 bg-[#042A1B]/75 p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs tracking-wider text-white/65 uppercase">
                    Available for Payout
                  </p>
                  <p className="mt-1 font-serif text-3xl font-bold text-[#E5C158]">
                    ₹1,45,000
                  </p>
                  <p className="mt-1 text-xs text-white/60">
                    Bank: HDFC •••• 4821 · Next auto-settlement: Monday
                  </p>
                </div>
                <button
                  onClick={handleRequestPayout}
                  className="rounded-full bg-[#D4AF37] px-6 py-3 text-xs font-bold tracking-wider text-[#063B27] uppercase hover:bg-[#E5C158]"
                >
                  Request Payout
                </button>
              </div>

              <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#042A1B]/75 p-6">
                <h2 className="font-serif text-xl font-semibold text-[#E5C158]">
                  Settlement History
                </h2>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-xs text-white/60 uppercase">
                        <th className="pb-3">Payout ID</th>
                        <th className="pb-3">Date</th>
                        <th className="pb-3">Method</th>
                        <th className="pb-3">Amount</th>
                        <th className="pb-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {payouts.map((p) => (
                        <tr key={p.id}>
                          <td className="py-3 font-medium text-[#E5C158]">{p.id}</td>
                          <td className="py-3 text-white/80">{p.date}</td>
                          <td className="py-3 text-white/80">{p.method}</td>
                          <td className="py-3 font-semibold">{p.amount}</td>
                          <td className="py-3">
                            <span className="rounded-full bg-[#0A4D33] px-2.5 py-0.5 text-xs text-[#E5C158]">
                              {p.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#042A1B]/75 p-6 max-w-xl">
              <h1 className="font-serif text-2xl font-bold text-[#E5C158]">
                Store Settings
              </h1>
              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold tracking-wider text-[#E5C158] uppercase">
                    Maison Name
                  </label>
                  <input
                    type="text"
                    value={maisonName}
                    onChange={(e) => setMaisonName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-4 py-2.5 text-sm text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-wider text-[#E5C158] uppercase">
                    Partner Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-4 py-2.5 text-sm text-white focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-[#E5C158] uppercase">
                      Concierge Phone
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-4 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-[#E5C158] uppercase">
                      Tax / TRN ID
                    </label>
                    <input
                      type="text"
                      value={taxId}
                      onChange={(e) => setTaxId(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-4 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  onClick={() => notify("Store settings saved.")}
                  className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-xs font-bold tracking-wider text-[#063B27] uppercase hover:bg-[#E5C158]"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add / Edit Product Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs overflow-y-auto">
          <div className="w-full max-w-lg rounded-2xl border border-[#D4AF37]/40 bg-[#042A1B] p-6 text-white shadow-2xl my-8">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-bold text-[#E5C158]">
                {editingId ? "Edit Luxury Piece" : "List New Luxury Piece"}
              </h3>
              <button
                onClick={() => setShowProductModal(false)}
                className="rounded-full p-1 text-white/60 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-4 space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#D4AF37]/45 bg-[#063B27]/60 p-3 text-center cursor-pointer hover:border-[#E5C158]">
                  <img
                    src={fImage}
                    alt="Primary"
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                  <span className="text-[11px] font-semibold text-[#E5C158]">
                    Upload Primary Photo
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) setFImage(URL.createObjectURL(f));
                    }}
                  />
                </label>

                <label className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#D4AF37]/45 bg-[#063B27]/60 p-3 text-center cursor-pointer hover:border-[#E5C158]">
                  <img
                    src={fHoverImage}
                    alt="Hover"
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                  <span className="text-[11px] font-semibold text-[#E5C158]">
                    Upload Hover Photo
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) setFHoverImage(URL.createObjectURL(f));
                    }}
                  />
                </label>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={fName}
                  onChange={(e) => setFName(e.target.value)}
                  placeholder="Product Name"
                  className="col-span-2 rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none"
                />
                <input
                  type="text"
                  value={fSku}
                  onChange={(e) => setFSku(e.target.value)}
                  placeholder="SKU"
                  className="rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-3 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <input
                  type="number"
                  required
                  value={fPrice}
                  onChange={(e) => setFPrice(e.target.value)}
                  placeholder="Price (INR)"
                  className="rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-3 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none"
                />
                <input
                  type="number"
                  value={fOriginalPrice}
                  onChange={(e) => setFOriginalPrice(e.target.value)}
                  placeholder="MRP (Optional)"
                  className="rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-3 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none"
                />
                <input
                  type="number"
                  required
                  value={fStock}
                  onChange={(e) => setFStock(e.target.value)}
                  placeholder="Stock"
                  className="rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-3 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={fCategory}
                  onChange={(e) => setFCategory(e.target.value as Product["category"])}
                  className="rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-3 py-2.5 text-sm text-white focus:outline-none"
                >
                  <option value="Fashion">Fashion</option>
                  <option value="Watches">Watches</option>
                  <option value="Fragrances">Fragrances</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Lifestyle">Lifestyle</option>
                </select>
                <select
                  value={fStatus}
                  onChange={(e) => setFStatus(e.target.value as "Active" | "Draft")}
                  className="rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-3 py-2.5 text-sm text-white focus:outline-none"
                >
                  <option value="Active">Status: Active</option>
                  <option value="Draft">Status: Draft</option>
                </select>
              </div>

              <textarea
                rows={2}
                value={fDesc}
                onChange={(e) => setFDesc(e.target.value)}
                placeholder="Luxury product description..."
                className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none"
              />

              <input
                type="text"
                value={fSeoTitle}
                onChange={(e) => setFSeoTitle(e.target.value)}
                placeholder="SEO Title (e.g. Sovereign Chronograph | Zayla)"
                className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none"
              />

              <input
                type="text"
                value={fSeoKeywords}
                onChange={(e) => setFSeoKeywords(e.target.value)}
                placeholder="SEO Keywords (e.g. luxury watch, 18k gold, swiss)"
                className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#063B27] px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none"
              />

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="rounded-full px-4 py-2 text-xs font-semibold text-white/70 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#D4AF37] px-6 py-2 text-xs font-bold text-[#063B27] uppercase"
                >
                  {editingId ? "Save Changes" : "Publish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
