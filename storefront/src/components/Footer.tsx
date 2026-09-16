import Link from "next/link";

import { store } from "@/data/store";

const columns = [
  {
    title: "החנות",
    links: [
      { href: "/shop", label: "כל השעונים" },
      { href: "/shop?category=classic", label: "קלאסי" },
      { href: "/shop?category=minimal", label: "מינימליסטי" },
      { href: "/shop?category=diver", label: "צלילה וספורט" },
      { href: "/shop?category=women", label: "נשים" },
    ],
  },
  {
    title: "שירות",
    links: [
      { href: "/faq", label: "שאלות נפוצות" },
      { href: "/contact", label: "צור קשר" },
      { href: "/legal/shipping", label: "משלוחים וזמני אספקה" },
      { href: "/legal/returns", label: "החזרות, ביטולים ואחריות" },
      { href: "/track", label: "מעקב הזמנה" },
    ],
  },
  {
    title: "מידע משפטי",
    links: [
      { href: "/legal/terms", label: "תנאי שימוש ומכר" },
      { href: "/legal/privacy", label: "מדיניות פרטיות" },
      { href: "/legal/cookies", label: "מדיניות עוגיות" },
      { href: "/legal/accessibility", label: "הצהרת נגישות" },
      { href: "/legal/credits", label: "קרדיטים לתמונות" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-black/10 bg-sand">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <p className="text-lg font-bold tracking-[0.35em] text-ink">{store.name}</p>
          <p className="mt-3 text-sm leading-6 text-ink/70">{store.tagline}</p>
          <p className="mt-4 text-sm text-ink/70">
            שירות לקוחות: {store.supportHours}
            <br />
            <a className="underline" href={`mailto:${store.email}`}>
              {store.email}
            </a>
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="mb-3 text-sm font-semibold text-ink">{col.title}</p>
            <ul className="space-y-2 text-sm text-ink/70">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link className="transition hover:text-ink" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-black/10 px-4 py-6 text-center text-xs leading-6 text-ink/60">
        <p>
          {store.legalName} · {store.businessId} · {store.address}
        </p>
        <p>
          כל המחירים באתר כוללים מע״מ. התמונות באתר הן תמונות להמחשה ברישיון חופשי — ראו{" "}
          <Link className="underline" href="/legal/credits">
            קרדיטים
          </Link>
          .
        </p>
        <p className="mt-2">
          © {new Date().getFullYear()} {store.name}. כל הזכויות שמורות.
        </p>
      </div>
    </footer>
  );
}
