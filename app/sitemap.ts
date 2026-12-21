import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/data";

const BASE_URL = "https://zayla-web.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/shop",
    "/reels",
    "/wishlist",
    "/orders",
    "/account",
    "/seller",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-22"),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route === "/shop" ? 0.9 : 0.7,
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${BASE_URL}/shop/${p.id}`,
    lastModified: new Date("2026-12-22"),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
