import { PageShell, Section } from "@/components/Prose";
import { store } from "@/data/store";

export const metadata = {
  title: "צור קשר",
  description: "דרכי התקשרות עם שירות הלקוחות של החנות ושעות המענה.",
};

export default function ContactPage() {
  return (
    <PageShell title="צור קשר" lead="כל פנייה מקבלת מענה אנושי בתוך שני ימי עסקים.">
      <Section title="פרטי התקשרות">
        <ul className="space-y-2">
          <li>
            אימייל:{" "}
            <a className="underline" href={`mailto:${store.email}`}>
              {store.email}
            </a>
          </li>
          <li>טלפון: {store.phone}</li>
          <li>שעות מענה: {store.supportHours}</li>
          <li>כתובת: {store.address}</li>
        </ul>
      </Section>

      <Section title="מה כדאי לצרף">
        <p>
          כדי שנוכל לטפל מהר, ציינו מספר הזמנה, שם מלא ותיאור קצר. אם מדובר בפגם — צרפו תמונה או סרטון קצר של
          השעון.
        </p>
      </Section>

      <Section title="פרטי העסק">
        <p>
          {store.legalName} · מספר עוסק/ח.פ. {store.businessId} · {store.address}
        </p>
      </Section>
    </PageShell>
  );
}
