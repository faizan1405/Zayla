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

export interface ReelItem {
  id: string;
  title: string;
  creator: string;
  productId: string;
  poster: string;
  likes: number;
  comments: { user: string; text: string }[];
  tag: string;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  minOrder: number;
  description: string;
  active: boolean;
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
    image: "/images/products/item-1.jpeg",
    hoverImage: "/images/products/item-2.jpeg",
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
    image: "/images/products/item-3.jpeg",
    hoverImage: "/images/products/item-4.jpeg",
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
    image: "/images/products/item-5.jpeg",
    hoverImage: "/images/products/item-6.jpeg",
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
    image: "/images/products/item-7.jpeg",
    hoverImage: "/images/products/item-8.jpeg",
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
    image: "/images/products/item-9.jpeg",
    hoverImage: "/images/products/item-10.jpeg",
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
    image: "/images/products/item-2.jpeg",
    hoverImage: "/images/products/item-3.jpeg",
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
    image: "/images/products/item-4.jpeg",
    hoverImage: "/images/products/item-5.jpeg",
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
    image: "/images/products/item-6.jpeg",
    hoverImage: "/images/products/item-7.jpeg",
    description:
      "Annual priority access to partner luxury hotels, private cinema lounges, and chauffeur transfers.",
    seller: "Zayla Concierge",
  },
];

export const REELS: ReelItem[] = [
  {
    id: "reel-1",
    title: "Mirlé Turkey — One Wash, Everyday Shine",
    creator: "@mirleturkey",
    productId: "zayla-03",
    poster: "/images/products/item-1.jpeg",
    likes: 1420,
    tag: "Hair Ritual",
    comments: [
      { user: "Zoya S.", text: "The shine after one wash is unreal!" },
      { user: "Aarav M.", text: "Ordered the full ritual combo." },
    ],
  },
  {
    id: "reel-2",
    title: "Inside the Sovereign Chronograph 41mm",
    creator: "@zaylaatelier",
    productId: "zayla-02",
    poster: "/images/products/item-3.jpeg",
    likes: 980,
    tag: "Swiss Horology",
    comments: [
      { user: "Rohan K.", text: "18k gold finish looks museum grade." },
    ],
  },
  {
    id: "reel-3",
    title: "Evening Couture & Velvet Draping",
    creator: "@houseofnoor",
    productId: "zayla-05",
    poster: "/images/products/item-9.jpeg",
    likes: 2150,
    tag: "Royal Couture",
    comments: [
      { user: "Sana K.", text: "Wore this to a Dubai gala — perfection!" },
    ],
  },
];

export const COUPONS: Coupon[] = [
  { code: "ZAYLA10", discountPercent: 10, minOrder: 10000, description: "10% off on luxury orders above ₹10,000", active: true },
  { code: "ROYAL20", discountPercent: 20, minOrder: 50000, description: "20% VIP discount on orders above ₹50,000", active: true },
  { code: "MIRLE15", discountPercent: 15, minOrder: 5000, description: "15% off on Mirlé Turkey & Fragrances", active: true },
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
