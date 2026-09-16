"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { store } from "@/data/store";
import { useCart } from "@/lib/cart";

const links = [
  { href: "/shop", label: "כל השעונים" },
  { href: "/shop?category=classic", label: "קלאסי" },
  { href: "/shop?category=diver", label: "צלילה וספורט" },
  { href: "/shop?category=women", label: "נשים" },
  { href: "/about", label: "עלינו" },
  { href: "/faq", label: "שאלות נפוצות" },
];

export default function Header() {
  const { count } = useCart();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/90 backdrop-blur">
      <p className="bg-ink py-2 text-center text-xs text-white">
        משלוח חינם בקנייה מעל {store.freeShippingOver} ₪ · {store.returnDays} ימי החזרה · אחריות {store.warrantyMonths} חודשים
      </p>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <button
          type="button"
          aria-label="תפריט"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="rounded border border-black/15 p-2 md:hidden"
        >
          <span className="block h-0.5 w-5 bg-ink" />
          <span className="mt-1 block h-0.5 w-5 bg-ink" />
          <span className="mt-1 block h-0.5 w-5 bg-ink" />
        </button>

        <Link href="/" className="text-xl font-bold tracking-[0.35em] text-ink">
          {store.name}
        </Link>

        <nav className="hidden gap-6 text-sm md:flex">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="text-ink/70 transition hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>

        <Link href="/cart" className="relative rounded-full border border-black/15 px-4 py-2 text-sm">
          עגלה
          <span className="mr-2 inline-flex min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-xs text-white">
            {count}
          </span>
        </Link>
      </div>

      {open && (
        <nav className="border-t border-black/10 bg-white px-4 py-3 md:hidden">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="block py-2 text-sm text-ink/80">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
