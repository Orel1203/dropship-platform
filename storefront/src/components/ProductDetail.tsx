"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { store } from "@/data/store";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

export default function ProductDetail({ product }: { product: Product }) {
  const { add } = useCart();
  const [color, setColor] = useState(product.colors[0]);
  const [active, setActive] = useState(0);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    add(product.slug, color);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div className="mt-6 grid gap-10 md:grid-cols-2">
      <div>
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-sand">
          <Image
            src={product.images[active].src}
            alt={product.images[active].alt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="mt-3 flex gap-3">
          {product.images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`תמונה ${i + 1}`}
              className={`relative h-20 w-20 overflow-hidden rounded-lg border ${
                i === active ? "border-ink" : "border-transparent"
              }`}
            >
              <Image src={img.src} alt={img.alt} fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-ink">{product.name}</h1>
        <p className="mt-2 text-ink/60">{product.tagline}</p>

        <div className="mt-5 flex items-center gap-3">
          <span className="text-2xl font-semibold text-ink">{formatPrice(product.price)}</span>
          {product.compareAt && <span className="text-ink/40 line-through">{formatPrice(product.compareAt)}</span>}
          <span className="text-xs text-ink/50">כולל מע״מ</span>
        </div>

        <div className="mt-6">
          <p className="mb-2 text-sm font-semibold text-ink">גוון</p>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  c === color ? "border-ink bg-ink text-white" : "border-black/15 text-ink/70 hover:border-ink"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleAdd}
            className="rounded-full bg-ink px-8 py-3 font-semibold text-white transition hover:bg-ink/90"
          >
            הוספה לעגלה
          </button>
          <Link href="/cart" className="rounded-full border border-black/15 px-6 py-3 text-sm">
            לעגלה
          </Link>
          {added && <span className="text-sm text-green-700">נוסף לעגלה ✓</span>}
        </div>

        <ul className="mt-6 space-y-1 text-sm text-ink/60">
          <li>משלוח חינם בקנייה מעל {store.freeShippingOver} ₪ · אחרת {store.shippingFlat} ₪</li>
          <li>
            זמן אספקה משוער: {store.deliveryDays} (
            <Link href="/legal/shipping" className="underline">
              פרטים
            </Link>
            )
          </li>
          <li>{store.returnDays} ימי ביטול עסקה על פי חוק · אחריות {store.warrantyMonths} חודשים</li>
        </ul>

        <div className="mt-8 space-y-4 leading-7 text-ink/80">
          {product.description.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-8">
          <h2 className="mb-3 text-lg font-semibold text-ink">מפרט</h2>
          <dl className="divide-y divide-black/10 border-y border-black/10 text-sm">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="flex justify-between gap-6 py-2">
                <dt className="text-ink/60">{key}</dt>
                <dd className="text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
