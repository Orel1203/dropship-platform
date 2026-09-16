import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import ProductCard from "@/components/ProductCard";
import ProductDetail from "@/components/ProductDetail";
import { CATEGORY_LABELS, getProduct, products } from "@/data/products";
import { store } from "@/data/store";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "מוצר לא נמצא" };
  return {
    title: product.name,
    description: product.tagline,
    openGraph: { images: [product.images[0].src], title: product.name, description: product.tagline },
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description.join(" "),
    image: product.images.map((i) => `${store.url}${i.src}`),
    brand: { "@type": "Brand", name: store.name },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "ILS",
      availability: "https://schema.org/InStock",
      url: `${store.url}/product/${product.slug}`,
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="text-sm text-ink/50">
        <Link href="/">בית</Link> / <Link href="/shop">שעונים</Link> /{" "}
        <Link href={`/shop?category=${product.category}`}>{CATEGORY_LABELS[product.category]}</Link> /{" "}
        <span className="text-ink">{product.name}</span>
      </nav>

      <ProductDetail product={product} />

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-6 text-2xl font-bold text-ink">דגמים דומים</h2>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
