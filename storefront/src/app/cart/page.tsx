"use client";

import Image from "next/image";
import Link from "next/link";

import { store } from "@/data/store";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const { detailed, subtotal, shipping, total, setQty, remove, ready } = useCart();

  if (!ready) return <div className="mx-auto max-w-4xl px-4 py-16 text-ink/60">טוען…</div>;

  if (detailed.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-ink">העגלה ריקה</h1>
        <p className="mt-3 text-ink/60">עוד לא בחרתם שעון. הקולקציה מחכה.</p>
        <Link href="/shop" className="mt-8 inline-block rounded-full bg-ink px-8 py-3 font-semibold text-white">
          לקולקציה
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-ink">העגלה שלי</h1>

      <div className="mt-8 grid gap-10 md:grid-cols-[2fr_1fr]">
        <ul className="divide-y divide-black/10 border-y border-black/10">
          {detailed.map(({ line, product }) => (
            <li key={`${line.slug}-${line.color}`} className="flex gap-4 py-5">
              <Link href={`/product/${product.slug}`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-sand">
                <Image src={product.images[0].src} alt={product.images[0].alt} fill sizes="96px" className="object-cover" />
              </Link>
              <div className="flex-1">
                <Link href={`/product/${product.slug}`} className="font-semibold text-ink">
                  {product.name}
                </Link>
                <p className="text-sm text-ink/60">{line.color}</p>
                <div className="mt-3 flex items-center gap-3">
                  <label className="text-sm text-ink/60">
                    כמות:{" "}
                    <select
                      value={line.qty}
                      onChange={(e) => setQty(line.slug, line.color, Number(e.target.value))}
                      className="rounded border border-black/15 px-2 py-1"
                    >
                      {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button type="button" onClick={() => remove(line.slug, line.color)} className="text-sm text-ink/50 underline">
                    הסרה
                  </button>
                </div>
              </div>
              <p className="font-semibold text-ink">{formatPrice(product.price * line.qty)}</p>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-xl bg-sand p-6">
          <h2 className="text-lg font-semibold text-ink">סיכום הזמנה</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink/60">סכום ביניים</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink/60">משלוח</dt>
              <dd>{shipping === 0 ? "חינם" : formatPrice(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-black/10 pt-3 text-base font-semibold">
              <dt>סה״כ לתשלום</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
          <p className="mt-2 text-xs text-ink/50">המחירים כוללים מע״מ.</p>
          {subtotal < store.freeShippingOver && (
            <p className="mt-3 text-xs text-ink/60">
              עוד {formatPrice(store.freeShippingOver - subtotal)} ומשלוח חינם.
            </p>
          )}
          <Link href="/checkout" className="mt-6 block rounded-full bg-ink py-3 text-center font-semibold text-white">
            מעבר לתשלום
          </Link>
          <Link href="/shop" className="mt-3 block text-center text-sm underline">
            המשך קנייה
          </Link>
        </aside>
      </div>
    </div>
  );
}
