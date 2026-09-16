import Image from "next/image";
import Link from "next/link";

import { CATEGORY_LABELS } from "@/data/products";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-sand">
        <Image
          src={product.images[0].src}
          alt={product.images[0].alt}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-3 right-3 rounded-full bg-ink px-3 py-1 text-xs text-white">{product.badge}</span>
        )}
      </div>
      <div className="mt-3">
        <p className="text-xs text-ink/50">{CATEGORY_LABELS[product.category]}</p>
        <h3 className="mt-1 font-semibold text-ink">{product.name}</h3>
        <p className="text-sm text-ink/60">{product.tagline}</p>
        <p className="mt-2 flex items-center gap-2">
          <span className="font-semibold text-ink">{formatPrice(product.price)}</span>
          {product.compareAt && (
            <span className="text-sm text-ink/40 line-through">{formatPrice(product.compareAt)}</span>
          )}
        </p>
      </div>
    </Link>
  );
}
