"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";

import ProductCard from "@/components/ProductCard";
import { CATEGORY_LABELS, products } from "@/data/products";

const SORTS = [
  { value: "featured", label: "מומלצים" },
  { value: "price-asc", label: "מחיר: מהנמוך לגבוה" },
  { value: "price-desc", label: "מחיר: מהגבוה לנמוך" },
];

export default function ShopBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const category = params.get("category") ?? "all";
  const sort = params.get("sort") ?? "featured";

  const visible = useMemo(() => {
    const list = products.filter((p) => category === "all" || p.category === category);
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [category, sort]);

  function update(next: Record<string, string>) {
    const sp = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(next)) {
      if (value === "all" || value === "featured") sp.delete(key);
      else sp.set(key, value);
    }
    router.replace(`/shop${sp.toString() ? `?${sp}` : ""}`, { scroll: false });
  }

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {[["all", "הכל"], ...Object.entries(CATEGORY_LABELS)].map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => update({ category: value })}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                category === value ? "border-ink bg-ink text-white" : "border-black/15 text-ink/70 hover:border-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <label className="text-sm text-ink/70">
          מיון:{" "}
          <select
            value={sort}
            onChange={(e) => update({ sort: e.target.value })}
            className="rounded border border-black/15 px-3 py-2 text-sm"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-4 text-sm text-ink/50">{visible.length} דגמים</p>

      <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-4">
        {visible.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </>
  );
}
