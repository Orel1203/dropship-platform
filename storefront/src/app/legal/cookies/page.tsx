import { Bullets, PageShell, Section } from "@/components/Prose";
import { store } from "@/data/store";

export const metadata = {
  title: "מדיניות עוגיות",
  description: "אילו עוגיות ואחסון מקומי משמשים באתר וכיצד ניתן לנהל אותם.",
};

export default function CookiesPage() {
  return (
    <PageShell title="מדיניות עוגיות" updated lead="אנחנו משתמשים במינימום ההכרחי כדי שהאתר יעבוד.">
      <Section title="מה אנחנו שומרים">
        <Bullets
          items={[
            "אחסון מקומי (localStorage) לשמירת העגלה בין ביקורים — נשאר במכשיר שלך ולא נשלח אלינו.",
            "עוגיות טכניות הנדרשות לאבטחה ולתפעול תקין של תהליך התשלום אצל חברת הסליקה.",
            "עוגיות מדידה אנונימיות, ככל שיופעלו בעתיד, ייעשו בכפוף להסכמה.",
          ]}
        />
      </Section>

      <Section title="איך מנהלים">
        <p>
          ניתן למחוק עוגיות ואחסון מקומי דרך הגדרות הדפדפן בכל עת. מחיקה תרוקן את העגלה אך לא תפגע ביכולת
          לגלוש באתר.
        </p>
      </Section>

      <Section title="שאלות">
        <p>לכל שאלה בנושא: {store.email}.</p>
      </Section>
    </PageShell>
  );
}
