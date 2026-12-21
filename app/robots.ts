import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/shop", "/shop/", "/reels", "/wishlist", "/account"],
        disallow: ["/checkout"],
      },
    ],
    sitemap: "https://zayla-web.vercel.app/sitemap.xml",
  };
}
