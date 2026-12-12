export interface Product {
  id: string;
  name: string;
  brand: string;
  category: "Fashion" | "Watches" | "Fragrances" | "Accessories" | "Lifestyle";
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  image: string;
  hoverImage?: string;
  description: string;
  seller: string;
}

export const CATEGORIES = [
  { name: "All", count: 8 },
  { name: "Fashion", count: 2 },
  { name: "Watches", count: 2 },
  { name: "Fragrances", count: 2 },
  { name: "Accessories", count: 1 },
  { name: "Lifestyle", count: 1 },
] as const;

export const PRODUCTS: Product[] = [
  {
    id: "zayla-01",
    name: "Aurelia Silk Trench Coat",
    brand: "Zayla Atelier",
    category: "Fashion",
    price: 48500,
    originalPrice: 55000,
    rating: 4.9,
    reviews: 128,
    badge: "Signature",
    image: "/images/customer/splash_image.png",
    hoverImage: "/images/customer/palace.jpg",
    description:
      "Tailored champagne-ivory silk-blend trench coat with brushed gold hardware and hand-finished lapels.",
    seller: "Zayla Atelier Dubai",
  },
  {
    id: "zayla-02",
    name: "Sovereign Chronograph 41mm",
    brand: "Maison Valerius",
    category: "Watches",
    price: 125000,
    rating: 5.0,
    reviews: 64,
    badge: "Limited",
    image: "/images/customer/podium.jpg",
    hoverImage: "/images/seller/podium.jpg",
    description:
      "18k gold-plated brushed bezel, sapphire crystal glass, and automatic Swiss movement.",
    seller: "Valerius Horology",
  },
  {
    id: "zayla-03",
    name: "Oud Imperial Extrait 100ml",
    brand: "Zayla Parfums",
    category: "Fragrances",
    price: 18900,
    originalPrice: 22000,
    rating: 4.8,
    reviews: 214,
    badge: "Bestseller",
    image: "/images/customer/palace.jpg",
    hoverImage: "/images/customer/splash.jpg",
    description:
      "Warm saffron, aged Cambodian oud, and ambergris bottled in hand-cut crystal with a 24k gold cap.",
    seller: "Zayla Parfums",
  },
  {
    id: "zayla-04",
    name: "Palace Leather Weekender",
    brand: "Zayla Atelier",
    category: "Accessories",
    price: 36000,
    rating: 4.9,
    reviews: 89,
    image: "/images/customer/background.jpg",
    hoverImage: "/images/seller/background.jpg",
    description:
      "Full-grain Italian calfskin travel duffle with suede lining and custom Zayla brass lock.",
    seller: "Zayla Atelier Dubai",
  },
  {
    id: "zayla-05",
    name: "Royal Emerald Velvet Gown",
    brand: "House of Noor",
    category: "Fashion",
    price: 62000,
    rating: 4.9,
    reviews: 47,
    badge: "New Arrival",
    image: "/images/seller/splash_image.jpeg",
    hoverImage: "/images/customer/splash_image.png",
    description:
      "Floor-length evening silhouette with subtle gold thread embroidery along the neckline.",
    seller: "House of Noor",
  },
  {
    id: "zayla-06",
    name: "Celeste Gold Automatic",
    brand: "Maison Valerius",
    category: "Watches",
    price: 94000,
    originalPrice: 105000,
    rating: 4.7,
    reviews: 53,
    image: "/images/seller/podium.jpg",
    hoverImage: "/images/customer/podium.jpg",
    description:
      "Ultra-thin dress watch with mother-of-pearl dial and alligator-embossed leather strap.",
    seller: "Valerius Horology",
  },
  {
    id: "zayla-07",
    name: "Amber & Rose Elixir 75ml",
    brand: "Zayla Parfums",
    category: "Fragrances",
    price: 14500,
    rating: 4.8,
    reviews: 176,
    image: "/images/customer/splash.jpg",
    hoverImage: "/images/customer/palace.jpg",
    description:
      "Damask rose petals layered over Madagascar vanilla and golden benzoin resin.",
    seller: "Zayla Parfums",
  },
  {
    id: "zayla-08",
    name: "VIP Concierge Travel Pass",
    brand: "Zayla Lifestyle",
    category: "Lifestyle",
    price: 75000,
    rating: 5.0,
    reviews: 31,
    badge: "Exclusive",
    image: "/images/seller/background.jpg",
    hoverImage: "/images/customer/background.jpg",
    description:
      "Annual priority access to partner luxury hotels, private cinema lounges, and chauffeur transfers.",
    seller: "Zayla Concierge",
  },
];

export const SELLER_STATS = [
  { label: "Total Revenue", value: "₹14,82,400", change: "+18.4%" },
  { label: "Active Orders", value: "34", change: "+6 today" },
  { label: "Listed Products", value: "28", change: "4 low stock" },
  { label: "Store Rating", value: "4.92 ★", change: "412 reviews" },
];

export const SELLER_ORDERS = [
  { id: "ZYL-8941", customer: "Aarav Mehta", item: "Aurelia Silk Trench Coat", amount: "₹48,500", status: "Delivered", date: "Today, 2:15 PM" },
  { id: "ZYL-8940", customer: "Sana Khan", item: "Oud Imperial Extrait 100ml", amount: "₹18,900", status: "Shipped", date: "Today, 11:40 AM" },
  { id: "ZYL-8939", customer: "Rohan Kapoor", item: "Sovereign Chronograph 41mm", amount: "₹1,25,000", status: "Processing", date: "Yesterday" },
  { id: "ZYL-8938", customer: "Zoya Siddiqui", item: "Royal Emerald Velvet Gown", amount: "₹62,000", status: "Delivered", date: "10 Dec" },
];
