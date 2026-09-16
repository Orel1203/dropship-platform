import Image from "next/image";
import Link from "next/link";

import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { store } from "@/data/store";

const valueProps = [
  { title: `משלוח חינם מעל ${store.freeShippingOver} ₪`, body: `אספקה ${store.deliveryDays} עם מספר מעקב לכל הזמנה.` },
  { title: `${store.returnDays} ימי החזרה`, body: "לא התאהבתם? מחזירים ומקבלים זיכוי מלא על מוצר באריזתו." },
  { title: `אחריות ${store.warrantyMonths} חודשים`, body: "אחריות יצרן על המנגנון. תקלה? מחליפים או מתקנים." },
  { title: "תשלום מאובטח", body: "הסליקה מתבצעת אצל ספק סליקה מורשה — פרטי האשראי לא נשמרים אצלנו." },
];

const collections = [
  { href: "/shop?category=classic", label: "קלאסי", image: "/products/collection-men.jpg" },
  { href: "/shop?category=women", label: "נשים", image: "/products/collection-women.jpg" },
  { href: "/shop?category=diver", label: "צלילה וספורט", image: "/products/pacific-dive-1.jpg" },
  { href: "/shop?category=minimal", label: "מינימליסטי", image: "/products/onyx-slim-1.jpg" },
];

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const rest = products.filter((p) => !p.featured).slice(0, 4);

  return (
    <>
      <section className="relative">
        <div className="relative h-[70vh] min-h-[440px] w-full">
          <Image src="/products/hero-1.jpg" alt="שעון על גזע עץ" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/40 to-black/10" />
          <div className="absolute inset-0 flex items-center">
            <div className="mx-auto w-full max-w-6xl px-4">
              <div className="max-w-xl animate-fade-up text-white">
                <p className="mb-3 text-sm tracking-[0.3em]">{store.nameHe}</p>
                <h1 className="text-4xl leading-tight font-bold md:text-6xl">הזמן שלך, בסגנון שלך</h1>
                <p className="mt-4 text-lg text-white/80">
                  קולקציית שעונים מלוקטת — קלאסי, מינימליסטי, צלילה וכרונוגרף. מחירים הוגנים, אחריות מלאה ומשלוח עד הבית.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/shop" className="rounded-full bg-white px-6 py-3 font-semibold text-ink transition hover:bg-white/90">
                    לקולקציה המלאה
                  </Link>
                  <Link
                    href="/shop?category=women"
                    className="rounded-full border border-white/70 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                  >
                    שעוני נשים
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 md:grid-cols-4">
          {valueProps.map((v) => (
            <div key={v.title} className="rounded-xl border border-black/10 p-5">
              <p className="font-semibold text-ink">{v.title}</p>
              <p className="mt-2 text-sm leading-6 text-ink/60">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-bold text-ink">הנבחרים של העונה</h2>
          <Link href="/shop" className="text-sm underline">
            כל השעונים
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-6 text-2xl font-bold text-ink">קטגוריות</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {collections.map((c) => (
            <Link key={c.href} href={c.href} className="group relative block aspect-[4/5] overflow-hidden rounded-xl">
              <Image src={c.image} alt={c.label} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 bg-black/30" />
              <span className="absolute bottom-4 right-4 text-lg font-semibold text-white">{c.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="mb-6 text-2xl font-bold text-ink">חדשים בחנות</h2>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {rest.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-6xl px-4">
        <div className="grid items-center gap-8 rounded-2xl bg-sand p-8 md:grid-cols-2 md:p-12">
          <div>
            <h2 className="text-2xl font-bold text-ink">איך אנחנו עובדים</h2>
            <p className="mt-4 leading-7 text-ink/70">
              {store.name} היא חנות אונליין. אנחנו בוחרים דגמים מיצרנים ומספקים נבחרים, והמשלוח יוצא ישירות ממחסן הספק אל
              הכתובת שלכם. המודל הזה חוסך חנות פיזית ומלאי — ולכן המחירים נמוכים יותר.
            </p>
            <p className="mt-3 leading-7 text-ink/70">
              זמן האספקה המשוער הוא {store.deliveryDays} (טיפול בהזמנה {store.handlingDays}). הכל כתוב במפורש בעמוד
              המשלוחים — בלי אותיות קטנות.
            </p>
            <Link href="/legal/shipping" className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white">
              מדיניות משלוחים
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image src="/products/hero-2.jpg" alt="שעון על פרק יד" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>
    </>
  );
}
