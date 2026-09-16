import { PageShell } from "@/components/Prose";
import { store } from "@/data/store";

export const metadata = {
  title: "שאלות נפוצות",
  description: "משלוחים, החזרות, אחריות, תשלום ומעקב — התשובות לשאלות שחוזרות הכי הרבה.",
};

const faqs = [
  {
    q: "כמה זמן לוקח המשלוח?",
    a: `הטיפול בהזמנה אורך ${store.handlingDays}, והאספקה ${store.deliveryDays} מרגע אישור התשלום.`,
  },
  {
    q: "כמה עולה המשלוח?",
    a: `${store.shippingFlat} ₪ לכל הארץ, וחינם בהזמנה מעל ${store.freeShippingOver} ₪.`,
  },
  {
    q: "אפשר להחזיר שעון?",
    a: `כן. ${store.returnDays} ימי ביטול מקבלת המוצר, באריזה מקורית וללא סימני שימוש. בפגם — ההחזרה על חשבוננו.`,
  },
  {
    q: "יש אחריות?",
    a: `${store.warrantyMonths} חודשי אחריות מפני פגמי ייצור. בלאי, שריטות ונזקי מים בשעון שאינו עמיד למים אינם מכוסים.`,
  },
  {
    q: "השעונים עמידים במים?",
    a: "הדירוג מופיע במפרט של כל דגם. דירוג 3ATM עמיד בהתזות בלבד, 5ATM ברחצה קלה, ו‑10ATM ומעלה מתאים לשחייה.",
  },
  {
    q: "איך משלמים?",
    a: "בכרטיס אשראי דרך עמוד סליקה מאובטח. פרטי הכרטיס אינם נשמרים באתר.",
  },
  {
    q: "איך עוקבים אחרי ההזמנה?",
    a: "מספר מעקב נשלח במייל עם יציאת החבילה, וניתן לבדוק גם בעמוד מעקב ההזמנה.",
  },
  {
    q: "צריך לשלם מכס?",
    a: "הזמנות אישיות בשווי נמוך פטורות בדרך כלל ממכס בישראל. אם בכל זאת נדרש תשלום — נלווה את התהליך.",
  },
  {
    q: "אפשר לשנות כתובת אחרי הזמנה?",
    a: `אפשר, עד ליציאת המשלוח. שלחו מייל ל־${store.email} עם מספר ההזמנה.`,
  },
];

export default function FaqPage() {
  return (
    <PageShell title="שאלות נפוצות" lead="ואם לא מצאתם — כתבו לנו ונענה.">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
      <dl className="divide-y divide-black/10 border-y border-black/10">
        {faqs.map((f) => (
          <div key={f.q} className="py-5">
            <dt className="font-semibold text-ink">{f.q}</dt>
            <dd className="mt-2 text-ink/70">{f.a}</dd>
          </div>
        ))}
      </dl>
    </PageShell>
  );
}
