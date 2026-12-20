"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { COUPONS, Coupon, Product } from "@/lib/data";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Address {
  id: string;
  label: string;
  name: string;
  phone: string;
  street: string;
  city: string;
  pincode: string;
  isDefault?: boolean;
}

export interface CustomerOrder {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  discount: number;
  couponCode?: string;
  address: Address;
  paymentMethod: string;
  status: "Confirmed" | "Packed" | "Shipped" | "Delivered" | "Cancelled" | "Return Requested";
  review?: { rating: number; text: string };
}

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  discountAmount: number;
  addresses: Address[];
  addAddress: (addr: Omit<Address, "id">) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  orders: CustomerOrder[];
  placeOrder: (address: Address, paymentMethod: string) => CustomerOrder;
  cancelOrder: (orderId: string) => void;
  requestReturn: (orderId: string) => void;
  submitOrderReview: (orderId: string, rating: number, text: string) => void;
}

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: "addr-1",
    label: "Home",
    name: "Faizan Khan",
    phone: "+91 98765 43210",
    street: "Suite 14, Royal Residency, Bandra West",
    city: "Mumbai",
    pincode: "400050",
    isDefault: true,
  },
];

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [addresses, setAddresses] = useState<Address[]>(DEFAULT_ADDRESSES);
  const [orders, setOrders] = useState<CustomerOrder[]>([]);

  useEffect(() => {
    try {
      const w = localStorage.getItem("zayla_wishlist");
      if (w) setWishlist(JSON.parse(w));
      const a = localStorage.getItem("zayla_addresses");
      if (a) setAddresses(JSON.parse(a));
      const o = localStorage.getItem("zayla_orders");
      if (o) setOrders(JSON.parse(o));
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem("zayla_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("zayla_addresses", JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem("zayla_orders", JSON.stringify(orders));
  }, [orders]);

  const addToCart = (product: Product) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.product.id === productId
            ? { ...i, quantity: Math.max(0, i.quantity + delta) }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  const applyCoupon = (code: string) => {
    const found = COUPONS.find((c) => c.code.toUpperCase() === code.trim().toUpperCase() && c.active);
    if (!found) return { ok: false, message: "Invalid or expired coupon code." };
    if (subtotal < found.minOrder) {
      return { ok: false, message: `Minimum order ₹${found.minOrder.toLocaleString("en-IN")} required.` };
    }
    setAppliedCoupon(found);
    return { ok: true, message: `${found.code} applied (${found.discountPercent}% off)!` };
  };

  const removeCoupon = () => setAppliedCoupon(null);

  const discountAmount = appliedCoupon
    ? Math.round((subtotal * appliedCoupon.discountPercent) / 100)
    : 0;

  const addAddress = (addr: Omit<Address, "id">) => {
    const next: Address = { ...addr, id: `addr-${Date.now()}` };
    setAddresses((prev) =>
      addr.isDefault ? [next, ...prev.map((a) => ({ ...a, isDefault: false }))] : [...prev, next]
    );
  };

  const deleteAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  const placeOrder = (address: Address, paymentMethod: string) => {
    const order: CustomerOrder = {
      id: `ZYL-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      items: [...items],
      total: Math.max(0, subtotal - discountAmount),
      discount: discountAmount,
      couponCode: appliedCoupon?.code,
      address,
      paymentMethod,
      status: "Confirmed",
    };
    setOrders((prev) => [order, ...prev]);
    clearCart();
    return order;
  };

  const cancelOrder = (orderId: string) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: "Cancelled" } : o)));
  };

  const requestReturn = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: "Return Requested" } : o))
    );
  };

  const submitOrderReview = (orderId: string, rating: number, text: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, review: { rating, text } } : o))
    );
  };

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        setIsOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        wishlist,
        toggleWishlist,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        discountAmount,
        addresses,
        addAddress,
        deleteAddress,
        setDefaultAddress,
        orders,
        placeOrder,
        cancelOrder,
        requestReturn,
        submitOrderReview,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
