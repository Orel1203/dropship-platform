import type { MetadataRoute } from "next";

import { products } from "@/data/products";
import { store } from "@/data/store";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = store.url.replace(/\/$/, "");
  const paths = [
    "/",
    "/shop",
    "/about",
    "/faq",
    "/contact",
    "/track",
    "/legal/terms",
    "/legal/privacy",
    "/legal/shipping",
    "/legal/returns",
    "/legal/cookies",
    "/legal/accessibility",
    "/legal/credits",
    ...products.map((p) => `/product/${p.slug}`),
  ];

  return paths.map((path) => ({ url: `${base}${path}`, lastModified: new Date() }));
}
