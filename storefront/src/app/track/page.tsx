"use client";

import { useState } from "react";

import { store } from "@/data/store";
import { formatPrice } from "@/lib/format";

type Result = {
  id: string;
  createdAt: string;
  status: string;
  total: number;
  items: { name: string; color: string; qty: number }[];
};

export default function TrackPage() {
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setResult(null);

    const form = new FormData(event.currentTarget);
    const res = await fetch("/api/track", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: String(form.get("id") ?? ""), email: String(form.get("email") ?? "") }),
    });
    const data = await res.json();
    if (res.ok) setResult(data as Result);
    else setError((data as { error?: string }).error ?? "שגיאה");
    setBusy(false);
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-bold text-ink">מעקב הזמנה</h1>
      <p className="mt-3 text-ink/70">הזינו את מספר ההזמנה והאימייל שאיתו בוצעה הרכישה.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <label className="block text-sm">
          <span className="text-ink/70">מספר הזמנה</span>
          <input
            name="id"
            required
            placeholder="ZX-XXXXX-XXXX"
            className="mt-1 w-full rounded-lg border border-black/15 px-3 py-2 outline-none focus:border-ink"
          />
        </label>
        <label className="block text-sm">
          <span className="text-ink/70">אימייל</span>
          <input
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-lg border border-black/15 px-3 py-2 outline-none focus:border-ink"
          />
        </label>
        <button type="submit" disabled={busy} className="rounded-full bg-ink px-8 py-3 font-semibold text-white disabled:opacity-60">
          {busy ? "בודק…" : "בדיקת סטטוס"}
        </button>
      </form>

      {error && <p className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {result && (
        <div className="mt-8 rounded-xl bg-sand p-6">
          <p className="text-sm text-ink/60">הזמנה {result.id}</p>
          <p className="mt-1 text-xl font-semibold text-ink">{result.status}</p>
          <ul className="mt-4 space-y-1 text-sm text-ink/70">
            {result.items.map((item) => (
              <li key={`${item.name}-${item.color}`}>
                {item.name} · {item.color} × {item.qty}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">סה״כ: {formatPrice(result.total)}</p>
          <p className="mt-1 text-xs text-ink/50">
            שאלה על ההזמנה? {store.email}
          </p>
        </div>
      )}
    </div>
  );
}
