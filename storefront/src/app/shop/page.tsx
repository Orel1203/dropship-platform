import type { Metadata } from "next";
import { Suspense } from "react";

import ShopBrowser from "@/components/ShopBrowser";

export const metadata: Metadata = {
  title: "כל השעונים",
  description: "כל דגמי השעונים בחנות: קלאסי, מינימליסטי, צלילה, כרונוגרף ושעוני נשים.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold text-ink">כל השעונים</h1>
      <p className="mt-2 text-ink/60">בחרו קטגוריה, סדרו לפי מחיר ומצאו את הדגם שמתאים לכם.</p>
      <Suspense fallback={<p className="mt-10 text-ink/60">טוען…</p>}>
        <ShopBrowser />
      </Suspense>
    </div>
  );
}
