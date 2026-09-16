import type { MetadataRoute } from "next";

import { store } from "@/data/store";

export default function robots(): MetadataRoute.Robots {
  const base = store.url.replace(/\/$/, "");
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/order/", "/checkout"] }],
    sitemap: `${base}/sitemap.xml`,
  };
}
