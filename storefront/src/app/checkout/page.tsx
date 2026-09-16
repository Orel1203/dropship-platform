"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

import { store } from "@/data/store";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

const FIELDS = [
  { name: "fullName", label: "שם מלא", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "אימייל", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "טלפון", type: "tel", autoComplete: "tel", required: true },
  { name: "address", label: "רחוב ומספר", type: "text", autoComplete: "street-address", required: true },
  { name: "city", label: "עיר", type: "text", autoComplete: "address-level2", required: true },
  { name: "zip", label: "מיקוד (רשות)", type: "text", autoComplete: "postal-code", required: false },
] as const;

export default function CheckoutPage() {
  const { detailed, lines, subtotal, shipping, total, clear, ready } = useCart();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError(null);

    const form = new FormData(event.currentTarget);
    const customer = Object.fromEntries(Array.from(form.entries(), ([k, v]) => [k, String(v)]));

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ customer, items: lines }),
      });
      const data = (await res.json()) as { id?: string; checkoutUrl?: string | null; error?: string };
      if (!res.ok) throw new Error(data.error ?? "שגיאה בשליחת ההזמנה");

      clear();
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      router.push(`/order/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "שגיאה בשליחת ההזמנה");
      setBusy(false);
    }
  }

  if (!ready) return <div className="mx-auto max-w-4xl px-4 py-16 text-ink/60">טוען…</div>;

  if (detailed.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-ink">אין מוצרים בעגלה</h1>
        <Link href="/shop" className="mt-8 inline-block rounded-full bg-ink px-8 py-3 font-semibold text-white">
          לקולקציה
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-ink">תשלום</h1>

      <div className="mt-8 grid gap-10 md:grid-cols-[3fr_2fr]">
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-lg font-semibold text-ink">פרטי משלוח</h2>
          {FIELDS.map((field) => (
            <label key={field.name} className="block text-sm">
              <span className="text-ink/70">{field.label}</span>
              <input
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                required={field.required}
                className="mt-1 w-full rounded-lg border border-black/15 px-3 py-2 outline-none focus:border-ink"
              />
            </label>
          ))}
          <label className="block text-sm">
            <span className="text-ink/70">הערות להזמנה (רשות)</span>
            <textarea
              name="notes"
              rows={3}
              className="mt-1 w-full rounded-lg border border-black/15 px-3 py-2 outline-none focus:border-ink"
            />
          </label>

          {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-full bg-ink py-3 font-semibold text-white disabled:opacity-60"
          >
            {busy ? "שולח…" : "אישור הזמנה"}
          </button>
          <p className="text-xs text-ink/50">
            בלחיצה על אישור הזמנה אתם מאשרים את{" "}
            <Link href="/legal/terms" className="underline">
              תנאי השימוש
            </Link>{" "}
            ואת{" "}
            <Link href="/legal/privacy" className="underline">
              מדיניות הפרטיות
            </Link>
            .
          </p>
        </form>

        <aside className="h-fit rounded-xl bg-sand p-6">
          <h2 className="text-lg font-semibold text-ink">ההזמנה שלך</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {detailed.map(({ line, product }) => (
              <li key={`${line.slug}-${line.color}`} className="flex justify-between gap-4">
                <span className="text-ink/70">
                  {product.name} · {line.color} × {line.qty}
                </span>
                <span>{formatPrice(product.price * line.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-black/10 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink/60">סכום ביניים</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink/60">משלוח</dt>
              <dd>{shipping === 0 ? "חינם" : formatPrice(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-black/10 pt-3 text-base font-semibold">
              <dt>סה״כ</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs text-ink/50">
            זמן אספקה משוער: {store.deliveryDays}. המחירים כוללים מע״מ.
          </p>
        </aside>
      </div>
    </div>
  );
}
